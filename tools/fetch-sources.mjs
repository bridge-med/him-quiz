#!/usr/bin/env node
// 一次資料の控え(引用照合に使う本文のテキスト)を取り直す。
//   node tools/fetch-sources.mjs --out DIR [--only id,id] [--all] [--force] [--limit N] [--jobs 4]
// 既定では verified の問題が引用している資料だけを取る(--all で bank/ の全資料)。
// 出力: DIR/<分類>/registry.json と DIR/<分類>/files/<id>.{pdf,html,json,txt}。DIR/fetch-report.json に成否。
// その後の照合: HIMQ_SOURCES=DIR node tools/validate.mjs bank/questions/S01.json
//
// 取り方
// - e-Gov 法令(laws.e-gov.go.jp/law/<法令ID>)は画面が JavaScript で組み立てられるため、法令 API v2 の JSON から本文を取る
// - PDF は pdftotext(poppler-utils)でテキストにする。文の流れ順と -layout(表の行を保つ)の両方を残す(空白・改行の差は照合側の正規化が吸収する)
//   日本語の PDF には poppler-data(CMap)が要る。無いと埋め込みでない和文フォントの文字が黙って抜ける
//   (2026-12-07 の測定: 入れる前は引用 150 件が見つからず、入れた後は 30 件)。pdftotext が
//   「Missing language pack」を出したら、その資料に warning を付け、最後に数を出す
// - HTML は script・style を除いてタグを外す。文字コードは HTTP ヘッダか meta から(Shift_JIS・EUC-JP も読む)
// 外部から取ったファイルは信頼しない: 実行しない・展開しない。新しい空のディレクトリに置くこと。
// 注意: 取り直した本文は「今の版」。2026-11-24 の取得以後に改正・差し替えがあった資料は、引用が見つからなくなることがある
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadRegistry, checkQuote } from './lib/sources.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf('--' + n); return i >= 0 ? args[i + 1] : d; };
const OUT = path.resolve(opt('out', process.env.HIMQ_SOURCES || ''));
if (!opt('out') && !process.env.HIMQ_SOURCES) { console.error('出力先を --out DIR で指定してください(新しい空のディレクトリ)'); process.exit(2); }
const ONLY = (opt('only', '') || '').split(',').map((s) => s.trim()).filter(Boolean);
const ALL = args.includes('--all');
const FORCE = args.includes('--force');
const LIMIT = Number(opt('limit', 0)) || 0;
const JOBS = Number(opt('jobs', 4)) || 4;
const UA = 'Mozilla/5.0 (compatible; himq-source-fetch/1.0)';

// ---------- 取る資料の一覧(bank の引用 + docs/sources.md の発行元・基準時点) ----------
const meta = new Map();
for (const line of fs.readFileSync(path.join(ROOT, 'docs/sources.md'), 'utf8').split('\n')) {
  const m = /^\| `([^`]+)` \| \[(.*)\]\((\S+)\) \| (.*?) \| (.*?) \| \d+ \|$/.exec(line);
  if (m) meta.set(m[1], { id: m[1], title: m[2], url: m[3], publisher: m[4], asOf: m[5] });
}
const want = new Map();
for (const f of fs.readdirSync(path.join(ROOT, 'bank/questions')).filter((f) => f.endsWith('.json'))) {
  const j = JSON.parse(fs.readFileSync(path.join(ROOT, 'bank/questions', f), 'utf8'));
  for (const q of Array.isArray(j) ? j : j.questions || []) {
    if (!ALL && q.status !== 'verified') continue;
    for (const s of q.sources || []) {
      if (!s.ref || !s.url || want.has(s.ref)) continue;
      const m = meta.get(s.ref) || {};
      want.set(s.ref, { id: s.ref, title: m.title || s.title, url: m.url || s.url, publisher: m.publisher || '', asOf: m.asOf || '' });
    }
  }
}
let list = [...want.values()];
if (ONLY.length) list = list.filter((r) => ONLY.includes(r.id));
if (LIMIT) list = list.slice(0, LIMIT);

// ---------- 本文の取り出し ----------
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ensp: ' ', emsp: ' ', thinsp: ' ', middot: '·', hellip: '…', mdash: '—', ndash: '–', rarr: '→', larr: '←', times: '×', divide: '÷', yen: '¥', copy: '©', reg: '®' };
const decodeEntities = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, e) => {
  if (e[0] === '#') { const c = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); try { return String.fromCodePoint(c); } catch (_) { return all; } }
  return ENT[e.toLowerCase()] ?? all;
});
function htmlToText(html) {
  return decodeEntities(html
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<(br|p|div|li|tr|h[1-6]|dt|dd|table|section|article)\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, ' '))
    .replace(/[ \t ]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n');
}
function sniffCharset(buf, contentType) {
  const h = /charset=([\w-]+)/i.exec(contentType || '');
  if (h) return h[1];
  const head = buf.subarray(0, 4096).toString('latin1');
  const m = /<meta[^>]+charset=["']?([\w-]+)/i.exec(head);
  return m ? m[1] : 'utf-8';
}
function decode(buf, charset) {
  const cs = charset.toLowerCase().replace(/^x-/, '').replace('sjis', 'shift_jis');
  try { return new TextDecoder(cs).decode(buf); } catch (_) { return new TextDecoder('utf-8').decode(buf); }
}
function egovText(json) {
  // 法令 API v2: law_full_text は {tag, attr, children} の木。文字の葉をつなぐ
  const out = [];
  const walk = (n) => {
    if (n == null) return;
    if (typeof n === 'string') { out.push(n); return; }
    if (Array.isArray(n)) { n.forEach(walk); return; }
    if (n.tag && /^(Sentence|ArticleTitle|ParagraphNum|ItemTitle|ArticleCaption|LawTitle|ChapterTitle|SectionTitle|TableColumn|Subitem\d+Title)$/.test(n.tag)) out.push('\n');
    walk(n.children);
  };
  walk(json.law_full_text);
  return out.join('').replace(/\n+/g, '\n');
}

async function fetchBuf(url) {
  let lastErr;
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, { headers: { 'user-agent': UA, accept: '*/*' }, redirect: 'follow', signal: AbortSignal.timeout(60000) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return { buf: Buffer.from(await res.arrayBuffer()), type: res.headers.get('content-type') || '', finalUrl: res.url };
    } catch (e) { lastErr = e; await new Promise((r) => setTimeout(r, 1500 * (i + 1))); }
  }
  throw lastErr;
}

// 法令 ID で取れないことがある（健康保険法は 404 になる。2026-12-23 確認。理由は分からない）。そのときは、いまの版の改訂 ID で取り直す
async function fetchLaw(id) {
  const data = (x) => fetchBuf(`https://laws.e-gov.go.jp/api/2/law_data/${x}?law_full_text_format=json`);
  try { return await data(id); } catch (e) {
    const { revisions } = JSON.parse((await fetchBuf(`https://laws.e-gov.go.jp/api/2/law_revisions/${id}`)).buf.toString('utf8'));
    const now = revisions.find((r) => r.current_revision_status === 'CurrentEnforced');
    if (!now) throw e;
    return data(now.law_revision_id);
  }
}

function pdftotext(argv) {
  const r = spawnSync('pdftotext', ['-enc', 'UTF-8', ...argv], { encoding: 'utf8', timeout: 120000, maxBuffer: 64 * 1024 * 1024 });
  if (r.error) throw r.error;
  if (r.status !== 0) throw new Error(`pdftotext が失敗(${r.status}): ${(r.stderr || '').slice(0, 200)}`);
  return r.stderr || '';
}

const safe = (id) => id.replace(/[^\w぀-ヿ㐀-鿿-]+/g, '_').slice(0, 120);
async function one(r) {
  const group = r.id.includes(':') ? r.id.split(':')[0] : 'misc';
  const dir = path.join(OUT, group, 'files');
  fs.mkdirSync(dir, { recursive: true });
  const base = path.join(dir, safe(r.id));
  const txt = base + '.txt';
  const entry = { ...r, path: txt };
  if (!FORCE && fs.existsSync(txt) && fs.statSync(txt).size > 0) return { ...entry, status: 'cached' };
  const law = /^https?:\/\/laws\.e-gov\.go\.jp\/law\/([0-9A-Za-z_]+)/.exec(r.url);
  let text, kind;
  if (law) {
    const { buf } = await fetchLaw(law[1]);
    fs.writeFileSync(base + '.json', buf);
    text = egovText(JSON.parse(buf.toString('utf8')));
    kind = 'egov-api';
  } else {
    const { buf, type, finalUrl } = await fetchBuf(r.url);
    if (/pdf/i.test(type) || buf.subarray(0, 5).toString('latin1') === '%PDF-') {
      fs.writeFileSync(base + '.pdf', buf);
      // 文の流れ順(既定)と、表の行を保つ版(-layout)の両方を本文にする。表の引用(「09400 大動脈瘤及び解離 I71」等)は -layout でしか続かない
      const err = pdftotext([base + '.pdf', txt]);
      const flow = fs.readFileSync(txt, 'utf8');
      const err2 = pdftotext(['-layout', base + '.pdf', txt]);
      text = flow + '\n\n' + fs.readFileSync(txt, 'utf8');
      kind = 'pdf';
      if (/Missing language pack/i.test(err + err2)) entry.warning = 'pdftotext: 日本語の CMap(poppler-data)が無く、文字が抜けている可能性がある';
    } else {
      fs.writeFileSync(base + '.html', buf);
      text = htmlToText(decode(buf, sniffCharset(buf, type)));
      kind = 'html';
    }
    if (finalUrl && finalUrl !== r.url) entry.finalUrl = finalUrl;
  }
  if (!text || text.replace(/\s/g, '').length < 50) {
    fs.rmSync(txt, { force: true }); // 次の実行で「取得済み」と見なさないように
    throw new Error(entry.warning ? `本文がほとんど取れない(${entry.warning})` : `本文がほとんど取れない(${kind}。画像だけの PDF など)`);
  }
  fs.writeFileSync(txt, text);
  return { ...entry, status: 'fetched', kind, chars: text.length, fetchedAt: new Date().toISOString() };
}

fs.mkdirSync(OUT, { recursive: true });
const results = [];
let next = 0;
await Promise.all(Array.from({ length: Math.min(JOBS, list.length) }, async () => {
  while (next < list.length) {
    const r = list[next++];
    try { results.push(await one(r)); process.stderr.write('.'); }
    catch (e) { results.push({ ...r, status: 'failed', error: String(e.message || e).slice(0, 200) }); process.stderr.write('x'); }
  }
}));
process.stderr.write('\n');

// 登録簿(tools/lib/sources.mjs が読む形)を分類ごとに書く。前回の分は残し、今回の分で上書きする
const byGroup = new Map();
for (const r of results) {
  if (r.status === 'failed') continue;
  const g = r.id.includes(':') ? r.id.split(':')[0] : 'misc';
  if (!byGroup.has(g)) byGroup.set(g, []);
  byGroup.get(g).push({ id: r.id, title: r.title, url: r.url, publisher: r.publisher, asOf: r.asOf, path: r.path, fetchedAt: r.fetchedAt, kind: r.kind });
}
for (const [g, arr] of byGroup) {
  const p = path.join(OUT, g, 'registry.json');
  const prev = fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : [];
  const m = new Map(prev.map((x) => [x.id, x]));
  for (const x of arr) m.set(x.id, { ...(m.get(x.id) || {}), ...Object.fromEntries(Object.entries(x).filter(([, v]) => v !== undefined)) });
  fs.writeFileSync(p, JSON.stringify([...m.values()], null, 1));
}
const failed = results.filter((r) => r.status === 'failed');

// 取り直した控えで、verified の問題の引用が本文に見つかるかを数える(取った資料の分だけ)
const reg = loadRegistry(OUT);
const okIds = new Set(results.filter((r) => r.status !== 'failed').map((r) => r.id));
const quote = { checked: 0, found: 0, missing: [] };
for (const f of fs.readdirSync(path.join(ROOT, 'bank/questions')).filter((f) => f.endsWith('.json'))) {
  const j = JSON.parse(fs.readFileSync(path.join(ROOT, 'bank/questions', f), 'utf8'));
  for (const q of Array.isArray(j) ? j : j.questions || []) {
    if (q.status !== 'verified') continue;
    for (const s of q.sources || []) {
      if (!okIds.has(s.ref) || !s.quote) continue;
      quote.checked++;
      const r = checkQuote(reg, s);
      if (r.ok) quote.found++; else quote.missing.push({ q: q.id, ref: s.ref, why: r.why, quote: s.quote.slice(0, 60) });
    }
  }
}
const warned = results.filter((r) => r.warning).map((r) => ({ id: r.id, warning: r.warning }));
fs.writeFileSync(path.join(OUT, 'fetch-report.json'), JSON.stringify({ at: new Date().toISOString(), total: results.length, fetched: results.filter((r) => r.status === 'fetched').length, cached: results.filter((r) => r.status === 'cached').length, failed, warned, quote }, null, 1));
console.log(`引用の照合(取った資料の分): ${quote.found}/${quote.checked} が本文に見つかった。見つからない ${quote.missing.length} 件は fetch-report.json の quote.missing`);
console.log(`資料 ${results.length} 件: 取得 ${results.filter((r) => r.status === 'fetched').length} / 前回の控え ${results.filter((r) => r.status === 'cached').length} / 失敗 ${failed.length}`);
for (const f of failed.slice(0, 30)) console.log(`  失敗 ${f.id}: ${f.error}  ${f.url}`);
if (warned.length) console.log(`注意: ${warned.length} 件の PDF で日本語の文字が抜けている可能性(poppler-data が無い)。apt-get install -y poppler-data の後、--force --only で取り直す`);
