// 保存の失敗で記録を失わない・済みにしない（DOM を使わない分）。画面は tests/e2e/save.e2e.cjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const C = createRequire(import.meta.url)('../js/core.js');

const BANK = { version: 't', questions: [{ id: 'a', course: '専門', subject: 'S01', subtopic: 'x', answer: 0 }, { id: 'b', course: '専門', subject: 'S01', subtopic: 'x', answer: 0 }], legacyMap: { '1_0': { id: 'a', active: true } } };
function memory() {
  const m = new Map();
  const ls = { fail: () => false, getItem: (k) => (m.has(k) ? m.get(k) : null), removeItem: (k) => m.delete(k), key: (i) => [...m.keys()][i] ?? null, get length() { return m.size; },
    setItem: (k, v) => { if (ls.fail(k)) throw new Error('QuotaExceededError'); m.set(k, String(v)); }, all: () => Object.fromEntries(m) };
  return ls;
}
const make = (ls = memory()) => { const st = new C.Store(ls); C.migrate(st, BANK); return { ls, st, S: new C.State(st, BANK) }; };
const live = (ls) => Object.fromEntries(Object.entries(ls.all()).filter(([k]) => !k.startsWith('himq_backup_')));
const afterWrites = (n) => { let i = 0; return () => ++i > n; };

test('書けなかった分は残り、flush で書き直せる', () => {
  const { ls, st, S } = make();
  ls.fail = () => true;
  S.answer('a', true); S.toggleBookmark('b');
  assert.equal(S.unsaved(), true);
  assert.equal(S.flush(), false);
  const file = C.exportData(st, BANK, Date.now(), S);
  assert.ok(JSON.parse(file.himq_v8_q).a, '書き出しに未保存の解答が入る');
  ls.fail = () => false;
  assert.equal(S.flush(), true);
  assert.equal(S.unsaved(), false);
  assert.ok(JSON.parse(ls.getItem('himq_v8_q')).a);
  assert.deepEqual(JSON.parse(ls.getItem('himq_v8_bm')), ['b']);
});

test('保存できていない間に別のタブが書いても、両方の解答が残る。別のタブの全リセットは戻さない', () => {
  const { ls, st, S } = make();
  const other = new C.State(st, BANK);
  ls.fail = () => true; S.answer('a', true); ls.fail = () => false;
  other.answer('b', true);
  assert.equal(S.flush(), true);
  assert.deepEqual(Object.keys(JSON.parse(ls.getItem('himq_v8_q'))).sort(), ['a', 'b']);
  assert.equal(JSON.parse(ls.getItem('himq_v8_log')).length, 2);
  ls.fail = () => true; S.answer('a', false); ls.fail = () => false;
  C.resetAll(st, Date.now() + 1000);
  S.flush();
  assert.equal(ls.getItem('himq_v8_q'), null);
});

test('取り込み: 控えの後に一切書けなくなっても、記録は消えない', () => {
  const { ls, st, S } = make();
  S.answer('a', true);
  const file = C.exportData(st, BANK);
  S.answer('b', true);
  const before = live(ls);
  ls.fail = afterWrites(1);
  assert.throws(() => C.importData(st, BANK, file), /取り込み前のままです/);
  assert.deepEqual(live(ls), before);
});

test('取り込み: 途中まで書けて戻せないときは、その通りに伝える（控えから戻せる）', () => {
  const { ls, st, S } = make();
  S.answer('a', true);
  const file = C.exportData(st, BANK);
  S.answer('b', true);
  const before = live(ls);
  ls.fail = afterWrites(3); // 控え・設定・解答の記録まで書けて、そこから書けない
  assert.throws(() => C.importData(st, BANK, file), /戻せていません/);
  ls.fail = () => false;
  C.restoreBackup(st, 'last');
  assert.deepEqual(live(ls), before);
});

test('復元: 控えが書けなければ始めない。途中で書けなくなっても、戻し先の控えは残る', () => {
  const { ls, st, S } = make();
  S.answer('a', true);
  C.resetAll(st);
  const before = live(ls), backup = ls.getItem('himq_backup_last');
  ls.fail = () => true;
  assert.throws(() => C.restoreBackup(st, 'last'), /中止/);
  assert.deepEqual(live(ls), before);
  assert.equal(ls.getItem('himq_backup_last'), backup);
  ls.fail = (k) => k === 'himq_v8_q';
  assert.throws(() => C.restoreBackup(st, 'last'), /復元できませんでした/);
  assert.equal(ls.getItem('himq_backup_last'), backup);
});

test('旧版の引き継ぎ: 移した記録が書けなければ済みにしない', () => {
  const ls = memory(), st = new C.Store(ls);
  ls.setItem('himq_wrong', JSON.stringify([{ chId: 1, qIdx: 0 }]));
  ls.fail = (k) => k === 'himq_v8_q';
  assert.equal(C.migrate(st, BANK).migrated, false);
  assert.equal(ls.getItem('himq_v8_meta'), null);
  new C.State(st, BANK).setExamDate('2027-02-14'); // 試験日を入れても済みにならない
  ls.fail = () => false;
  assert.equal(C.migrate(st, BANK).migrated, true);
  assert.equal(JSON.parse(ls.getItem('himq_v8_q')).a.wf, 1);
  assert.equal(JSON.parse(ls.getItem('himq_v8_meta')).examDate, '2027-02-14');
});

test('壊れた途中の保存も控える。控えが書けないキーは上書きしない', () => {
  const ls = memory(), st = new C.Store(ls);
  ls.setItem('himq_v8_meta', JSON.stringify({ schema: 8 }));
  ls.setItem('himq_v8_mock', '{"ids":');
  ls.setItem('himq_v8_q', 'こわれた');
  ls.fail = (k) => k === 'himq_backup_broken';
  const S = new C.State(st, BANK);
  assert.deepEqual(S.broken.sort(), ['himq_v8_mock', 'himq_v8_q']);
  S.answer('a', true);
  assert.equal(ls.getItem('himq_v8_q'), 'こわれた');
  assert.equal(S.unsaved(), true);
  ls.fail = () => false;
  assert.equal(S.flush(), true);
  assert.match(ls.getItem('himq_backup_broken'), /こわれた/);
});

test('新しい版の書き出しは取り込まない', () => {
  const { st } = make();
  assert.throws(() => C.importData(st, BANK, { himq_v8_meta: JSON.stringify({ schema: 9 }) }), /新しい版/);
});
