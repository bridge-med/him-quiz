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

// いちばん長い選択肢を選ぶだけで当たる、という手がかりを残さない
test('正答だけがいちばん長い問題が、目立って多くない（偶然の 1.25 倍まで）', () => {
  for (const [group, g] of Object.entries(biasOf(questions).longest)) assert.ok(g.longest <= g.expected * 1.25, `${group}: ${g.n}問のうち ${g.longest}（偶然なら約 ${g.expected}）`);
});

test('旧版から移した問題に、正答だけが目立って長いもの（ほかのどれよりも 4 字以上、1.3 倍を超えて長い）がない', () => {
  const long = questions.filter((q) => q.status === 'verified' && q.legacy).filter((q) => {
    const a = q.choices[q.answer].length, o = Math.max(...q.choices.filter((_, i) => i !== q.answer).map((c) => c.length));
    return a - o >= 4 && a > o * 1.3;
  });
  assert.deepEqual(long.map((q) => q.id), []);
});

// 旧版から移した問題は、先に問題があり、出典は 2026-12-06 の点検で後から付いた。どの問題も資料をもとに作った、とは書けない
test('画面の注記と README が、すべての問題を「資料をもとに作った」と言っていない', () => {
  for (const f of ['js/app.js', 'README.md']) assert.doesNotMatch(fs.readFileSync(new URL(`../${f}`, import.meta.url), 'utf8'), /資料をもとに(作った|した)/, f);
});
