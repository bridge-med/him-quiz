// 問題の品質の短い検査（CI で走る）。詳しい点検は node tools/audit.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadBank } from '../tools/build.mjs';
import { errorsOf, biasOf } from '../tools/lib/quality.mjs';

const { questions, due } = loadBank();
const today = process.env.HIMQ_TODAY || new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' });

test('公開する問題に、形の誤り（正答の範囲・同じ選択肢・出典・複数選択の問い方・同じ問題）がない', () => {
  assert.deepEqual(errorsOf(questions), []);
});

test('法令の改正で見直す問題は、期限の日を過ぎたまま公開しない', () => {
  for (const d of due) assert.ok(questions.some((q) => q.id === d.id), `bank/review-due.json の ${d.id} が問題にない`);
  assert.deepEqual(errorsOf(questions, { due, today }).filter((e) => e.check === 'review-overdue'), []);
});

test('期限の検査は、期限の日から失敗する', () => {
  const day = (t) => errorsOf(questions, { due, today: t }).filter((e) => e.check === 'review-overdue').length;
  const first = due.map((d) => d.date).sort()[0];
  if (!first) return;
  assert.equal(day(new Date(Date.parse(first) - 86400000).toISOString().slice(0, 10)), 0);
  assert.ok(day(first) > 0);
});

test('正答の位置が偏っていない（どの位置も、均等の 1.5 倍まで）', () => {
  for (const counts of Object.values(biasOf(questions).position)) {
    const n = counts.reduce((a, b) => a + b, 0);
    for (const c of counts) assert.ok(c <= (n / counts.length) * 1.5, `偏り: ${counts.join('/')}`);
  }
});
