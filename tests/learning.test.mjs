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

test('今日の学習の内訳（復習・まだ解いていない・残り）は、実際に出す問題と一致する', () => {
  const kinds = (S, ids, now) => ids.reduce((o, id) => { const r = S.rec(id); o[!r || !r.n ? 'fresh' : C.isDue(r, now) ? 'review' : 'again']++; return o; }, { review: 0, fresh: 0, again: 0 });
  const cases = { // 解いた数、うち誤答の数、何日後に見るか
    '初めて': [0, 0, 1], '少し解いた翌日': [4, 2, 1], '復習が溜まった': [25, 18, 40], '全問解いた直後': [30, 0, 0], '全問解いて溜まった': [30, 30, 40],
  };
  for (const [name, [seen, wrong, days]] of Object.entries(cases)) {
    const { S } = mk(); for (let i = 0; i < seen; i++) S.answer(`q${i}`, i >= wrong, { ts: NIGHT });
    const now = NIGHT + days * DAY + 60e3;
    for (const n of [5, 10, 20, 40]) {
      const ids = S.smartSession(S.bank.questions, n, { now, seed: n }), m = S.sessionMix(S.bank.questions, n, now);
      assert.deepEqual({ review: m.review, fresh: m.fresh, again: m.again }, kinds(S, ids, now), `${name} ${n}問`);
      assert.equal(m.review + m.fresh + m.again, ids.length, `${name} ${n}問の合計`);
      assert.equal(m.due, S.dueList(S.bank.questions, now).length, `${name} 復習の日が来た数`);
    }
  }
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
  assert.equal(S.studyDays(7, MORNING)[0].n, 1); assert.deepEqual(S.dueList(S.bank.questions, MORNING), ['q1', 'q0'], '誤答が先、日の来た習熟問題が後');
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
  assert.deepEqual(C.importSummary({ himq_v8_q: '{"a":{"n":1},"b":{"n":0}}', himq_v8_exams: '[{"at":1,"title":"x","pct":50,"correct":1,"total":2}]', _exportDate: '2026-12-01T00:00:00Z' }), { questions: 1, exams: 1, legacyWrong: 0, at: '2026-12-01T00:00:00Z', v8: true });
  assert.equal(C.importSummary({ himq_wrong: '[{"chId":1,"qIdx":0}]' }).legacyWrong, 1);
});

test('習熟した問題に「迷った」を付けると、次の復習は明日。翌日は復習に数え、誤答が溜まっていても今日の学習に入る', () => {
  const { S } = mk();
  S.answer('q0', true, { ts: NIGHT - 2 * DAY }); S.answer('q0', true, { ts: NIGHT - DAY });
  const r = S.answer('q0', true, { ts: NIGHT }); S.setConfidence('q0', r.before, true, 'u', r.ts, '');
  assert.ok(C.isMastered(S.rec('q0'))); assert.deepEqual(S.dueList(S.bank.questions, NIGHT + 60e3), []);
  assert.deepEqual(S.dueList(S.bank.questions, MORNING), ['q0']);
  for (let i = 1; i < 28; i++) S.answer(`q${i}`, false, { ts: NIGHT });
  for (const n of [5, 10, 20]) assert.ok(S.smartSession(S.bank.questions, n, { now: MORNING, seed: n }).includes('q0'), `${n}問`);
  const rq = S.reviewQueue(S.bank.questions, 10, MORNING); assert.equal(rq.length, 10); assert.equal(rq.at(-1).id, 'q0');
  assert.equal(S.dueList(S.bank.questions, MORNING).length, S.reviewSchedule(S.bank.questions, MORNING, true).due, '数え方がそろっている');
  assert.deepEqual(S.reviewQueue(S.bank.questions, 100, MORNING).map((q) => q.id).sort(), S.dueList(S.bank.questions, MORNING).sort(), '多めに求めると復習の全部になる');
});

test('2つのタブ: 古いタブの解答・ブックマーク・試験日・模試の記録が、新しいタブの記録を消さない', () => {
  const l = ls(), a = new C.State(new C.Store(l), bank()), b = new C.State(new C.Store(l), bank());
  b.answer('q1', true, { ts: NIGHT }); b.toggleBookmark('q1'); b.setExamDate('2027-02-01'); b.addExam({ at: 1, title: 'x', pct: 50, correct: 1, total: 2 });
  a.answer('q2', false, { ts: NIGHT + 1 }); a.toggleBookmark('q2'); a.addExam({ at: 2, title: 'y', pct: 50, correct: 1, total: 2 });
  const s = new C.State(new C.Store(l), bank());
  assert.deepEqual(Object.keys(s.q).sort(), ['q1', 'q2']); assert.deepEqual(s.bm, ['q1', 'q2']); assert.equal(s.log.length, 2);
  assert.deepEqual(s.exams.map((e) => e.at), [1, 2]); assert.equal(s.meta.examDate, '2027-02-01');
  // 別のタブで解き直した後に、古いタブで自信度を付けても巻き戻さない
  const r = b.answer('q3', false, { ts: NIGHT }); a.answer('q3', true, { ts: NIGHT + DAY });
  b.setConfidence('q3', r.before, false, 's', r.ts, ''); assert.equal(b.rec('q3').n, 2);
});

test('保存に失敗した解答は、次の解答でも画面側に残る', () => {
  const { S, l } = mk(); const real = l.setItem; S.answer('q0', true, { ts: NIGHT });
  l.setItem = () => { throw new Error('quota'); }; S.answer('q1', true, { ts: NIGHT }); assert.equal(S.st.ok, false);
  l.setItem = real; S.answer('q2', true, { ts: NIGHT });
  assert.deepEqual(Object.keys(JSON.parse(l._m.himq_v8_q)), ['q0', 'q1', 'q2']);
});

test('形だけ正しい壊れたファイル・無関係な JSON は、確認を出す前（要約の時点）に断る', () => {
  const ok = { himq_v8_meta: '{"schema":8}', himq_v8_q: '{}' };
  const bad = [null, [1], {}, { foo: 1 }, { himq_v8_bm: '[]' }, { ...ok, himq_v8_q: '[1]' }, { ...ok, himq_v8_q: '{"q0":null}' }, { ...ok, himq_v8_q: '{"q0":{"n":"1"}}' }, { ...ok, himq_v8_q: '{"q0":{"n":1,"h":[null]}}' },
    { ...ok, himq_v8_log: '[null]' }, { ...ok, himq_v8_exams: '[null]' }, { ...ok, himq_v8_exams: '[{"at":1,"title":"x","pct":1,"correct":1,"total":1,"items":[null]}]' }, { ...ok, himq_v8_bm: '[null]' }, { ...ok, himq_v8_session: '{"ids":[null]}' }, { ...ok, himq_v8_meta: '[]' }, { himq_wrong: '{}' }];
  for (const d of bad) {
    assert.throws(() => C.importSummary(d), undefined, JSON.stringify(d));
    const { st, l } = mk({ himq_v8_meta: '{"schema":8}', himq_v8_q: '{"q0":{"n":1}}' });
    assert.throws(() => C.importData(st, bank(), d)); assert.equal(l._m.himq_v8_q, '{"q0":{"n":1}}');
  }
  // 自分の書き出しは必ず読める
  const a = mk(), b = mk(); a.st.set('himq_v8_meta', { schema: 8 }); a.S.load(); a.S.answer('q0', false, { ts: NIGHT, conf: 'g' }); a.S.toggleBookmark('q4'); a.st.set('himq_v8_session', null);
  C.importData(b.st, bank(), JSON.parse(JSON.stringify(C.exportData(a.st, bank())))); b.S.load(); assert.deepEqual(b.S.q, a.S.q);
});

test('端末に壊れた1件があっても、ほかの記録は使え、元は控える', () => {
  const { S, l } = mk({ himq_v8_q: '{"q0":{"n":1,"c":1},"q1":null}', himq_v8_exams: '[null]', himq_v8_log: '[null,[1,"q0",1,"",""]]' });
  assert.deepEqual(Object.keys(S.q), ['q0']); assert.equal(S.exams.length, 0); assert.equal(S.log.length, 1);
  assert.deepEqual(S.broken, ['himq_v8_q', 'himq_v8_exams', 'himq_v8_log']);
  assert.match(JSON.parse(l._m.himq_backup_broken).items[0].data.himq_v8_q, /"q1":null/);
});

test('時計が進んでいた間の記録: すぐ復習に出し、解き直すと正しい日付に戻る。学習した日にも出さない', () => {
  const { S } = mk(); const F = NIGHT + 400 * DAY;
  S.answer('q0', true, { ts: F }); S.answer('q1', false, { ts: F }); S.answer('q1', true, { ts: F });
  assert.deepEqual(S.dueList(S.bank.questions, NIGHT).sort(), ['q0', 'q1']);
  assert.deepEqual(S.studyDays(7, NIGHT), []);
  const r = S.answer('q1', true, { ts: NIGHT }).after; assert.equal(r.d, NIGHT + 3 * DAY); assert.equal(r.wf, 1, '未来の正答日は「別の日」に数えない');
  assert.equal(C.examRemainingMs({ minutes: 60, startedAt: F }, NIGHT), 3600e3, '残り時間は制限時間まで');
});
