// docs/sources.md（tools/sources-doc.mjs の生成物）と注記（docs/sources-notes.md）の整合テスト。 node --test tests/*.test.mjs
// 一次資料キャッシュ（登録簿）はリポジトリの外にあるため、docs/sources.md の表から登録簿を組み直して作り直し、同じになるかを見る。
// 手で docs/sources.md を直すと（注記・引用数・並び）ここで落ちる。注記は docs/sources-notes.md に書く。
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { loadNotes, applyFixes, render } from '../tools/sources-doc.mjs';
import { loadBank } from '../tools/build.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOC = fs.readFileSync(path.join(ROOT, 'docs/sources.md'), 'utf8');
const ROW = /^\| `([^`]+)` \| \[(.*)\]\((\S+)\) \| (.*?) \| (.*?) \| \d+ \|$/;
const rows = new Map();
for (const line of DOC.split('\n')) {
  const m = ROW.exec(line);
  if (m) rows.set(m[1], { id: m[1], title: m[2], url: m[3], publisher: m[4], asOf: m[5] });
}

test('docs/sources.md は、表の登録簿・注記・bank から作り直すと同じになる', () => {
  const notes = loadNotes();
  const out = render(applyFixes(new Map(rows), notes.fixes), loadBank().questions, notes);
  assert.equal(out + '\n', DOC);
});

test('注記の冒頭の段落と登録簿の訂正が docs/sources.md に入っている', () => {
  const notes = loadNotes();
  assert.ok(notes.preface.length > 0, '冒頭の注記が空');
  assert.ok(DOC.includes('\n\n' + notes.preface + '\n\n'), '冒頭の注記が docs/sources.md に無い');
  for (const f of notes.fixes) {
    const r = rows.get(f.id);
    assert.ok(r, `訂正した資料が表に無い: ${f.id}`);
    for (const k of ['title', 'url', 'publisher', 'asOf']) if (f[k] !== undefined) assert.equal(r[k], f[k], `${f.id} の ${k}`);
  }
});

test('注記の読み取り: 説明は出さず、訂正は上書きと追加をする', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'himq-notes-'));
  const p = path.join(dir, 'notes.md');
  fs.writeFileSync(p, '# 説明\n\n出さない\n\n## 冒頭の注記\n\n注記A\n\n注記B\n\n## 登録簿の訂正\n\n```json\n[{"id":"a:x","url":"https://new/","why":"w"},{"id":"b:y","title":"T","url":"https://b/","publisher":"P","asOf":"2026"}]\n```\n');
  const n = loadNotes(p);
  assert.equal(n.preface, '注記A\n\n注記B');
  const reg = applyFixes(new Map([['a:x', { id: 'a:x', title: 't', url: 'https://old/', publisher: 'p', asOf: 'o' }]]), n.fixes);
  assert.deepEqual(reg.get('a:x'), { id: 'a:x', title: 't', url: 'https://new/', publisher: 'p', asOf: 'o' });
  assert.deepEqual(reg.get('b:y'), { id: 'b:y', title: 'T', url: 'https://b/', publisher: 'P', asOf: '2026' });
  assert.throws(() => applyFixes(new Map(), [{ id: 'c:z', url: 'https://c/' }]));
  fs.rmSync(dir, { recursive: true, force: true });
});
