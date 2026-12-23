// 法令の条文の読み取り（tools/law-watch.mjs と tests/law-watch.test.mjs が使う）。通信はしない。
const KAN = { 〇: 0, 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
export function toNumber(s) {
  const t = String(s).normalize('NFKC');
  if (/^\d+$/.test(t)) return Number(t);
  let r = 0, n = 0;
  for (const c of t) { if (c === '百') { r += (n || 1) * 100; n = 0; } else if (c === '十') { r += (n || 1) * 10; n = 0; } else n = KAN[c] ?? n; }
  return r + n;
}
// 「第30条の4第2項」「第九条の二十の二」→ e-Gov の条番号（30_4、9_20_2）
export function articleNums(text) {
  const D = '[0-9０-９〇一二三四五六七八九十百]+', out = new Set();
  for (const m of String(text).matchAll(new RegExp(`第(${D})条((?:の${D})*)`, 'g'))) out.add([m[1], ...m[2].split('の').filter(Boolean)].map(toNumber).join('_'));
  return [...out];
}
const flat = (n) => (n == null ? '' : typeof n === 'string' ? n : Array.isArray(n) ? n.map(flat).join('') : flat(n.children));
// 法令 API の本文（JSON）から、本則の条ごとの文（空白なし）。附則は番号が重なるので除く
export function articlesOf(node, out = new Map()) {
  if (node == null || typeof node === 'string') return out;
  if (Array.isArray(node)) { for (const x of node) articlesOf(x, out); return out; }
  if (node.tag === 'SupplProvision') return out;
  if (node.tag === 'Article') { out.set(node.attr.Num, flat(node).replace(/\s+/g, '')); return out; }
  return articlesOf(node.children, out);
}
// 変わった所の前後（人が読むための抜き書き）
export function changeOf(a = '', b = '', width = 40) {
  if (a === b) return null;
  let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
  let j = 0; while (j < a.length - i && j < b.length - i && a[a.length - 1 - j] === b[b.length - 1 - j]) j++;
  const cut = (s) => { const t = s.slice(i, s.length - j); return t.length > width * 3 ? `${t.slice(0, width * 2)}…${t.slice(-width)}` : t; };
  return { at: a.slice(Math.max(0, i - width), i), from: cut(a), to: cut(b) };
}
// 問題が引いている条: 法令ID → 条番号 → 問題ID。根拠資料の箇所と、問題文・選択肢・解説に出てくる条
export function citedArticles(questions) {
  const cited = new Map();
  for (const q of questions) {
    const laws = new Map();
    for (const s of q.sources || []) { const m = /laws\.e-gov\.go\.jp\/law\/([0-9A-Za-z]+)/.exec(s.url || ''); if (m) laws.set(m[1], (laws.get(m[1]) || []).concat(articleNums(s.locator))); }
    const e = q.explanation || {}, inText = articleNums([q.question, ...q.choices, e.correct, ...(e.choiceNotes || []), e.point].filter(Boolean).join('\n'));
    for (const [id, nums] of laws) for (const n of new Set([...nums, ...inText])) {
      if (!cited.has(id)) cited.set(id, new Map());
      const m = cited.get(id); m.set(n, (m.get(n) || new Set()).add(q.id));
    }
  }
  return cited;
}
