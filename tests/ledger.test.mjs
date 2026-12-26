// 検証台帳（bank/verification-ledger.json）と問題の対応のテスト。 node --test tests/*.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBank } from '../tools/build.mjs';
import { loadLedger, validateLedger, recordAnswers, serializeLedger, STATUSES, CHECKERS, FINDINGS, URL_RESULTS, LEDGER_REL } from '../tools/lib/ledger.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { questions } = loadBank(ROOT);
const ledger = loadLedger(ROOT);
const verified = questions.filter((q) => q.status === 'verified');

test('台帳の id は、公開している問題の id と一対一で対応する', () => {
  assert.deepEqual(validateLedger(ledger, questions), []);
  assert.deepEqual(Object.keys(ledger.entries).sort(), verified.map((q) => q.id).sort());
});

test('台帳の説明は、検査の定義と同じで、AI の解き直しの意味を明記している', () => {
  assert.deepEqual(ledger.statuses, STATUSES);
  assert.deepEqual(ledger.checkers, CHECKERS);
  assert.deepEqual(ledger.findings, FINDINGS);
  assert.deepEqual(ledger.urlResults, URL_RESULTS);
  assert.match(ledger.statuses['ai-resolve-match'], /明らかな誤りが検出されなかった/);
  assert.match(ledger.statuses['ai-resolve-match'], /正しさの根拠ではない/);
  assert.ok(ledger.about.some((l) => /正しさの根拠にならない/.test(l)));
});

test('台帳の検査は、対応の崩れと形の誤りを落とす', () => {
  const copy = () => JSON.parse(JSON.stringify(ledger));
  const id = verified[0].id;
  let l = copy(); delete l.entries[id];
  assert.ok(validateLedger(l, questions).some((e) => e.includes(id) && e.includes('台帳にない')));
  l = copy(); l.entries['no-such-id'] = { status: 'unverified' };
  assert.ok(validateLedger(l, questions).some((e) => e.includes('問題がない')));
  const hidden = questions.find((q) => q.status !== 'verified');
  if (hidden) { l = copy(); l.entries[hidden.id] = { status: 'unverified' }; assert.ok(validateLedger(l, questions).some((e) => e.includes('公開していない'))); }
  l = copy(); l.entries[id] = { status: 'checked' };
  assert.ok(validateLedger(l, questions).some((e) => e.includes('不明な検証の状況')));
  l = copy(); l.entries[id] = { status: 'ai-resolve-match' };
  assert.ok(validateLedger(l, questions).some((e) => e.includes('確認日')));
  l = copy(); l.entries[id] = { status: 'ai-resolve-match', checkedAt: '2026-12-14', checker: 'human-expert' };
  assert.ok(validateLedger(l, questions).some((e) => e.includes('確認者は ai')));
  l = copy(); l.entries[id] = { status: 'human-reviewed', checkedAt: '2026-12-14', checker: 'ai' };
  assert.ok(validateLedger(l, questions).some((e) => e.includes('human-*')));
  l = copy(); l.entries[id] = { status: 'ai-resolve-mismatch', checkedAt: '2026-12-14', checker: 'ai' };
  assert.ok(validateLedger(l, questions).some((e) => e.includes('切り分け')));
  l = copy(); l.entries[id] = { status: 'source-checked', checkedAt: '2026-12-14', checker: 'ai' };
  assert.ok(validateLedger(l, questions).some((e) => e.includes('evidence')));
  l = copy(); l.sourceUrls['https://example.invalid/x'] = { result: 'ok', checkedAt: '2026-12-14' };
  assert.ok(validateLedger(l, questions).some((e) => e.includes('出典にない URL')));
});

test('解き直しの答えを記録しても、基準時点の見直しの注（asOfReview）は消えない', () => {
  const l = JSON.parse(JSON.stringify(ledger)), at = { date: '2026-12-24', run: 'test' };
  const [p, q] = verified.filter((v) => ['unverified', 'ai-resolve-match'].includes(l.entries[v.id].status) && l.entries[v.id].asOfReview);
  const keep = [p, q].map((v) => l.entries[v.id].asOfReview);
  assert.deepEqual(recordAnswers(l, questions, [{ id: p.id, a: p.answer }, { id: q.id, a: (q.answer + 1) % q.choices.length }], at), { match: 1, mismatch: 1, skipped: 0 });
  assert.equal(l.entries[p.id].status, 'ai-resolve-match');
  assert.equal(l.entries[q.id].status, 'ai-resolve-mismatch');
  assert.deepEqual([p, q].map((v) => l.entries[v.id].asOfReview), keep);
  assert.deepEqual(validateLedger(l, questions), []);
});

test('台帳は公開バンクに入っていない（利用者の画面に出さない）', () => {
  const js = fs.readFileSync(path.join(ROOT, 'data', 'bank.js'), 'utf8');
  for (const k of ['ai-resolve-match', 'ai-resolve-mismatch', 'source-checked', 'human-reviewed', 'verification-ledger']) assert.ok(!js.includes(k), k);
  for (const f of ['index.html', 'js/app.js', 'js/core.js']) assert.ok(!fs.readFileSync(path.join(ROOT, f), 'utf8').includes('verification-ledger'), f);
});

test('台帳のファイルは、決まった書式（1 問 1 行、id の昇順）で保存されている', () => {
  assert.equal(fs.readFileSync(path.join(ROOT, LEDGER_REL), 'utf8'), serializeLedger(ledger));
});
