// 法令の改正を問題に結び付ける部品（tools/lib/law.mjs）のテスト。通信はしない
import test from 'node:test';
import assert from 'node:assert/strict';
import { articleNums, articlesOf, changeOf, citedArticles } from '../tools/lib/law.mjs';

const art = (num, ...paras) => ({ tag: 'Article', attr: { Num: num }, children: paras.map((t) => ({ tag: 'Paragraph', attr: {}, children: [t] })) });
const law = (...body) => ({ tag: 'Law', attr: {}, children: [{ tag: 'MainProvision', attr: {}, children: body }, { tag: 'SupplProvision', attr: {}, children: [art('1', '附則の第一条')] }] });

test('条の番号を、算用数字・漢数字・枝番のどれでも読む', () => {
  assert.deepEqual(articleNums('医療法第30条の4第2項第14号と、第九条の二十の二第1項、第百十五条の四十五、第６３条'), ['30_4', '9_20_2', '115_45', '63']);
  assert.deepEqual(articleNums('条文のない文'), []);
});

test('本則の条だけを読み、附則の同じ番号と混ぜない', () => {
  const m = articlesOf(law(art('1', ' 目的 '), art('9_2', '一', '二')));
  assert.deepEqual([...m], [['1', '目的'], ['9_2', '一二']]);
});

test('引用した文が残っていても、同じ条に号が足されたら変更として拾う', () => {
  const now = articlesOf(law(art('63', '一食事療養二生活療養三評価療養四患者申出療養五選定療養'))), next = articlesOf(law(art('63', '一食事療養二生活療養三評価療養四患者申出療養五選定療養六一部保険外療養')));
  assert.ok(next.get('63').includes('三評価療養四患者申出療養五選定療養'), '引用した文は残っている');
  const c = changeOf(now.get('63'), next.get('63'));
  assert.equal(c.from, ''); assert.equal(c.to, '六一部保険外療養'); assert.ok(c.at.endsWith('五選定療養'));
  assert.equal(changeOf('同じ', '同じ'), null);
  assert.equal(changeOf('保存は三年間', undefined).to, '', '条がなくなったときも変更として出す');
});

test('問題が引く条を、根拠資料の箇所と、問題文・選択肢・解説の両方から集める', () => {
  const q = { id: 'x1', question: '薬剤師法の定める期間はどれか。', choices: ['ア', 'イ'], explanation: { correct: '第28条第3項による。', choiceNotes: [null, '第27条は処方箋。'], point: '' }, sources: [{ title: '薬剤師法', url: 'https://laws.e-gov.go.jp/law/335AC0000000146', locator: '第26条' }, { title: '厚生労働省の資料', url: 'https://www.mhlw.go.jp/x', locator: '第5条' }] };
  const m = citedArticles([q]);
  assert.deepEqual([...m.keys()], ['335AC0000000146']);
  assert.deepEqual([...m.get('335AC0000000146').keys()].sort(), ['26', '27', '28']);
});
