// 旧版から引き継いだ問題を、bank/settings.json の 1 行で出題から外せるか。外しても、記録と模擬試験は壊れないか
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import { loadBank, buildPublic, bankJs, isLegacy, OFF_TEXT } from '../tools/build.mjs';
const C = createRequire(import.meta.url)('../js/core.js');
const SRC = loadBank();
const build = (askLegacy) => JSON.parse(JSON.stringify(buildPublic({ ...SRC, settings: { askLegacy } })));
const ON = build(true), OFF = build(false);
const now = new Date(2026, 11, 24, 12).getTime(); // 法令の改正の日より前
const asked = C.activeBank(OFF, now), old = ON.questions.filter(isLegacy);
const mem = () => { const m = {}; return { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = v; }, removeItem: (k) => { delete m[k]; }, key: (i) => Object.keys(m)[i], get length() { return Object.keys(m).length; } }; };
const count = (qs) => { const o = {}; qs.forEach((q) => { o[q.subject] = (o[q.subject] || 0) + 1; }); return o; };

test('旧版の問題は、id と由来の記録のどちらで見ても同じ。設定の説明の数とも合う', () => {
  for (const q of SRC.questions) assert.equal(isLegacy(q), /^旧版/.test(q.origin?.by || ''), q.id);
  assert.equal(Number(SRC.settings.note.match(/引き継いだ(\d+)問/)[1]), old.length);
});

test('設定は true か false だけ。書き間違いは、黙って出題を続けずに止まる', () => {
  for (const v of [undefined, 'false', 0, null]) assert.throws(() => buildPublic({ ...SRC, settings: { askLegacy: v } }), /askLegacy/);
});

test('外すと旧版だけが出題から消える。戻せば元のバンクと同じになる', () => {
  assert.equal(C.activeBank(ON, now).questions.length, ON.questions.length);
  assert.deepEqual(asked.questions.map((q) => q.id), ON.questions.filter((q) => !isLegacy(q)).map((q) => q.id));
  assert.equal(OFF.questions.length, ON.questions.length, 'id は残す（記録と過去の点数のため）');
  assert.ok(JSON.stringify(build(true)) === JSON.stringify(ON), '戻しても同じにならない');
  const text = (b) => JSON.stringify(b.questions.filter((q) => !isLegacy(q)).map(({ related, ...q }) => q));
  assert.ok(text(OFF) === text(ON), '残る問題の中身が変わった');
  assert.deepEqual([OFF.legacyMap, OFF.legacyChapters], [ON.legacyMap, ON.legacyChapters], '旧版の記録の引き継ぎ先は変わらない');
});

test('外した問題は、問題文・選択肢・解説・出典のどれも公開ファイルに入らない', () => {
  const keys = ['answer', 'asOf', 'choices', 'course', 'explanation', 'format', 'id', 'off', 'polarity', 'question', 'related', 'sources', 'subject', 'subtopic', 'verifiedAt'];
  const off = OFF.questions.filter((q) => q.off);
  assert.equal(off.length, old.length);
  for (const q of off) { assert.deepEqual(Object.keys(q).sort(), keys, q.id); assert.deepEqual([q.question, q.choices, q.explanation, q.sources], [OFF_TEXT, [], {}, []], q.id); }
  const kind = (b) => b.questions.map((q) => [q.id, q.polarity, q.format].join()).join('\n'); assert.ok(kind(OFF) === kind(ON), '「誤答の傾向」の区分が変わった');
  // 残る問題と同じ文（「どれも該当しない」のような短い選択肢や、同じ資料の名称）は除き、旧版だけの文を探す
  const strings = (q) => [q.question, ...q.choices, q.explanation.correct, q.explanation.point, ...(q.explanation.choiceNotes || [])].filter((s) => s && s.length >= 12);
  const kept = JSON.stringify(ON.questions.filter((q) => !isLegacy(q))), esc = (s) => JSON.stringify(s).slice(1, -1), js = bankJs(OFF);
  const only = [...new Set(old.flatMap(strings))].filter((s) => !kept.includes(esc(s)));
  assert.ok(only.length > 1500, `旧版だけの文 ${only.length}`);
  assert.deepEqual(only.filter((s) => js.includes(esc(s))).slice(0, 5), []);
  // いまの設定で外しているなら、実際に公開するファイルにも入っていない
  if (!SRC.settings.askLegacy) { const pub = ['data/bank.js', 'js/app.js', 'js/core.js', 'index.html', '404.html'].map((f) => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8')).join('\n'); assert.deepEqual(only.filter((s) => pub.includes(esc(s))).slice(0, 5), []); }
});

test('外した後も、専門課程の12科目とすべての単元に問題がある', () => {
  const n = count(asked.questions), pro = OFF.subjects.filter((s) => s.course === '専門');
  assert.equal(pro.length, 12);
  for (const s of pro) {
    assert.ok(n[s.id] >= 20, `${s.short} ${n[s.id]}問`); // 科目別20問・240問（各20問）の模擬試験が作れる数
    for (const u of new Set(ON.questions.filter((q) => q.subject === s.id).map((q) => q.subtopic))) assert.ok(asked.questions.some((q) => q.subject === s.id && q.subtopic === u), `${s.short} ${u}`);
  }
});

test('類題に外した問題が出ない。残る問題の類題はなくならない', () => {
  const off = new Set(old.map((q) => q.id)), was = new Map(ON.questions.map((q) => [q.id, q.related.length]));
  for (const q of OFF.questions) assert.ok(!q.related.some((id) => off.has(id)), q.id);
  for (const q of asked.questions) if (was.get(q.id)) assert.ok(q.related.length > 0, q.id);
});

test('模擬試験は、外す前と同じ問題数・同じ時間で、外した問題は出ない', () => {
  const subjects = OFF.subjects.filter((s) => s.course === '専門').map((s) => s.id);
  for (let seed = 1; seed <= 50; seed++) {
    const make = (b) => [...[['full'], ['icd'], ['summary'], ...subjects.map((s) => ['subject', s])].map(([t, s]) => C.buildExam(b, t, { subject: s, seed })), C.buildMock(b, null, { seed })];
    const a = make(asked), b = make(ON);
    a.forEach((e, i) => { assert.equal(e.ids.length, b[i].ids.length, e.title); assert.equal(e.minutes, b[i].minutes, e.title); assert.ok(!e.ids.some((id) => /^lg-/.test(id)), e.title); });
  }
});

test('外した問題の記録・ブックマーク・過去の模擬試験は残り、復習と集計には入らない', () => {
  const S = new C.State(new C.Store(mem()), ON), day = 86400000, neu = C.proQuestions(asked);
  const lg = old.filter((q) => q.course === '専門').slice(0, 12), nw = neu.slice(0, 12);
  lg.concat(nw).forEach((q, i) => S.answer(q.id, i % 3 === 0, { ts: now - 9 * day }));
  S.toggleBookmark(lg[0].id); S.toggleBookmark(nw[0].id);
  const ids = lg.slice(0, 3).concat(nw.slice(0, 3)).map((q) => q.id), ans = {}; ids.forEach((id) => { ans[id] = 0; });
  const res = { ...C.scoreExam(ON, ids, ans), at: now - 8 * day, startedAt: now - 8 * day - 6e5, title: '見本', type: 'full' }; S.recordExam(res);
  const raw = S.st.snapshot();
  // 同じ端末の記録のまま、外した版を開く
  const T = new C.State(S.st, OFF), qs = asked.questions, off = new Set(old.map((q) => q.id)), clean = (list, m) => assert.ok(list.length > 0 && !list.some((id) => off.has(id)), m);
  assert.deepEqual(T.st.snapshot(), raw, '開いただけで記録が変わった');
  assert.deepEqual([T.q, T.bm, T.log, T.exams], [S.q, S.bm, S.log, S.exams]);
  clean(T.wrongList(qs), '誤答の復習'); clean(T.dueList(qs, now), '復習の日'); clean(T.reviewQueue(qs, 20, now).map((q) => q.id), '復習の順');
  for (let seed = 1; seed <= 30; seed++) clean(T.smartSession(qs, 20, { seed, now }), '今日の学習');
  assert.ok(T.stubborn(qs).repeated.every((id) => !off.has(id)));
  const st = T.stats(neu, now), was = S.stats(C.proQuestions(ON), now);
  assert.equal(st.total, neu.length); assert.equal(st.seen, 12); assert.equal(was.seen, 24);
  // 過去の結果は、同じ解答から同じ点になる
  const again = C.scoreExam(OFF, ids, ans);
  assert.deepEqual([again.correct, again.total, again.perSubject], [res.correct, res.total, res.perSubject]);
  assert.ok(lg.every((q) => T.byId[q.id].question === OFF_TEXT), '外した問題の文が残っている');
  // 書き出し → 読み込みでも、外した問題の記録は落ちない
  const to = new C.Store(mem()), data = C.exportData(T.st, OFF, now, T); C.importData(to, OFF, data);
  assert.deepEqual(new C.State(to, OFF).q, T.q);
});

test('旧版（v2）から初めて移る人も、誤答とブックマークを引き継げる', () => {
  const ls = mem(); ls.setItem('himq_wrong', JSON.stringify([{ chId: 9, qIdx: 0 }, { chId: 6, qIdx: 1 }])); ls.setItem('himq_bookmarks', JSON.stringify([{ chId: 2, qIdx: 0 }]));
  const a = C.migrate(new C.Store(ls), OFF, now);
  assert.ok(a.migrated && a.report.wrong.mapped === 2 && a.report.bookmarks.mapped === 1);
  const S = new C.State(new C.Store(ls), OFF);
  assert.equal(Object.keys(S.q).length, 2); assert.equal(S.bm.length, 1); assert.deepEqual(S.wrongList(asked.questions), []);
});
