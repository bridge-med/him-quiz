// 240問の模擬試験（出題の選び方・時間）と、誤答の間隔を空けた再出題の単体テスト。 node --test tests/*.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
process.env.TZ = 'Asia/Tokyo';
const C = require('../js/core.js');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const DAY = C.DAY;
const T0 = new Date(2026, 11, 10, 9, 0, 0).getTime(); // 2026-12-10 09:00 JST

function loadBank() {
  const w = {};
  new Function('window', 'self', fs.readFileSync(path.join(ROOT, 'data/bank.js'), 'utf8'))(w, w);
  return w.HIMQ_BANK;
}
function memLS() {
  const m = {};
  return { getItem: (k) => (Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null), setItem: (k, v) => { m[k] = String(v); }, removeItem: (k) => { delete m[k]; }, key: (i) => Object.keys(m)[i] ?? null, get length() { return Object.keys(m).length; } };
}
// 科目ごとの問題数を指定して作る小さなバンク
function bankOf(counts, course = '専門') {
  const qs = [];
  for (const [s, n] of Object.entries(counts)) for (let i = 0; i < n; i++) qs.push({ id: `${s}-${i}`, subject: s, course, subtopic: 't', answer: 0, choices: ['a', 'b', 'c', 'd'] });
  return { version: 'test', questions: qs };
}
const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
const twelve = (n) => Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`S${String(i + 1).padStart(2, '0')}`, n]));

// ---------- 配分（allocateMock） ----------
test('配分: 既定は専門課程12科目に20問ずつ、合計240問', () => {
  const p = C.allocateMock(twelve(100));
  assert.equal(p.total, 240); assert.equal(p.requested, 240); assert.equal(p.complete, true);
  assert.equal(sum(p.alloc), 240);
  assert.deepEqual([...new Set(Object.values(p.alloc))], [20]);
  assert.deepEqual(p.shortages, []); assert.equal(p.redistributed, 0);
});

test('配分: 割り切れない出題数でも合計が合い、差は科目順に1問ずつ', () => {
  const p = C.allocateMock({ A: 50, B: 50, C: 50 }, { total: 100 });
  assert.deepEqual(p.alloc, { A: 34, B: 33, C: 33 });
  assert.equal(sum(p.alloc), 100);
});

test('配分: 問題数が足りない科目は全問を出し、不足分をほかの科目へ回す（合計は保つ）', () => {
  const avail = { ...twelve(100), S03: 7 };
  const p = C.allocateMock(avail);
  assert.equal(p.alloc.S03, 7, '足りない科目はあるだけ');
  assert.equal(sum(p.alloc), 240, '合計は240のまま');
  assert.equal(p.complete, true);
  assert.deepEqual(p.shortages, [{ subject: 'S03', want: 20, have: 7 }]);
  assert.equal(p.redistributed, 13);
  for (const [s, n] of Object.entries(p.alloc)) assert.ok(n <= avail[s], `${s} が手持ちを超えた`);
  // 回す先は科目順に1問ずつ: 13問 → 11科目に1問ずつ＋先頭の2科目にもう1問
  assert.equal(p.alloc.S01, 22); assert.equal(p.alloc.S02, 22); assert.equal(p.alloc.S04, 21); assert.equal(p.alloc.S12, 21);
});

test('配分: バンク全体が出題数に足りないときは、あるだけを出して complete を false にする', () => {
  const p = C.allocateMock({ A: 5, B: 3 }, { total: 240 });
  assert.deepEqual(p.alloc, { A: 5, B: 3 });
  assert.equal(p.total, 8); assert.equal(p.requested, 240); assert.equal(p.complete, false);
  assert.equal(p.shortages.length, 2);
});

test('配分: 問題が1問もない・科目がない場合も落ちない', () => {
  const p = C.allocateMock({}, { total: 240 });
  assert.deepEqual(p.alloc, {}); assert.equal(p.total, 0); assert.equal(p.complete, false);
  const p2 = C.allocateMock({ A: 0, B: 10 }, { total: 4 });
  assert.deepEqual(p2.alloc, { B: 4 });
});

test('配分: split=proportional はバンクの問題数に比例し、合計が合う', () => {
  const p = C.allocateMock({ A: 300, B: 100, C: 200 }, { total: 240, split: 'proportional' });
  assert.deepEqual(p.alloc, { A: 120, B: 40, C: 80 });
  const p2 = C.allocateMock({ A: 107, B: 103, C: 121, D: 272 }, { total: 240, split: 'proportional' });
  assert.equal(sum(p2.alloc), 240);
  assert.ok(p2.alloc.D > p2.alloc.A);
});

test('配分: perSubject を書くと、その数が優先され、合計が出題数になる', () => {
  const p = C.allocateMock({ A: 100, B: 100, C: 100 }, { total: 240, perSubject: { A: 10, B: 30 } });
  assert.deepEqual(p.alloc, { A: 10, B: 30 });
  assert.equal(p.requested, 40);
  // 設定にあるがバンクにない科目は、不足として報告し、ほかの科目で埋める
  const p2 = C.allocateMock({ A: 100 }, { perSubject: { A: 10, Z: 5 } });
  assert.deepEqual(p2.alloc, { A: 15 });
  assert.deepEqual(p2.shortages, [{ subject: 'Z', want: 5, have: 0 }]);
});

test('配分: 乱数を使わない（同じ入力なら同じ結果）', () => {
  const avail = { ...twelve(30), S05: 3, S09: 11 };
  assert.deepEqual(C.allocateMock(avail), C.allocateMock(avail));
});

// ---------- 出題（buildMock） ----------
test('出題: 240問・重複なし・科目ごとの数が配分どおり・専門課程だけ', () => {
  const bank = bankOf(twelve(40));
  bank.questions.push(...bankOf({ B12: 30 }, '基礎').questions);
  const ex = C.buildMock(bank, null, { seed: 7 });
  assert.equal(ex.ids.length, 240);
  assert.equal(new Set(ex.ids).size, 240, '重複がある');
  const by = {};
  ex.ids.forEach((id) => { const s = id.split('-')[0]; by[s] = (by[s] || 0) + 1; });
  assert.deepEqual(by, ex.alloc);
  assert.ok(!by.B12, '基礎課程が混ざった');
  assert.equal(ex.minutes, C.MOCK_CONFIG.minutes);
  assert.equal(ex.type, 'mock240'); assert.equal(ex.complete, true);
});

test('出題: 同じ種なら同じ出題、種が違えば違う出題', () => {
  const bank = bankOf(twelve(40));
  const a = C.buildMock(bank, null, { seed: 12345 }), b = C.buildMock(bank, null, { seed: 12345 }), c = C.buildMock(bank, null, { seed: 12346 });
  assert.deepEqual(a.ids, b.ids);
  assert.notDeepEqual(a.ids, c.ids);
  assert.equal(a.seed, 12345);
});

test('出題: 種を渡さなければ種を作って返し、その種で再現できる', () => {
  const bank = bankOf(twelve(40));
  const a = C.buildMock(bank);
  assert.ok(Number.isInteger(a.seed) && a.seed > 0);
  assert.deepEqual(C.buildMock(bank, null, { seed: a.seed }).ids, a.ids);
});

test('出題: order=subject は科目順にまとまり、shuffled は混ざる（中身は同じ数）', () => {
  const bank = bankOf(twelve(40));
  const a = C.buildMock(bank, null, { seed: 3 });
  const subs = a.ids.map((id) => id.split('-')[0]);
  assert.deepEqual(subs, subs.slice().sort(), '科目順になっていない');
  const b = C.buildMock(bank, { order: 'shuffled' }, { seed: 3 });
  assert.equal(new Set(b.ids).size, 240);
  assert.notDeepEqual(b.ids.map((id) => id.split('-')[0]), subs);
});

test('出題: 科目の問題数が足りないときも重複なしで240問。バンク全体が足りなければ時間も比例して短くする', () => {
  const ex = C.buildMock(bankOf({ ...twelve(40), S07: 4 }), null, { seed: 9 });
  assert.equal(ex.ids.length, 240); assert.equal(new Set(ex.ids).size, 240);
  assert.equal(ex.ids.filter((id) => id.startsWith('S07-')).length, 4);
  assert.deepEqual(ex.shortages, [{ subject: 'S07', want: 20, have: 4 }]);
  const small = C.buildMock(bankOf({ A: 30, B: 30 }), null, { seed: 9 });
  assert.equal(small.ids.length, 60); assert.equal(small.complete, false);
  assert.equal(small.minutes, Math.round(C.MOCK_CONFIG.minutes * 60 / 240));
});

test('出題: 公開バンクで240問（12科目×20問）を重複なしで組める。採点は科目別に出る', () => {
  const bank = loadBank();
  const ex = C.buildMock(bank, null, { seed: 20261210 });
  assert.equal(ex.ids.length, 240); assert.equal(new Set(ex.ids).size, 240);
  assert.deepEqual(ex.shortages, []);
  assert.equal(Object.keys(ex.alloc).length, 12);
  for (const n of Object.values(ex.alloc)) assert.equal(n, 20);
  const byId = Object.fromEntries(bank.questions.map((q) => [q.id, q]));
  assert.ok(ex.ids.every((id) => byId[id] && byId[id].course === '専門'));
  const answers = {};
  ex.ids.forEach((id, i) => { if (i % 3 !== 2) answers[id] = i % 3 === 0 ? byId[id].answer : (byId[id].answer + 1) % byId[id].choices.length; });
  const r = C.scoreExam(bank, ex.ids, answers);
  assert.equal(r.total, 240); assert.equal(r.correct, 80); assert.equal(r.unanswered, 80);
  assert.equal(Object.keys(r.perSubject).length, 12);
  for (const p of Object.values(r.perSubject)) assert.equal(p[1], 20);
});

test('既存の模擬試験（全範囲50問など）の構成は変えていない', () => {
  assert.deepEqual(C.EXAM_TYPES.full, { title: '全範囲模擬試験', count: 50, minutes: 60 });
  const ex = C.buildExam(loadBank(), 'full', { seed: 1 });
  assert.equal(ex.ids.length, 50); assert.equal(ex.minutes, 60);
});

// ---------- 時間（中断中は止める） ----------
test('時間: 240問の模擬試験は、解いている間だけ進み、中断中と閉じていた間は進まない', () => {
  const ex = { minutes: 288, pausable: true, elapsedMs: 0, runningSince: T0, startedAt: T0 };
  assert.equal(C.examRemainingMs(ex, T0), 288 * 60000);
  assert.equal(C.examRemainingMs(ex, T0 + 10 * 60000), 278 * 60000);
  C.examCheckpoint(ex, T0 + 10 * 60000, false); // 10分で中断
  assert.equal(ex.runningSince, null); assert.equal(ex.elapsedMs, 10 * 60000);
  assert.equal(C.examRemainingMs(ex, T0 + 3 * DAY), 278 * 60000, '中断中に進んだ');
  C.examResume(ex, T0 + 3 * DAY); // 3日後に再開
  assert.equal(C.examRemainingMs(ex, T0 + 3 * DAY + 5 * 60000), 273 * 60000);
  // 保存（経過を確定）してからブラウザを閉じ、翌日に読み直す: 閉じていた間は数えない
  C.examCheckpoint(ex, T0 + 3 * DAY + 5 * 60000, true);
  const saved = JSON.parse(JSON.stringify(ex));
  C.examResume(saved, T0 + 4 * DAY);
  assert.equal(C.examRemainingMs(saved, T0 + 4 * DAY), 273 * 60000);
  assert.equal(C.examElapsedMs(saved, T0 + 4 * DAY + 60000), 16 * 60000);
  // 時間切れは 0 で止まる
  assert.equal(C.examRemainingMs(saved, T0 + 4 * DAY + 999 * 60000), 0);
});

test('時間: 従来の模擬試験は開始時刻からの経過のまま（中断中も進む）', () => {
  const ex = { minutes: 60, startedAt: T0 };
  assert.equal(C.examRemainingMs(ex, T0 + 20 * 60000), 40 * 60000);
  C.examCheckpoint(ex, T0 + 20 * 60000, false); C.examResume(ex, T0 + 50 * 60000);
  assert.equal(C.examRemainingMs(ex, T0 + 50 * 60000), 10 * 60000);
  assert.equal(C.examElapsedMs(ex, T0 + 50 * 60000), 50 * 60000);
  assert.equal(ex.elapsedMs, undefined);
});

// ---------- 誤答の間隔を空けた再出題 ----------
test('誤答の復習: 誤答はすぐ今日の分に入り、正答すると翌日まで今日の分から外れる（リストには残る）', () => {
  const bank = bankOf({ A: 6 });
  const S = new C.State(new C.Store(memLS()), bank);
  S.answer('A-0', false, { ts: T0 });
  S.answer('A-1', false, { ts: T0 });
  assert.deepEqual(S.wrongList(bank.questions, { dueOnly: true, now: T0 + 60000 }).sort(), ['A-0', 'A-1']);
  S.answer('A-0', true, { ts: T0 + 120000 }); // 同じ日に解き直して正答
  assert.deepEqual(S.wrongList(bank.questions, { dueOnly: true, now: T0 + 180000 }), ['A-1'], '正答した問題が同じ日にまた出た');
  assert.deepEqual(S.wrongList(bank.questions).sort(), ['A-0', 'A-1'], '誤答リストからは外れない');
  // 翌日になると今日の分に戻る
  assert.deepEqual(S.wrongList(bank.questions, { dueOnly: true, now: T0 + DAY + 180000 }).sort(), ['A-0', 'A-1']);
  // 翌日に正答すると（異なる2日の正答）誤答リストから外れる
  S.answer('A-0', true, { ts: T0 + DAY + 240000 });
  assert.deepEqual(S.wrongList(bank.questions), ['A-1']);
});

test('誤答の復習: 引数なしの wrongList は従来どおり全件を返す', () => {
  const bank = bankOf({ A: 3 });
  const S = new C.State(new C.Store(memLS()), bank);
  S.answer('A-0', false, { ts: T0 }); S.answer('A-0', true, { ts: T0 + 1000 });
  assert.deepEqual(S.wrongList(bank.questions), ['A-0']);
});

test('復習の予定: 今日・明日・7日以内・それ以降に分けて数える。合計は誤答リストの数', () => {
  const bank = bankOf({ A: 8 });
  const S = new C.State(new C.Store(memLS()), bank);
  S.answer('A-0', false, { ts: T0 });                                  // 今日
  S.answer('A-1', false, { ts: T0 }); S.answer('A-1', true, { ts: T0 + 1000 }); // 正答 → 明日
  S.answer('A-2', true, { ts: T0, conf: 'g' });                         // 勘 → 明日
  S.answer('A-3', true, { ts: T0 });                                    // 誤答リストに入らない
  S.q['A-4'] = { ...C.emptyRec(), n: 2, w: 1, wf: 1, d: T0 + 3 * DAY };  // 3日後
  S.q['A-5'] = { ...C.emptyRec(), n: 2, w: 1, wf: 1, d: T0 + 20 * DAY }; // 20日後
  const r = S.reviewSchedule(bank.questions, T0 + 2000);
  assert.deepEqual(r, { due: 1, tomorrow: 2, week: 1, later: 1, total: 5 });
  assert.equal(r.total, S.wrongList(bank.questions).length);
  assert.equal(r.due, S.wrongList(bank.questions, { dueOnly: true, now: T0 + 2000 }).length);
});

test('模擬試験の誤答は、採点の時点で誤答リストと今日の復習に入る', () => {
  const bank = bankOf(twelve(25));
  const S = new C.State(new C.Store(memLS()), bank);
  const ex = C.buildMock(bank, null, { seed: 5 });
  ex.ids.slice(0, 30).forEach((id, i) => S.answer(id, i % 2 === 0, { mode: 'exam', ts: T0 }));
  assert.equal(S.wrongList(bank.questions, { dueOnly: true, now: T0 }).length, 15);
  assert.equal(S.reviewSchedule(bank.questions, T0).due, 15);
});

test('保存キー: 240問の模擬試験の途中保存は専用の枠で、書き出し・全リセットの対象に入る', () => {
  assert.equal(C.KEYS.mock, 'himq_v8_mock');
  assert.notEqual(C.KEYS.mock, C.KEYS.session);
  const ls = memLS(), store = new C.Store(ls), bank = bankOf({ A: 3 });
  store.set(C.KEYS.meta, { schema: 8 });
  store.set(C.KEYS.mock, { ids: ['A-0'], answers: {}, exam: { pausable: true } });
  const out = C.exportData(store, bank, T0);
  assert.ok(out[C.KEYS.mock], '書き出しに入っていない');
  C.resetAll(store, T0);
  assert.equal(store.get(C.KEYS.mock, null), null, '全リセットで消えていない');
  C.restoreBackup(store, 'last', T0);
  assert.ok(store.get(C.KEYS.mock, null), 'バックアップから戻らない');
});

test('途中保存の持ち主: 別のタブで採点・破棄された後（保存なし）や、別の模擬試験の保存は、自分のものと見なさない', () => {
  const exam = { pausable: true, seed: 111, startedAt: T0 };
  assert.equal(C.sameMock({ ids: ['a'], exam: { pausable: true, seed: 111, startedAt: T0, elapsedMs: 5 } }, exam), true);
  assert.equal(C.sameMock(null, exam), false, '採点・破棄で消えた後');
  assert.equal(C.sameMock({ ids: ['a'], exam: { seed: 222, startedAt: T0 } }, exam), false, '別の種');
  assert.equal(C.sameMock({ ids: ['a'], exam: { seed: 111, startedAt: T0 + 1 } }, exam), false, '同じ種で始め直した別の試験');
  assert.equal(C.sameMock({ ids: ['a'] }, exam), false);
});

test('保存の失敗: 保存領域が一杯のとき Store.set は false を返す（呼ぶ側が中断を止める判断に使う）', () => {
  const ls = memLS(); const real = ls.setItem;
  ls.setItem = (k, v) => { if (k === C.KEYS.mock) throw new Error('QuotaExceededError'); real(k, v); };
  const store = new C.Store(ls);
  assert.equal(store.set(C.KEYS.mock, { ids: ['a'] }), false);
  assert.equal(store.ok, false);
  assert.equal(store.get(C.KEYS.mock, null), null);
  assert.equal(store.set(C.KEYS.session, { ids: ['a'] }), true);
});
