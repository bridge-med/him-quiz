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
const open = BANK.questions.filter((q) => !q.off); // 設定で止めている問題（bank/settings.json）は、もともと出題されない
const dated = open.filter((q) => q.review);
// 期限の日は法令ごとに違う。どの日でも、前の日の夜まで出て、その日の朝から外れる
const dates = [...new Set(dated.map((q) => q.review.date))].sort();
const at = (date, days, hour) => { const [y, m, d] = date.split('-').map(Number); return new Date(y, m - 1, d + days, hour, 0).getTime(); };
assert.ok(dates.length > 0, '期限つきの問題がない（このテストの前提が変わった）');
const before = at(dates[0], -1, 23), after = at(dates[dates.length - 1], 0, 1);

test('期限の日から外れる。前の日までは出る', () => {
  for (const date of dates) {
    const eve = C.activeBank(BANK, at(date, -1, 23)).questions, day = C.activeBank(BANK, at(date, 0, 1)).questions;
    assert.equal(eve.length, open.length - dated.filter((q) => q.review.date < date).length, `${date} の前の日`);
    assert.equal(day.length, open.length - dated.filter((q) => q.review.date <= date).length, `${date} の当日`);
    assert.ok(eve.some((q) => q.review && q.review.date === date) && !day.some((q) => q.review && q.review.date === date), date);
  }
  assert.equal(C.activeBank(BANK, before).questions.length, open.length);
  assert.equal(C.activeBank(BANK, after).questions.length, open.length - dated.length);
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
