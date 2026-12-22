// 法令の改正の日を過ぎて未対応の問題は、新しい出題から外す。記録は消さず、模擬試験の問題数と分母はずれない
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const C = createRequire(import.meta.url)('../js/core.js');
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(new URL('../data/bank.js', import.meta.url), 'utf8'), ctx);
const BANK = JSON.parse(JSON.stringify(ctx.window.HIMQ_BANK));
const dated = BANK.questions.filter((q) => q.review);
const before = new Date(2027, 2, 31, 23, 0).getTime(), after = new Date(2027, 3, 1, 1, 0).getTime();

test('期限の日から外れる。前の日までは出る', () => {
  assert.ok(dated.length > 0, '期限つきの問題がない（このテストの前提が変わった）');
  const due = dated.filter((q) => q.review.date === '2027-04-01');
  assert.equal(C.activeBank(BANK, before).questions.length, BANK.questions.length);
  assert.equal(C.activeBank(BANK, after).questions.length, BANK.questions.length - due.length);
  assert.equal(BANK.questions.length, ctx.window.HIMQ_BANK.questions.length, '元のバンクは変えない');
});

test('外した後も、模擬試験の問題数は変わらず、外した問題は出ない', () => {
  const live = C.activeBank(BANK, after), gone = new Set(BANK.questions.filter((q) => C.expired(q, after)).map((q) => q.id));
  const subjects = [...new Set(C.proQuestions(BANK).map((q) => q.subject))];
  for (let seed = 1; seed <= 50; seed++) {
    const exams = [['full'], ['icd'], ['summary'], ...subjects.map((s) => ['subject', s])].map(([t, s]) => [C.buildExam(live, t, { subject: s, seed }), C.buildExam(BANK, t, { subject: s, seed })]);
    exams.push([C.buildMock(live, null, { seed }), C.buildMock(BANK, null, { seed })]);
    for (const [now, was] of exams) {
      assert.equal(now.ids.length, was.ids.length, now.title);
      assert.equal(now.minutes, was.minutes, now.title);
      assert.ok(!now.ids.some((id) => gone.has(id)), now.title);
    }
  }
});

test('外した問題の記録は残り、復習と集計の分母には入らない', () => {
  const m = {}, ls = { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = v; }, removeItem: (k) => { delete m[k]; }, key: (i) => Object.keys(m)[i], get length() { return Object.keys(m).length; } };
  const S = new C.State(new C.Store(ls), BANK), id = dated[0].id;
  S.answer(id, false, { ts: before }); S.toggleBookmark(id);
  const live = C.activeBank(BANK, after).questions;
  assert.ok(!S.wrongList(live).includes(id));
  assert.ok(!S.dueList(live, after).includes(id));
  assert.equal(S.stats(live, after).seen, 0);
  assert.equal(S.stats(live, after).total, live.length);
  assert.ok(S.rec(id) && S.bm.includes(id));
});
