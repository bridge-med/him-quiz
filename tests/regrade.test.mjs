// 模擬試験の採点をやり直しても、二重に数えない（書けないキーの組み合わせと、2つのタブを総当たり）
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const C = createRequire(import.meta.url)('../js/core.js');

const BANK = { version: 't', legacyMap: {}, questions: ['a', 'b', 'c'].map((id) => ({ id, course: '専門', subject: 'S01', subtopic: 'x', answer: 0 })) };
function memory() {
  const m = new Map(), ls = { bad: [], getItem: (k) => (m.has(k) ? m.get(k) : null), removeItem: (k) => m.delete(k), key: (i) => [...m.keys()][i] ?? null, get length() { return m.size; },
    setItem: (k, v) => { if (ls.bad.includes(k)) throw new Error('QuotaExceededError'); m.set(k, String(v)); } };
  return ls;
}
const KEYS = ['himq_v8_q', 'himq_v8_log', 'himq_v8_exams'];
const SUBSETS = Array.from({ length: 8 }, (_, m) => KEYS.filter((_, i) => m & (1 << i)));
const START = Date.UTC(2026, 11, 22);
const result = (at) => Object.assign(C.scoreExam(BANK, ['a', 'b', 'c'], { a: 0, b: 1 }), { at, startedAt: START, title: 't' });
const tab = (ls) => new C.State(new C.Store(ls), BANK);
function once(ls, label) {
  const g = (k) => JSON.parse(ls.getItem(k));
  assert.deepEqual({ q: Object.fromEntries(Object.entries(g('himq_v8_q')).map(([k, r]) => [k, r.n])), log: g('himq_v8_log').length, exams: g('himq_v8_exams').length },
    { q: { a: 1, b: 1 }, log: 2, exams: 1 }, label);
}
function setup() { const ls = memory(); C.migrate(new C.Store(ls), BANK); return ls; }

test('一部が書けないまま採点 → 開き直して採点（同じ時刻・別の時刻のどちらでも 1 回）', () => {
  for (const bad of SUBSETS) for (const later of [0, 60000]) {
    const ls = setup(), first = tab(ls);
    ls.bad = bad; first.recordExam(result(START + 1000)); ls.bad = [];
    tab(ls).recordExam(result(START + 1000 + later));
    once(ls, `${bad.join()} ${later}`);
  }
});

test('2つのタブが別々に採点し、あとからやり直しても 1 回', () => {
  for (const badA of SUBSETS) for (const badB of SUBSETS) for (const later of [0, 60000]) for (const order of ['ab', 'ba']) {
    const ls = setup(), a = tab(ls), b = tab(ls);
    ls.bad = badA; a.recordExam(result(START + 1000));
    ls.bad = badB; b.recordExam(result(START + 1000 + later));
    ls.bad = [];
    for (const t of order) assert.equal((t === 'a' ? a : b).flush(), true);
    // どちらのタブにも書けなかったキーは、どちらかの flush で書かれる
    once(ls, `A:${badA.join()} B:${badB.join()} ${later} ${order}`);
  }
});
