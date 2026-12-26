#!/usr/bin/env node
// 問題の品質の詳しい点検（手で回す）。CI で走る短い検査は tests/quality.test.mjs。
//   node tools/audit.mjs                 bank/quality-report.json と docs/quality-report.md を作り直す
//   node tools/audit.mjs --urls OUT.json 出典の URL に届くかを確かめる（同じホストへは 1 件ずつ、1 秒あける）
// 引用と本文の照合は tools/fetch-sources.mjs と tools/validate.mjs（一次資料の控えが要る）。
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { loadBank } from './build.mjs';
import { errorsOf, overdueOf, warningsOf, biasOf, daysUntil } from './lib/quality.mjs';
import { loadLedger, summarize } from './lib/ledger.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const { questions, gone } = loadBank(ROOT);
const pub = questions.filter((q) => q.status === 'verified');
const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' });
const due = JSON.parse(fs.readFileSync(path.join(ROOT, 'bank', 'review-due.json'), 'utf8')).items;

if (args.includes('--urls')) await checkUrls(args[args.indexOf('--urls') + 1]);
else report();

function report() {
  const errors = errorsOf(questions), warnings = overdueOf(questions, due, today).concat(warningsOf(questions, { gone })), bias = biasOf(questions);
  const ledger = summarize(loadLedger(ROOT));
  fs.writeFileSync(path.join(ROOT, 'bank', 'quality-report.json'), JSON.stringify({ date: today, published: pub.length, errors, warnings, bias, verification: ledger, reviewDue: due }, null, 1) + '\n');
  const by = {};
  for (const w of warnings) (by[w.check] = by[w.check] || []).push(w);
  const NAME = { 'review-overdue': '見直しの期限を過ぎた（出題から外れている）', 'answer-much-longer': '正答だけが極端に長い', 'note-contradiction': '解説と正答の食い違いの疑い', 'old-term': '名前が変わった制度・用語が出てくる（旧称の説明なら問題ない）', 'relative-time': '問題文に「現在・最新・現行」などがある', 'old-basis': '基準時点が 2020 年以前', 'source-gone': '出典の掲載元が削除されている', similar: 'よく似た問題（文字の重なり 0.6 以上）' };
  const L = ['# 問題の品質の点検', '', `\`node tools/audit.mjs\` が作る（手で直さない）。${today} 時点。公開 ${pub.length} 問。`, '',
    '機械が拾えるのは形だけで、正答が正しいことは確かめていない。「確認」は人が読んで判断する一覧で、誤りの指摘ではない。', '',
    '## 誤り（直すまで CI を通さない）', '', errors.length ? errors.map((e) => `- ${e.id} ${e.check}: ${e.detail}`).join('\n') : 'なし', '',
    '## 見直しの期限', '', '| 問題 | 期限 | あと | 理由 |', '|---|---|---|---|', ...due.map((d) => `| ${d.id} | ${d.date} | ${daysUntil(d.date, today)} 日 | ${d.basis} |`), '',
    '## 全体の偏り', '', '正答の位置（選択肢の数ごとの件数、左から A）', '', ...Object.entries(bias.position).map(([n, c]) => `- ${n} 択: ${c.join(' / ')}`), '',
    '正答だけがいちばん長い問題（長さで当てられる手がかりになる）', '', '| 区分 | 問題数 | 該当 | 偶然なら |', '|---|---|---|---|', ...Object.entries(bias.longest).map(([k, g]) => `| ${k} | ${g.n} | ${g.longest} | 約 ${g.expected} |`), '',
    '括弧の言いかえが 1 つの選択肢だけに付いている問題（それが正答に寄っていると、内容を知らなくても当てられる）', '', '| 区分 | 問題数 | うち正答 | 偶然なら |', '|---|---|---|---|', ...Object.entries(bias.gloss).map(([k, g]) => `| ${k} | ${g.n} | ${g.answer} | 約 ${g.expected} |`), '',
    '## 検証の台帳', '', ...Object.entries(ledger).map(([k, n]) => `- ${k}: ${n}`), '',
    '## 確認', ''];
  for (const [k, list] of Object.entries(by)) L.push(`### ${NAME[k] || k}（${list.length}）`, '', ...list.map((w) => `- ${w.id} ${w.detail}`), '');
  fs.writeFileSync(path.join(ROOT, 'docs', 'quality-report.md'), L.join('\n'));
  console.log(`誤り ${errors.length} / 確認 ${warnings.length}（${Object.entries(by).map(([k, v]) => k + ' ' + v.length).join(', ')}）`);
  process.exit(errors.length ? 1 : 0);
}

async function checkUrls(out) {
  if (!out) { console.error('--urls OUT.json'); process.exit(2); }
  const hosts = new Map();
  for (const u of new Set(pub.flatMap((q) => q.sources.map((s) => s.url)))) { const h = new URL(u).host; (hosts.get(h) || hosts.set(h, []).get(h)).push(u); }
  const result = {};
  const head = (u) => new Promise((done) => execFile('curl', ['-sSL', '-o', '/dev/null', '-w', '%{http_code}', '--max-time', '40', '-A', 'Mozilla/5.0 (link check)', u], (e, stdout) => done(Number(stdout) || 0)));
  const queue = [...hosts.values()];
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let list; (list = queue.shift());) for (const u of list) { result[u] = await head(u); await new Promise((r) => setTimeout(r, 1000)); }
  }));
  fs.writeFileSync(out, JSON.stringify({ date: today, result }, null, 1) + '\n');
  const bad = Object.entries(result).filter(([, c]) => c !== 200);
  bad.forEach(([u, c]) => console.log(c, u));
  console.log(`${Object.keys(result).length} 件中 200 以外 ${bad.length} 件（0 はこの環境から届かなかったもの）`);
}
