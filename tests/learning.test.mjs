// 復習の日・判定の最小問題数・誤答の傾向・記録の保護（js/core.js）。 node --test tests/*.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
process.env.TZ = 'Asia/Tokyo';
const C = require('../js/core.js');
const DAY = C.DAY, NIGHT = new Date(2026, 11, 1, 22, 0, 0).getTime(), MORNING = new Date(2026, 11, 2, 7, 0, 0).getTime();

function ls(init = {}, limit = Infinity) {
  const m = { ...init };
  return {
    getItem: (k) => (Object.hasOwn(m, k) ? m[k] : null),
    setItem: (k, v) => { const rest = Object.entries(m).filter(([x]) => x !== k).reduce((a, [, x]) => a + x.length, 0); if (rest + String(v).length > limit) throw new Error('quota'); m[k] = String(v); },
    removeItem: (k) => { delete m[k]; }, key: (i) => Object.keys(m)[i] ?? null, get length() { return Object.keys(m).length; }, _m: m,
  };
}
const bank = () => ({ version: 't', legacyMap: {}, questions: Array.from({ length: 30 }, (_, i) => ({ id: `q${i}`, subject: i < 15 ? 'S01' : 'S02', course: '専門', subtopic: 'u' + (i % 3), polarity: i % 2 ? 'negative' : 'positive', format: 'knowledge', answer: 0, choices: ['a', 'b', 'c', 'd'] })) });
const mk = (init, limit) => { const l = ls(init, limit), st = new C.Store(l); return { l, st, S: new C.State(st, bank()) }; };

test('夜に正答した誤答は、翌日の朝から復習に出る（時刻ではなく日付で見る）', () => {
  const { S } = mk();
  S.answer('q0', false, { ts: NIGHT }); S.answer('q0', true, { ts: NIGHT + 60e3 });
  assert.deepEqual(S.dueList(S.bank.questions, NIGHT + 120e3), []);
  assert.equal(S.reviewSchedule(S.bank.questions, NIGHT + 120e3).tomorrow, 1);
  assert.deepEqual(S.dueList(S.bank.questions, MORNING), ['q0']);
  assert.deepEqual(S.wrongList(S.bank.questions, { dueOnly: true, now: MORNING }), ['q0']);
  assert.equal(S.stats(S.bank.questions, NIGHT + 120e3).due, 0, '復習の日の前の誤答は「復習対象」に数えない');
});

test('間隔は 1・3・7・14・30 日。習熟した問題も、日が来たら今日の学習に入る', () => {
  let r = null, t = NIGHT; const gaps = [];
  for (let i = 0; i < 6; i++) { r = C.nextRec(r, true, '', t); gaps.push((r.d - t) / DAY); t = r.d; }
  assert.deepEqual(gaps, [1, 3, 7, 14, 30, 30]);
  const { S } = mk();
  S.bank.questions.forEach((q) => { S.answer(q.id, true, { ts: NIGHT }); S.answer(q.id, true, { ts: NIGHT + DAY }); });
  S.answer('q5', true, { ts: NIGHT + DAY * 5 }); // q5 だけ次は 7 日後
  const now = NIGHT + DAY * 6, ids = S.smartSession(S.bank.questions, 29, { now, seed: 1 });
  assert.equal(ids.length, 29); assert.ok(!ids.includes('q5'), '日が来た問題を先に出す');
});

test('弱い単元は 5 問、誤答の傾向は 10 問に満たないうちは判定しない', () => {
  const { S } = mk();
  for (const i of [0, 3, 6, 9]) S.answer(`q${i}`, false, { ts: NIGHT });
  assert.equal(S.weakSubtopics(S.bank.questions).length, 0);
  S.answer('q12', false, { ts: NIGHT });
  assert.equal(S.weakSubtopics(S.bank.questions)[0].key, 'S01|u0');
  assert.ok(S.tendency(S.bank.questions).every((m) => !m.enough));
  S.bank.questions.forEach((q) => S.answer(q.id, q.polarity === 'positive', { ts: NIGHT + 1 }));
  const neg = S.tendency(S.bank.questions).find((m) => m.key === 'negative');
  assert.ok(neg.enough && neg.acc === 0);
});

test('くり返し間違えた問題と「自信あり」の誤答を分けて拾い、解決したら外す', () => {
  const { S } = mk();
  S.answer('q1', false, { ts: NIGHT, conf: 's' }); S.answer('q2', false, { ts: NIGHT }); S.answer('q2', false, { ts: NIGHT + 1 });
  assert.deepEqual(S.stubborn(S.bank.questions), { repeated: ['q2'], sure: ['q1'] });
  S.answer('q1', true, { ts: NIGHT + DAY, conf: 's' });
  assert.deepEqual(S.stubborn(S.bank.questions).sure, []);
});

test('模擬試験で落とした単元: 誤答の多い順。未解答は誤答に数えない', () => {
  const b = bank(), a = {}; ['q0', 'q3', 'q1', 'q2', 'q4'].forEach((id) => { a[id] = id === 'q2' ? 0 : 1; }); delete a.q4;
  const u = C.examUnits(b, C.scoreExam(b, ['q0', 'q3', 'q1', 'q2', 'q4'], a));
  assert.deepEqual(u.map((m) => [m.key, m.wrong, m.blank, m.total]), [['S01|u0', 2, 0, 2], ['S01|u1', 1, 1, 2]]);
});

test('これまでの版の記録（v8 の形、解答の記録 300 件まで）をそのまま読める', () => {
  const old = { q0: { n: 3, c: 2, w: 1, s: 2, b: 2, d: NIGHT, wf: 0, cd: [], h: [[NIGHT, 1, '', 'today']], f: 0, l: NIGHT, cf: '', lc: NIGHT }, q1: { n: 1, c: 0, w: 1, s: 0, b: 0, d: NIGHT, wf: 1, cd: [], h: [], lw: 1, f: 0 } };
  const { S } = mk({ himq_v8_meta: '{"schema":8,"examDate":"2027-01-10"}', himq_v8_q: JSON.stringify(old), himq_v8_bm: '["q9"]', himq_v8_log: JSON.stringify([[NIGHT, 'q0', 1, '', 'today']]), himq_v8_exams: '[{"at":1,"title":"x","pct":50,"correct":1,"total":2}]' });
  assert.deepEqual(S.q, old); assert.deepEqual(S.broken, []); assert.equal(S.bm[0], 'q9'); assert.equal(S.exams.length, 1);
  assert.equal(S.studyDays()[0].n, 1); assert.deepEqual(S.dueList(S.bank.questions, MORNING), ['q1']);
});

test('読めない記録は、上書きする前に元の文字列を控え、書き出しにも入れる', () => {
  const { S, st, l } = mk({ himq_v8_q: '{"q0":{"n":1', himq_v8_bm: '["q3"]' });
  assert.deepEqual(S.broken, ['himq_v8_q']); assert.deepEqual(S.bm, ['q3']);
  S.answer('q1', true, { ts: NIGHT });
  assert.equal(JSON.parse(l._m.himq_backup_broken).items[0].data.himq_v8_q, '{"q0":{"n":1');
  assert.equal(C.exportData(st, bank(), NIGHT)._unreadable.items.length, 1);
});

test('壊れたファイル・控えが取れない・途中で容量が尽きたとき、いまの記録を失わない', () => {
  const init = { himq_v8_meta: '{"schema":8}', himq_v8_q: JSON.stringify({ q0: { n: 1, c: 1 } }) };
  const a = mk(init);
  assert.throws(() => C.importData(a.st, bank(), { himq_v8_q: '{"q0":' }), /壊れています/);
  assert.throws(() => C.importData(a.st, bank(), { himq_v8_q: '[]' }), /形が違います/);
  assert.equal(a.l._m.himq_v8_q, init.himq_v8_q);
  const b = mk(init, 60);
  assert.throws(() => C.importData(b.st, bank(), { himq_v8_q: '{}' }), /控え/); assert.equal(b.l._m.himq_v8_q, init.himq_v8_q);
  assert.throws(() => C.resetAll(b.st), /控え/); assert.equal(b.l._m.himq_v8_q, init.himq_v8_q);
  const c = mk(init, 400);
  assert.throws(() => C.importData(c.st, bank(), { himq_v8_q: JSON.stringify({ q1: { n: 1, x: 'y'.repeat(300) } }) }), /空きが足りず/); assert.equal(c.l._m.himq_v8_q, init.himq_v8_q);
});

test('読み込む前の要約: v8 の形と旧版の形', () => {
  assert.deepEqual(C.importSummary({ himq_v8_q: '{"a":{"n":1},"b":{"n":0}}', himq_v8_exams: '[{}]', _exportDate: '2026-12-01T00:00:00Z' }), { questions: 1, exams: 1, legacyWrong: 0, at: '2026-12-01T00:00:00Z', v8: true });
  assert.equal(C.importSummary({ himq_wrong: '[{"chId":1,"qIdx":0}]' }).legacyWrong, 1);
});
