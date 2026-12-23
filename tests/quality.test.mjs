// 問題の品質の短い検査（CI で走る）。詳しい点検は node tools/audit.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadBank } from '../tools/build.mjs';
import { errorsOf, overdueOf, biasOf } from '../tools/lib/quality.mjs';

const { questions, due } = loadBank();
const today = process.env.HIMQ_TODAY || new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' });

test('公開する問題に、形の誤り（正答の範囲・同じ選択肢・出典・複数選択の問い方・同じ問題）がない', () => {
  assert.deepEqual(errorsOf(questions), []);
});

// 期限を過ぎても、試験も公開も止めない（画面が出題から外す。tests/review-due.test.mjs）。警告を出すだけ
test('法令の改正で見直す問題の一覧は問題を指している。期限を過ぎたら警告する', (t) => {
  for (const d of due) assert.ok(questions.some((q) => q.id === d.id), `bank/review-due.json の ${d.id} が問題にない`);
  for (const w of overdueOf(questions, due, today)) {
    t.diagnostic(`${w.id}: ${w.detail}`);
    if (process.env.GITHUB_ACTIONS) console.log(`::warning title=見直し期限::${w.id}: ${w.detail}`);
  }
});

test('正答の位置が偏っていない（どの位置も、均等の 1.5 倍まで）', () => {
  for (const counts of Object.values(biasOf(questions).position)) {
    const n = counts.reduce((a, b) => a + b, 0);
    for (const c of counts) assert.ok(c <= (n / counts.length) * 1.5, `偏り: ${counts.join('/')}`);
  }
});

test('括弧の言いかえが、正答だけに寄っていない（偶然の 1.5 倍まで）', () => {
  for (const [group, g] of Object.entries(biasOf(questions).gloss)) assert.ok(g.answer <= Math.max(3, g.expected * 1.5), `${group}: ${g.n}問のうち正答に付くもの ${g.answer}（偶然なら約 ${g.expected}）`);
});
