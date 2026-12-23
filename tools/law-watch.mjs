#!/usr/bin/env node
// 問題が引く法令の改正予定を e-Gov 法令 API で調べ、条文が変わる問題を施行日の順に出す（手で回す。年度の変わり目と、大きな改正の公布の後）。
//   node tools/law-watch.mjs --until 2027-12-31 [--cache DIR] [--all]
// 引用した文が残っていても、同じ条のほかの項・号が変わると、「3つに分類」のような数や選択肢の正誤が変わる。
// そのため、引用ではなく条の全文を、いまの版と施行前の版で比べる。出た問題は人が条文を読み、
// 正答か解説が変わるなら bank/review-due.json に施行日を期限として足す。変わらないと確かめたものは足さない。
// 一覧にすでにある問題は既定では省く（--all で全部）。--cache は取った本文の置き場（リポジトリの外の、新しいディレクトリ）。
import fs from 'node:fs';
import path from 'node:path';
import { loadBank } from './build.mjs';
import { articlesOf, changeOf, citedArticles } from './lib/law.mjs';

const args = process.argv.slice(2), opt = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const until = opt('--until', ''), cache = opt('--cache', ''), API = 'https://laws.e-gov.go.jp/api/2/';
if (!/^\d{4}-\d{2}-\d{2}$/.test(until)) { console.error('--until YYYY-MM-DD が要る'); process.exit(2); }
if (cache) fs.mkdirSync(cache, { recursive: true });

async function get(url, file) {
  const p = cache && file ? path.join(cache, file) : '';
  if (p && fs.existsSync(p)) return JSON.parse(fs.readFileSync(p, 'utf8'));
  for (let t = 0; t < 4; t++) {
    try { const r = await fetch(API + url, { signal: AbortSignal.timeout(120000) }); if (r.ok) { const s = await r.text(); if (p) fs.writeFileSync(p, s); return JSON.parse(s); } } catch (_) { /* 間を空けてやり直す */ }
    await new Promise((r) => setTimeout(r, 2000 * (t + 1)));
  }
  return null;
}
const { questions, due } = loadBank();
const cited = citedArticles(questions.filter((q) => q.status === 'verified'));
const listed = new Map(due.map((d) => [d.id, d.date])), failed = [], rows = [];
for (const [id, nums] of cited) {
  const rev = await get(`law_revisions/${id}`);
  const now = rev && rev.revisions.find((r) => r.current_revision_status === 'CurrentEnforced');
  if (!now) { failed.push(id); continue; }
  const text = async (r) => { const j = await get(`law_data/${r.law_revision_id}?law_full_text_format=json`, r.law_revision_id + '.json'); if (!j) failed.push(r.law_revision_id); return j && articlesOf(j.law_full_text); };
  const next = rev.revisions.filter((r) => r.current_revision_status === 'UnEnforced' && r.amendment_enforcement_date <= until);
  if (!next.length) continue;
  const cur = await text(now), seen = new Set(); if (!cur) continue;
  // 同じ日に施行される改正が 2 つ以上あると、版も分かれる。どの版で変わっても 1 回だけ出す
  for (const r of next.sort((a, b) => (a.amendment_enforcement_date < b.amendment_enforcement_date ? -1 : 1))) {
    const t = await text(r); if (!t) continue;
    for (const [n, ids] of nums) {
      const c = cur.has(n) && !seen.has(n) && changeOf(cur.get(n), t.get(n)); if (!c) continue;
      seen.add(n);
      const rest = [...ids].filter((q) => args.includes('--all') || !(listed.get(q) <= r.amendment_enforcement_date));
      if (rest.length) rows.push({ date: r.amendment_enforcement_date, open: !!r.amendment_scheduled_enforcement_date, law: now.law_title, n, ids: rest, c });
    }
  }
}
rows.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
for (const r of rows) console.log(`${r.date}${r.open ? '（政令で決まる。遅くともこの日）' : ''} ${r.law} 第${r.n.replace('_', '条の').replace(/_/g, 'の')}${r.n.includes('_') ? '' : '条'}: ${r.ids.map((q) => q + (listed.has(q) ? '（一覧にあり）' : '')).join(' ')}\n    …${r.c.at}【${r.c.from}】→【${r.c.to}】`);
console.log(`法令 ${cited.size}、${until} までに条文が変わる箇所 ${rows.length}、読んで確かめる問題 ${new Set(rows.flatMap((r) => r.ids)).size}${failed.length ? `、取れなかったもの ${failed.join(' ')}` : ''}`);
process.exit(failed.length ? 1 : 0);
