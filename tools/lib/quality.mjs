// 問題の品質の機械点検（tools/audit.mjs と tests/quality.test.mjs が使う）。
// 「誤り」は直すまで通さないもの。「確認」は人が読んで判断するもので、誤りの指摘ではない。
import { normQuote } from './normalize.mjs';

// 重複の判定は、空白と全角・半角の差だけを除く（小数点や記号は残す。「1.5」と「15」を同じにしない）
const same = (s) => String(s).normalize('NFKC').replace(/\s+/g, '');
export const grams = (s) => { const t = normQuote(s).replace(/[、。,.「」（）()・：:？?]/g, ''); const g = new Set(); for (let i = 0; i + 3 <= t.length; i++) g.add(t.slice(i, i + 3)); return g; };

// この画面は 1 つだけ選ぶ。2 つ以上を選ばせる問い方は出せない
const MULTI = /すべて選|全て選|[2-5２-５二三四五]つ(を)?選|2つ以上/;
// 名前が変わった制度・用語。解説で旧称として触れるのは可なので「確認」
const OLD_TERMS = ['社会保険庁', '痴呆', '看護婦', '保健婦', '精神分裂病', '成人病', '老人保健法', '社会保険診療報酬支払基金'];
// いつの話かで答えが変わりうる言い方
const RELATIVE = /現在|最新|今年度|本年度|現行/;

export function daysUntil(date, today) { return Math.round((Date.parse(date) - Date.parse(today)) / 86400000); }

// 期限を過ぎた見直し。画面はその問題を出題から外すので、誤りではなく「確認」（公開は止めない）
export function overdueOf(questions, due, today) {
  const ids = new Set(questions.filter((q) => q.status === 'verified').map((q) => q.id));
  return due.filter((d) => ids.has(d.id) && today >= d.date).map((d) => ({ id: d.id, check: 'review-overdue', detail: `${d.date} の見直し期限を過ぎた: ${d.basis}。出題から外れている。直して bank/review-due.json から外す` }));
}

export function errorsOf(questions) {
  const out = [], pub = questions.filter((q) => q.status === 'verified');
  const E = (id, check, detail) => out.push({ id, check, detail });
  const seen = new Map();
  for (const q of pub) {
    const blank = (s) => typeof s !== 'string' || !s.trim();
    if (q.choices.length < 4 || q.choices.length > 5) E(q.id, 'choice-count', String(q.choices.length));
    if (blank(q.question) || q.choices.some(blank) || blank(q.explanation.correct) || blank(q.explanation.point) || q.explanation.choiceNotes.some((t, i) => i !== q.answer && blank(t))) E(q.id, 'empty-text', '空の問題文・選択肢・解説がある');
    if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.choices.length)) E(q.id, 'answer-range', String(q.answer));
    if (new Set(q.choices.map(same)).size !== q.choices.length) E(q.id, 'choice-duplicate', '同じ選択肢がある');
    if (!q.sources || !q.sources.length || q.sources.some((s) => !/^https?:\/\/[^\s]+$/.test(s.url || '') || !s.title || !s.locator)) E(q.id, 'source-form', '出典の題・箇所・URL がそろっていない');
    if (MULTI.test(q.question)) E(q.id, 'multi-answer', q.question.slice(0, 60));
    if (q.explanation.choiceNotes.length !== q.choices.length) E(q.id, 'notes-count', '選択肢ごとの解説の数が違う');
    const k = same(q.question) + '|' + q.choices.map(same).sort().join('|') + '|' + (q.caseId || '');
    if (seen.has(k)) E(q.id, 'question-duplicate', seen.get(k) + ' と同じ'); else seen.set(k, q.id);
  }
  return out;
}

export function warningsOf(questions, { gone = [] } = {}) {
  const out = [], pub = questions.filter((q) => q.status === 'verified');
  const W = (id, check, detail) => out.push({ id, check, detail });
  for (const q of pub) {
    const len = q.choices.map((c) => c.length), a = len[q.answer];
    if (a === undefined) continue; // 正答の範囲外は errorsOf が出す
    const others = len.filter((_, i) => i !== q.answer).sort((x, y) => x - y);
    if (a > Math.max(12, others[Math.floor(others.length / 2)] * 1.8)) W(q.id, 'answer-much-longer', `正答 ${a} 字、ほかの中央値 ${others[Math.floor(others.length / 2)]} 字`);
    const note = q.explanation.choiceNotes;
    note.forEach((t, i) => {
      if (i === q.answer || !t) return;
      // 「正しい式の…」のような言い方は拾わない
      if (q.polarity === 'positive' && /^(正しい[。、]|そのとおり)/.test(t)) W(q.id, 'note-contradiction', `誤答の選択肢 ${i + 1} の解説が「正しい」で始まる`);
      if (q.polarity === 'negative' && /^(誤り[。、]|誤っている)/.test(t)) W(q.id, 'note-contradiction', `正しいはずの選択肢 ${i + 1} の解説が「誤り」で始まる`);
    });
    const text = [q.question, ...q.choices, q.explanation.correct, q.explanation.point, ...note.filter(Boolean)].join('\n');
    for (const t of OLD_TERMS) if (text.includes(t)) W(q.id, 'old-term', t);
    if (RELATIVE.test(q.question)) W(q.id, 'relative-time', `問題文に「${q.question.match(RELATIVE)[0]}」。基準時点: ${q.asOf}`);
    const years = [...String(q.asOf).matchAll(/(20\d\d)年/g)].map((m) => +m[1]);
    if (years.length && Math.max(...years) <= 2020 && !/ICD/.test(q.asOf)) W(q.id, 'old-basis', `基準時点が ${Math.max(...years)} 年: ${q.asOf}`);
    for (const s of q.sources || []) if (gone.includes(s.url)) { W(q.id, 'source-gone', s.title); break; }
  }
  const sig = pub.map((q) => ({ q, g: grams(q.question + '／' + q.choices[q.answer]) }));
  for (let i = 0; i < sig.length; i++) for (let j = i + 1; j < sig.length; j++) {
    const a = sig[i].g, b = sig[j].g;
    if (!a.size || !b.size || Math.min(a.size, b.size) / Math.max(a.size, b.size) < 0.6) continue;
    let n = 0; for (const x of a) if (b.has(x)) n++;
    const jac = n / (a.size + b.size - n);
    if (jac >= 0.6 && !(sig[i].q.caseId && sig[j].q.caseId && sig[i].q.caseId !== sig[j].q.caseId)) W(sig[i].q.id, 'similar', `${sig[j].q.id}（${Math.round(jac * 100) / 100}）`);
  }
  return out;
}

// 全体の偏り。正答の位置と、「正答だけがいちばん長い」割合（偶然なら選択肢の数の逆数）、
// 括弧の言いかえが 1 つの選択肢だけに付いているとき、それが正答である割合（内容を知らなくても当てられる手がかりになる）
export function biasOf(questions) {
  const pub = questions.filter((q) => q.status === 'verified');
  const position = {}, longest = {}, gloss = {};
  for (const q of pub) {
    const p = position[q.choices.length] || (position[q.choices.length] = Array(q.choices.length).fill(0));
    p[q.answer]++;
    const group = q.legacy ? '旧版から移した問題' : '2026-12 以降に作った問題';
    const g = longest[group] || (longest[group] = { n: 0, longest: 0, expected: 0 });
    g.n++; g.expected += 1 / q.choices.length;
    if (q.choices.every((c, i) => i === q.answer || c.length < q.choices[q.answer]?.length)) g.longest++;
    const paren = q.choices.map((c) => /（/.test(c)), s = gloss[group] || (gloss[group] = { n: 0, answer: 0, expected: 0 });
    if (paren.filter(Boolean).length === 1) { s.n++; s.expected += 1 / q.choices.length; if (paren[q.answer]) s.answer++; }
  }
  for (const g of [...Object.values(longest), ...Object.values(gloss)]) g.expected = Math.round(g.expected);
  return { position, longest, gloss };
}
