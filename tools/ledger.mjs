#!/usr/bin/env node
// 検証台帳（bank/verification-ledger.json）の集計・検査・記録。
//   node tools/ledger.mjs                 検査して、検証の状況ごとの問題数を出す
//   node tools/ledger.mjs --sync          公開している問題のうち台帳にないものを「未検証」で足し、公開していない問題の項目を外す
//   node tools/ledger.mjs --record ANSWERS.jsonl --date YYYY-MM-DD --run 名前
//        解き直しの答え（1 行 1 問の {"id","a"}。tools/blind.mjs で作った、正答のない入力から解いたもの）を
//        登録された正答と機械で突き合わせ、一致・不一致を台帳に書く。確認者の種別は ai。
//        すでに「原典と照合済み」「人の確認済み」の問題は上書きしない。不一致の切り分けは unresolved で入るので、原典を確かめて書き直す。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBank } from './build.mjs';
import { loadLedger, saveLedger, validateLedger, summarize, STATUSES } from './lib/ledger.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const { questions } = loadBank(ROOT);
const ledger = loadLedger(ROOT);
const byId = new Map(questions.map((q) => [q.id, q]));

if (args.includes('--sync')) {
  let added = 0, removed = 0;
  for (const q of questions) if (q.status === 'verified' && !ledger.entries[q.id]) { ledger.entries[q.id] = { status: 'unverified' }; added++; }
  for (const id of Object.keys(ledger.entries)) if (byId.get(id)?.status !== 'verified') { delete ledger.entries[id]; removed++; }
  saveLedger(ROOT, ledger);
  console.log(`sync: 追加 ${added}、除外 ${removed}`);
}

if (args.includes('--record')) {
  const date = opt('--date'), run = opt('--run');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '') || !run) { console.error('--record には --date YYYY-MM-DD と --run 名前 が要る'); process.exit(2); }
  const rows = fs.readFileSync(opt('--record'), 'utf8').split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l));
  let match = 0, mismatch = 0, skipped = 0;
  for (const r of rows) {
    const q = byId.get(r.id);
    if (!q || q.status !== 'verified') { console.error(`NG: ${r.id} は公開している問題ではない`); process.exit(1); }
    const cur = ledger.entries[r.id];
    if (cur && (cur.status === 'source-checked' || cur.status === 'human-reviewed')) { skipped++; continue; }
    if (r.a === q.answer) { ledger.entries[r.id] = { status: 'ai-resolve-match', checkedAt: date, checker: 'ai', run }; match++; }
    else { ledger.entries[r.id] = { status: 'ai-resolve-mismatch', checkedAt: date, checker: 'ai', run, finding: 'unresolved', note: `解いた側の答えは選択肢 ${r.a + 1}` }; mismatch++; }
  }
  saveLedger(ROOT, ledger);
  console.log(`record: 一致 ${match}、不一致 ${mismatch}、上書きしなかったもの ${skipped}`);
}

const errs = validateLedger(ledger, questions);
if (errs.length) { errs.slice(0, 50).forEach((e) => console.error('NG: ' + e)); console.error(`台帳の指摘 ${errs.length} 件`); process.exit(1); }
const sum = summarize(ledger);
console.log(`台帳: ${Object.keys(ledger.entries).length} 問`);
for (const s of Object.keys(STATUSES)) console.log(`  ${s}: ${sum[s] || 0}`);
