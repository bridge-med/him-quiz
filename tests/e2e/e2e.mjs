#!/usr/bin/env node
// ブラウザテスト（Playwright）。CI（.github/workflows/check.yml）が3つのブラウザで実行する。手元では:
//   node tests/e2e/e2e.mjs [SITE_DIR]      SITE_DIR 既定はリポジトリ直下（静的ホスティングと同じ構成で配信）
// iPhone 13 の画面・UA・タッチの再現と PC（1280×800）で確認する。BROWSER=chromium|firefox|webkit。実機ではない。
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const playwright = require('playwright');
const { devices } = playwright;
const ENGINE = process.env.BROWSER || 'chromium';

const ROOT = path.resolve(process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..'));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
await new Promise((r) => server.listen(0, r));
const URL0 = `http://localhost:${server.address().port}/index.html`;

const results = [];
let current = '';
let PAGE = null;
async function check(name, fn) {
  try { await fn(); results.push({ ok: true, name: `${current} ${name}` }); }
  catch (e) {
    let snap = '';
    try { snap = await PAGE.evaluate(() => (document.getElementById('modal-root') ? '[modal] ' : '') + document.body.innerText.replace(/\s+/g, ' ').slice(0, 160)); } catch (_) { /* noop */ }
    results.push({ ok: false, name: `${current} ${name}`, err: e.message.split('\n')[0] + ' ｜画面: ' + snap });
    try { await PAGE.evaluate(() => { const m = document.getElementById('modal-root'); if (m) m.remove(); window.HQ.home(); }); } catch (_) { /* 次のテストのためにホームへ戻す */ }
  }
}
function assert(c, m) { if (!c) throw new Error(m || 'assertion failed'); }

async function noOverflow(page, label) {
  const r = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, vw: window.innerWidth }));
  assert(r.sw <= r.vw + 1, `${label}: 横スクロール ${r.sw} > ${r.vw}`);
}

async function run(browserType, deviceName, ctxOpts) {
  current = `[${deviceName}]`;
  const browser = await browserType.launch();
  const ctx = await browser.newContext({ ...ctxOpts, acceptDownloads: true });
  const page = await ctx.newPage();
  PAGE = page;
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  const accept = (d) => d.accept();
  page.on('dialog', accept);

  // いま出題する問題（設定で止めたものと、法令の改正の日を過ぎたものを除く）。公開バンクには、記録から開くために出題しない問題も入っている
  await page.addInitScript(() => { window.asked = () => window.HQCore.activeBank(window.HIMQ_BANK).questions; });
  // 旧版（v2）の学習データを入れた状態で初回表示 → 移行
  await page.addInitScript(() => {
    if (sessionStorage.getItem('seeded')) return;
    sessionStorage.setItem('seeded', '1');
    localStorage.clear();
    localStorage.setItem('himq_wrong', JSON.stringify([{ chId: 9, qIdx: 0 }, { chId: 6, qIdx: 1 }, { chId: 1, qIdx: 2 }]));
    localStorage.setItem('himq_bookmarks', JSON.stringify([{ chId: 2, qIdx: 0 }]));
    localStorage.setItem('himq_score_6', JSON.stringify({ correct: 5, total: 8 }));
  });
  await page.goto(URL0);
  await page.waitForSelector('.tiles');

  await check('全問題データの読み込み（verified のみ）', async () => {
    const r = await page.evaluate(() => ({ n: window.asked().length, allVerified: window.asked().every((q) => q.verifiedAt && q.question && q.choices.length >= 4 && q.sources.length), offEmpty: window.HIMQ_BANK.questions.filter((q) => q.off).every((q) => !q.choices.length && !q.sources.length && !Object.keys(q.explanation).length) }));
    assert(r.n > 0, 'no questions'); assert(r.allVerified, '検証日か出典のない問題がある'); assert(r.offEmpty, '公開を終えた問題の中身が残っている');
  });
  await check('旧版データの移行とバックアップ', async () => {
    const r = await page.evaluate(() => ({ meta: JSON.parse(localStorage.getItem('himq_v8_meta')), backup: !!localStorage.getItem('himq_backup_v7'), legacy: JSON.parse(localStorage.getItem('himq_v8_legacy')) }));
    assert(r.meta && r.meta.schema === 8 && r.meta.migratedFrom === 'v2', 'meta');
    assert(r.backup, 'backup');
    assert(r.meta.report.wrong.total === 3 && r.meta.report.bookmarks.total === 1, 'report');
    assert(r.legacy.chapters['6'].total === 8, 'legacy chapter score');
  });
  await check('ホームの表示と横スクロールなし', async () => { await noOverflow(page, 'home'); });

  // スキマ時間 5問（自信度つき）
  await check('スキマ時間5問・自信度・結果', async () => {
    await page.click('.seg-btn >> text=5問');
    await page.waitForSelector('.q-card');
    await noOverflow(page, 'quiz');
    for (let i = 0; i < 5; i++) {
      await page.click('.choice-btn >> nth=0');
      await page.waitForSelector('.explanation');
      if (i === 0) { await page.click('.conf-btn >> text=勘'); await page.waitForSelector('.conf-btn.on'); }
      await page.click('#nextBtn');
    }
    await page.waitForSelector('.result-score');
    assert(await page.evaluate(() => document.activeElement.classList.contains('result-card')), '結果へ移ったあと、キーボードの位置が先頭に戻っていない');
    const log = await page.evaluate(() => JSON.parse(localStorage.getItem('himq_v8_log')));
    assert(log.length === 5, `log ${log.length}`);
    assert(log[0][3] === 'g', '自信度が記録されていない');
    await page.click('button:has-text("ホームに戻る")');
  });
  await check('選択肢のタップ領域（44px前後）', async () => {
    await page.click('.ch-card:not(.empty) >> nth=0'); await page.waitForSelector('.sub-list');
    await page.click('text=この科目を演習'); await page.click('.modal-opt >> nth=0');
    await page.waitForSelector('.choice-btn');
    const h = await page.$$eval('.choice-btn', (els) => Math.min(...els.map((e) => e.getBoundingClientRect().height)));
    assert(h >= 40, `choice height ${h}`);
    await page.click('.back-btn');
  });
  await check('科目別演習（章別演習）と科目別の集計更新', async () => {
    const card = () => page.textContent('.ch-card:not(.empty) >> nth=1');
    const shown = async () => Number((/解いた (\d+)\//.exec(await card()) || [])[1] || 0); // 1問も解いていない科目は「全○問」とだけ出る
    const sid = await page.evaluate(() => window.HIMQ_BANK.subjects.filter((x) => x.course === '専門')[1].id);
    const times = (id) => page.evaluate((x) => ((JSON.parse(localStorage.getItem('himq_v8_q')) || {})[x] || {}).n || 0, id); // 保存した記録の側で数える
    const seen0 = await shown();
    await page.click('.ch-card:not(.empty) >> nth=1'); await page.waitForSelector('.sub-list');
    await page.click('text=この科目を演習'); await page.click('.modal-opt >> nth=0');
    await page.waitForSelector('.q-card');
    const first = await page.evaluate(() => window.HQ._state().ids[0]), n0 = await times(first);
    await page.click('.choice-btn >> nth=1'); await page.waitForSelector('.explanation');
    await page.click('.back-btn');
    // 「解いた」は解いた回数ではなく問題の数。出題は無作為で、スキマ時間で間違えた問題がもう一度先頭に出ることがある（約100回に1回）。そのときは増えない
    assert(await times(first) === n0 + 1, `解答が記録に入っていない: ${first} ${n0} → ${await times(first)}`);
    assert(await shown() === seen0 + (n0 ? 0 : 1) && !/正答率/.test(await card()), `${await card()}（前は ${seen0}問、${first} を解いたのは ${n0 + 1}回目）`);
    // どちらの場合も運に任せずに確かめる: まだ解いていない問題なら 1 増え、解いたことのある問題なら増えない
    const fresh = await page.evaluate((x) => window.asked().find((q) => q.subject === x && !window.HQ._S.rec(q.id)).id, sid);
    for (const [id, add] of [[fresh, 1], [first, 0]]) {
      const s = await shown(), n = await times(id);
      await page.evaluate((x) => window.HQ.practiceIds(x), id);
      await page.click('.choice-btn >> nth=1'); await page.waitForSelector('.explanation'); await page.click('.back-btn');
      assert(await times(id) === n + 1 && await shown() === s + add, `${id}: ${n} → ${await times(id)}回、${s} → ${await shown()}問`);
    }
    // 正答率は、10問に満たないうちは札に出さず、出す条件を見出しの下で 1 回だけ言う
    assert(!/正答率/.test(await card()) && await page.locator('.grid-note').count() === 1 && /10問以上/.test(await page.textContent('.grid-note')), '正答率を出す条件の説明');
    const before = await page.evaluate(() => localStorage.getItem('himq_v8_q'));
    const total = await page.evaluate(([x, add]) => {
      const S = window.HQ._S, qs = window.asked().filter((q) => q.subject === x);
      qs.filter((q) => !S.rec(q.id)).slice(0, add).forEach((q) => S.answer(q.id, true)); window.HQ.home();
      return qs.reduce((a, q) => a + ((S.rec(q.id) || {}).n || 0), 0);
    }, [sid, 10 - await shown()]);
    assert(new RegExp(`解いた10/\\d+問正答率\\d+%（${total}回）`).test((await card()).replace(/\s+/g, '')), `${await card()}（解答 ${total}回）`);
    await page.evaluate((q) => { localStorage.setItem('himq_v8_q', q); }, before); await page.reload(); await page.waitForSelector('.today');
  });
  await check('全科目ランダム', async () => {
    await page.click('button:has-text("全科目ランダム")'); await page.click('.modal-opt >> nth=0');
    await page.waitForSelector('.q-card'); await page.click('.choice-btn >> nth=2'); await page.waitForSelector('.explanation');
    await page.click('.back-btn');
  });
  await check('5択と4択の表示', async () => {
    const counts = await page.evaluate(() => { const c = {}; window.asked().forEach((q) => { c[q.choices.length] = (c[q.choices.length] || 0) + 1; }); return c; });
    for (const n of [4, 5]) {
      if (!counts[n]) continue;
      const id = await page.evaluate((n) => window.asked().find((q) => q.choices.length === n).id, n);
      await page.evaluate((id) => window.HQ.practiceIds(id), id);
      await page.waitForSelector('.q-card');
      const k = await page.$$eval('.choice-btn', (els) => els.length);
      assert(k === n, `${n}択の表示 ${k}`);
      await page.click('.choice-btn >> nth=0'); await page.waitForSelector('.explanation');
      const notes = await page.$$eval('.expl-wrong-item', (els) => els.length);
      assert(notes === n - 1, `選択肢別解説 ${notes}`);
      await page.click('.back-btn');
    }
  });
  await check('退院時要約（症例）問題の表示', async () => {
    const id = await page.evaluate(() => (window.asked().find((q) => q.caseId) || {}).id);
    if (!id) return; // 症例問題がまだ無い場合は対象外
    await page.evaluate((id) => window.HQ.practiceIds(id), id);
    await page.waitForSelector('.case-panel[open] .case-text');
    await noOverflow(page, 'case');
    await page.click('.back-btn');
  });
  await check('誤答の復習（移行した誤答を含む）', async () => {
    // 今日すでに正答した誤答（復習の日の前）があると、今日の分かすべてかを選ぶ画面が出る
    await page.click('button:has-text("誤答の復習")');
    await page.waitForSelector('.q-card, #wrong-all');
    if (await page.$('#wrong-all')) { await page.click((await page.$('#wrong-due')) ? '#wrong-due' : '#wrong-all'); await page.waitForSelector('.q-card'); }
    await page.click('.back-btn');
  });
  await check('ブックマーク（移行分を含む）', async () => {
    // 旧版から移したブックマークは、公開を終えた問題なので出ないが、記録には残る。いまの問題を足して開く
    const [moved, now] = await page.evaluate(() => { const old = JSON.parse(localStorage.getItem('himq_v8_bm')), id = window.asked().find((q) => !old.includes(q.id)).id; window.HQ._S.toggleBookmark(id); return [old[0], id]; });
    await page.click('button:has-text("ブックマーク")'); await page.waitForSelector('.q-card');
    assert((await page.evaluate(() => window.HQ._state().ids)).join() === now, 'ブックマークの出題');
    await page.click('.bookmark-btn');
    const bm = await page.evaluate(() => JSON.parse(localStorage.getItem('himq_v8_bm')));
    assert(moved && bm.join() === moved, `旧版のブックマークの記録 ${bm}`);
    await page.click('.back-btn');
  });
  await check('今日の学習・試験日の設定', async () => {
    const fut = new Date(Date.now() + 10 * 86400000); const ds = `${fut.getFullYear()}-${String(fut.getMonth() + 1).padStart(2, '0')}-${String(fut.getDate()).padStart(2, '0')}`; // 実行日から10日後
    await page.fill('#examDate', ds);
    await page.dispatchEvent('#examDate', 'change');
    await page.waitForSelector('.plan-text strong');
    await page.click('button:has-text("今日の学習を始める")'); await page.waitForSelector('.q-card');
    await page.click('.back-btn');
  });
  await check('模擬試験: 正誤を出さない・見直し・一覧・途中終了・結果・見直し画面', async () => {
    await page.click('button.btn-accent:has-text("模擬試験")'); await page.click('text=全範囲 50問');
    await page.waitForSelector('#exam-timer');
    await page.click('.choice-btn >> nth=1');
    assert(!(await page.$('.explanation')), '試験中に解説が出ている');
    assert(!(await page.$('.correct-choice')), '試験中に正誤が出ている');
    await page.click('.flag-btn');
    await page.click('#nextBtn'); await page.click('.choice-btn >> nth=0');
    await page.click('.pal-open'); await page.waitForSelector('.palette');
    const st = await page.evaluate(() => ({ ans: document.querySelectorAll('.pal-btn.ans').length, flag: document.querySelectorAll('.pal-btn.flag').length }));
    assert(st.ans === 2 && st.flag === 1, JSON.stringify(st));
    await noOverflow(page, 'palette');
    await page.click('text=解答を終了して採点する');
    await page.waitForSelector('.pass');
    const ex = await page.evaluate(() => JSON.parse(localStorage.getItem('himq_v8_exams')));
    assert(ex.length === 1 && ex[0].unanswered >= 40, 'exam record');
    await page.click('.btnlike >> nth=0'); await page.waitForSelector('.explanation');
    await page.click('#nextBtn'); await page.waitForSelector('.explanation'); // 見直しは次の問題へ進める
    await page.click('.back-btn'); await page.waitForSelector('.pass'); // ← で結果一覧へ戻る
    await page.click('button:has-text("ホームに戻る")');
  });
  await check('模擬試験: 制限時間で自動採点', async () => {
    await page.click('button.btn-accent:has-text("模擬試験")'); await page.click('text=ICD-10集中');
    await page.waitForSelector('#exam-timer');
    await page.evaluate(() => { const s = window.HQ._state(); s.exam.startedAt = Date.now() - 999 * 60000; window.HQ._store.set('himq_v8_session', { ...JSON.parse(localStorage.getItem('himq_v8_session')), exam: s.exam }); });
    await page.waitForSelector('.pass', { timeout: 5000 });
    const ex = await page.evaluate(() => JSON.parse(localStorage.getItem('himq_v8_exams')));
    assert(ex[ex.length - 1].timeUp === true, 'timeUp');
    await page.click('button:has-text("ホームに戻る")');
  });
  await check('模擬試験: 中断して再開', async () => {
    await page.click('button.btn-accent:has-text("模擬試験")'); await page.click('text=退院時要約集中');
    const started = await page.$('#exam-timer');
    if (!started) return; // 症例問題がまだ無い
    await page.click('.choice-btn >> nth=0');
    await page.click('.back-btn');
    await page.waitForSelector('#sess-row');
    await page.click('#sess-row >> text=再開'); await page.waitForSelector('#exam-timer');
    await page.click('.pal-open'); await page.click('text=解答を終了して採点する'); await page.waitForSelector('.pass');
    await page.click('button:has-text("ホームに戻る")');
  });
  await check('240問の模擬試験: 開始 → 回答 → 中断 → 別の演習 → 再読み込み → 再開（時間は止まる）', async () => {
    await page.click('button.btn-accent:has-text("模擬試験")');
    const label = await page.textContent('#mock-start');
    assert(/240問 ・ 288分/.test(label) && /12科目から各20問/.test(label), `メニューの表示: ${label}`);
    await noOverflow(page, 'exam menu');
    await page.click('#mock-start');
    await page.waitForSelector('#exam-timer');
    const st = await page.evaluate(() => { const s = window.HQ._state(); const by = {}; s.ids.forEach((id) => { const q = window.HIMQ_BANK.questions.find((x) => x.id === id); by[q.subject] = (by[q.subject] || 0) + 1; }); return { n: s.ids.length, uniq: new Set(s.ids).size, by, pausable: s.exam.pausable, seed: s.exam.seed, timer: document.getElementById('exam-timer').textContent, counter: document.getElementById('navCenter').textContent }; });
    assert(st.n === 240 && st.uniq === 240, `出題数 ${st.n} / 重複なし ${st.uniq}`);
    assert(Object.keys(st.by).length === 12 && Object.values(st.by).every((n) => n === 20), `科目の配分 ${JSON.stringify(st.by)}`);
    assert(st.pausable === true && st.seed > 0, 'pausable/seed');
    assert(/^4:4[78]:\d\d$/.test(st.timer), `残り時間の表示 ${st.timer}`);
    assert(st.counter === '1 / 240', st.counter);
    // 同じ種で同じ出題を再現できる
    const same = await page.evaluate(() => { const s = window.HQ._state(); return JSON.stringify(window.HQCore.buildMock(window.HQCore.activeBank(window.HIMQ_BANK), null, { seed: s.exam.seed }).ids) === JSON.stringify(s.ids); });
    assert(same, '種から同じ出題を再現できない');
    // 3問に答える（1問目は正答、2問目は誤答、3問目は誤答）。試験中は正誤を出さない
    for (let i = 0; i < 3; i++) {
      const pick = await page.evaluate((i) => { const s = window.HQ._state(); const q = window.HIMQ_BANK.questions.find((x) => x.id === s.ids[s.idx]); return i === 0 ? q.answer : (q.answer + 1) % q.choices.length; }, i);
      await page.click(`.choice-btn >> nth=${pick}`);
      assert(!(await page.$('.explanation')) && !(await page.$('.correct-choice')), '試験中に正誤・解説が出ている');
      await page.click('#nextBtn');
    }
    await noOverflow(page, 'mock exam');
    await page.click('.pal-open'); await page.waitForSelector('.palette');
    assert((await page.$$eval('.pal-btn', (e) => e.length)) === 240, '一覧が240問でない');
    await noOverflow(page, 'mock palette');
    await page.click('text=試験に戻る');
    // 20分たったことにしてから中断する
    await page.evaluate(() => { window.HQ._state().exam.runningSince -= 20 * 60000; });
    await page.click('.back-btn');
    await page.waitForSelector('#mock-banner');
    const b1 = await page.textContent('#mock-banner');
    assert(/解答 3\/240問/.test(b1) && /残り 4:2[78]:\d\d/.test(b1), `中断中の表示: ${b1}`);
    const saved1 = await page.evaluate(() => JSON.parse(localStorage.getItem('himq_v8_mock')));
    assert(saved1.exam.runningSince === null && saved1.exam.elapsedMs >= 20 * 60000, '中断で時間が止まっていない');
    assert((await page.evaluate(() => JSON.parse(localStorage.getItem('himq_v8_exams')) || [])).every((e) => e.type !== 'mock240'), '採点の前に記録されている');
    // 別の演習を始めて終えても、中断中の模擬試験は消えない
    await page.click('.seg-btn >> text=5問'); await page.waitForSelector('.q-card');
    await page.click('.choice-btn >> nth=0'); await page.waitForSelector('.explanation');
    await page.click('.back-btn'); await page.waitForSelector('#mock-banner');
    await page.click('#sess-row >> text=破棄'); // 「前回の続き」（スキマ時間）の方を破棄
    await page.waitForSelector('#mock-banner');
    // 中断したまま2時間たったことにして、ページを読み直す
    await page.evaluate(() => { const m = JSON.parse(localStorage.getItem('himq_v8_mock')); m.at -= 2 * 3600000; localStorage.setItem('himq_v8_mock', JSON.stringify(m)); });
    await page.reload(); await page.waitForSelector('#mock-banner');
    assert(/残り 4:2[78]:\d\d/.test(await page.textContent('#mock-banner')), '読み直しで残り時間が変わった');
    await page.click('#mock-banner >> text=再開'); await page.waitForSelector('#exam-timer');
    const st2 = await page.evaluate(() => { const s = window.HQ._state(); return { idx: s.idx, ans: Object.keys(s.answers).length, n: s.ids.length, timer: document.getElementById('exam-timer').textContent }; });
    assert(st2.idx === 3 && st2.ans === 3 && st2.n === 240, `再開の位置 ${JSON.stringify(st2)}`);
    assert(/^4:2[78]:\d\d$/.test(st2.timer), `再開後の残り時間 ${st2.timer}`);
  });
  await check('240問の模擬試験: 採点 → 科目別の結果 → 間違えた問題の復習', async () => {
    await page.click('.pal-open'); await page.waitForSelector('.palette');
    assert((await page.$$eval('.pal-btn.ans', (e) => e.length)) === 3, '解答済みの数');
    const prev = await page.evaluate(() => JSON.parse(localStorage.getItem('himq_v8_q'))); // 前の試験で同じ問題を解いていることがあるので、採点の前と比べる
    await page.click('text=解答を終了して採点する');
    await page.waitForSelector('.pass');
    const score = await page.textContent('.result-score');
    assert(score.replace(/\s/g, '') === '1/240', `得点 ${score}`);
    assert((await page.$$eval('.st-row', (e) => e.length)) === 12, '科目別の結果が12行でない');
    assert(await page.$('#mock-seed'), '出題の番号がない');
    await noOverflow(page, 'mock result');
    const rec = await page.evaluate(() => { const ex = JSON.parse(localStorage.getItem('himq_v8_exams')); return { last: ex[ex.length - 1], mock: localStorage.getItem('himq_v8_mock'), q: JSON.parse(localStorage.getItem('himq_v8_q')) }; });
    assert(rec.last.type === 'mock240' && rec.last.total === 240 && rec.last.correct === 1 && rec.last.unanswered === 237, `記録 ${JSON.stringify({ t: rec.last.type, c: rec.last.correct, u: rec.last.unanswered })}`);
    assert(rec.last.dur >= 20 * 60 && rec.last.dur < 22 * 60, `所要 ${rec.last.dur}秒（中断中と閉じていた間を数えていないこと）`);
    assert(rec.mock === null, '採点の後に途中保存が残っている');
    const [id1, a1, ok1] = rec.last.items[0], [id2, a2, ok2] = rec.last.items[1];
    assert(ok1 === 1 && ok2 === 0 && a2 >= 0, '正誤の記録');
    assert(rec.q[id2].wf === 1 && !!rec.q[id1].wf === !!(prev[id1] || {}).wf, '誤答が誤答リストに入っていない');
    assert(rec.last.items.slice(3).every((it) => it[1] === -1) && rec.last.items.slice(3).every((it) => JSON.stringify(rec.q[it[0]]) === JSON.stringify(prev[it[0]])), '未解答は学習の記録に入れない');
    // 全問の見直し → 解説
    await page.click('.btnlike >> nth=1'); await page.waitForSelector('.explanation');
    await page.click('.back-btn'); await page.waitForSelector('.pass');
    // 間違えた問題を解き直す（未解答を含む 239 問）
    await page.click('button:has-text("間違えた問題を解き直す（239問）")'); await page.waitForSelector('.q-card');
    assert((await page.textContent('#navCenter')) === '1 / 239', '解き直しの問題数');
    const pick = await page.evaluate(() => { const s = window.HQ._state(); return window.HIMQ_BANK.questions.find((x) => x.id === s.ids[0]).answer; });
    await page.click(`.choice-btn >> nth=${pick}`); await page.waitForSelector('.explanation');
    await page.click('.back-btn'); await page.waitForSelector('.tiles');
    // 誤答の復習: 正答した問題は今日の分から外れ、予定は明日に回る
    const sched = await page.textContent('#due-row');
    assert(/明日は [1-9]\d*問/.test(sched), `復習の予定: ${sched}`);
    const q2 = await page.evaluate((id) => { const r = window.HQ._S.q[id]; return { wf: r.wf, later: r.d > Date.now() }; }, id2);
    assert(q2.wf === 1 && q2.later, '正答した誤答は、誤答リストに残り、次の出題は後日になる');
    await page.click('button:has-text("誤答の復習")'); await page.waitForSelector('#wrong-all');
    const due = await page.evaluate((id) => ({ inDue: window.HQ._S.wrongList(window.HIMQ_BANK.questions, { dueOnly: true }).includes(id), inAll: window.HQ._S.wrongList(window.HIMQ_BANK.questions).includes(id) }), id2);
    assert(!due.inDue && due.inAll, `今日の分 ${JSON.stringify(due)}`);
    await noOverflow(page, 'wrong modal');
    await page.click('.modal-cancel');
    await page.evaluate(() => { localStorage.removeItem('himq_v8_session'); window.HQ.home(); });
  });
  await check('240問の模擬試験: 保存領域が一杯のときは中断させず、進行を消さない', async () => {
    await page.click('button.btn-accent:has-text("模擬試験")'); await page.click('#mock-start'); await page.waitForSelector('#exam-timer');
    await page.click('.choice-btn >> nth=0'); await page.click('#nextBtn'); await page.click('.choice-btn >> nth=0');
    // 以後、途中保存の書き込みだけを失敗させる（容量不足の再現）
    await page.evaluate(() => { const real = Storage.prototype.setItem; window.__realSet = real; Storage.prototype.setItem = function (k, v) { if (k === 'himq_v8_mock') throw new DOMException('full', 'QuotaExceededError'); return real.call(this, k, v); }; });
    const seen = []; const onDialog = (d) => seen.push(d.message()); page.on('dialog', onDialog);
    await page.click('#nextBtn'); await page.click('.choice-btn >> nth=0'); // 3問目（保存は失敗する）
    await page.click('.back-btn');
    await page.waitForFunction(() => window.HQ._state().screen === 'exam');
    assert(await page.$('#exam-timer'), '保存に失敗したのに中断してホームへ戻った');
    assert(seen.some((m) => /保存できませんでした/.test(m)), `保存の失敗を知らせていない: ${seen.join(' / ')}`);
    assert(!seen.some((m) => /保存しました|保存され/.test(m)), `保存できていないのに保存したと言っている: ${seen.join(' / ')}`);
    const st = await page.evaluate(() => { const s = window.HQ._state(); return { ans: Object.keys(s.answers).length, running: s.exam.runningSince !== null }; });
    assert(st.ans === 3 && st.running, `進行が残っていない ${JSON.stringify(st)}`);
    // 保存できるようになれば、確認の文は「保存しました」になり、中断できる
    await page.evaluate(() => { Storage.prototype.setItem = window.__realSet; });
    seen.length = 0;
    await page.click('.back-btn'); await page.waitForSelector('#mock-banner');
    assert(seen.some((m) => /途中の状態を保存しました/.test(m)), `確認の文: ${seen.join(' / ')}`);
    assert(/解答 3\/240問/.test(await page.textContent('#mock-banner')), '中断後の表示');
    assert(!(await page.$('#save-warn')), '保存できたのに、未保存の知らせが残っている');
    page.off('dialog', onDialog);
  });
  await check('240問の模擬試験: 別のタブで採点・破棄された後、古いタブの保存で「中断中」が復活しない', async () => {
    await page.click('#mock-banner >> text=再開'); await page.waitForSelector('#exam-timer');
    const before = await page.evaluate(() => (JSON.parse(localStorage.getItem('himq_v8_exams')) || []).length);
    // 別のタブが採点して途中保存を消したことにする
    await page.evaluate(() => localStorage.removeItem('himq_v8_mock'));
    const seen = []; const onDialog = (d) => seen.push(d.message()); page.on('dialog', onDialog);
    await page.click('.choice-btn >> nth=1'); // 古いタブでの操作（保存が走る）
    await page.waitForSelector('.tiles');
    assert(seen.some((m) => /別のタブ/.test(m)), `知らせていない: ${seen.join(' / ')}`);
    assert(!(await page.$('#mock-banner')), '採点済みの模擬試験が「中断中」に出ている');
    const after = await page.evaluate(() => ({ mock: localStorage.getItem('himq_v8_mock'), n: (JSON.parse(localStorage.getItem('himq_v8_exams')) || []).length }));
    assert(after.mock === null, '途中保存が復活した');
    assert(after.n === before, '古いタブが二重に採点した');
    // 15秒ごとの自動保存と同じ経路（保存の関数）でも復活しない: 試験の画面のまま保存キーだけが消えた状態を作る
    await page.click('button.btn-accent:has-text("模擬試験")'); await page.click('#mock-start'); await page.waitForSelector('#exam-timer');
    await page.evaluate(() => localStorage.removeItem('himq_v8_mock'));
    await page.evaluate(() => window.dispatchEvent(new Event('beforeunload'))); // 画面を閉じるときの保存
    assert((await page.evaluate(() => localStorage.getItem('himq_v8_mock'))) === null, '閉じるときの保存で復活した');
    await page.click('.pal-open').catch(() => {}); // 一覧 → 採点を押しても採点しない
    await page.evaluate(() => window.HQ.finishExam());
    await page.waitForSelector('.tiles');
    assert((await page.evaluate(() => (JSON.parse(localStorage.getItem('himq_v8_exams')) || []).length)) === before, '消えた試験を採点した');
    page.off('dialog', onDialog);
    await page.evaluate(() => { window.HQ._store.ok = true; window.HQ.home(); });
  });
  await check('弱点集中（サブトピック単位）', async () => {
    await page.evaluate(() => {
      const S = window.HQ._S, qs = window.asked();
      const sub = qs[0].subject, top = qs[0].subtopic;
      qs.filter((q) => q.subject === sub && q.subtopic === top).slice(0, 6).forEach((q) => S.answer(q.id, false, { mode: 'test' }));
    });
    await page.click('.back-btn').catch(() => {});
    await page.evaluate(() => window.HQ.home());
    await page.click('button:has-text("弱点集中")'); await page.waitForSelector('.q-card');
    await page.click('.back-btn');
  });
  await check('今日やること: 初回 → 復習・弱い単元・続きから解く', async () => {
    await page.evaluate(() => { window.HQ._store.remove('himq_v8_session'); window.HQ.home(); });
    const t = await page.textContent('.today');
    assert(/今日やること/.test(t) && /復習の日が来た問題 \d+問/.test(t), `今日やること: ${t.slice(0, 120)}`);
    const top = await page.$eval('.today .btn-primary', (e) => e.getBoundingClientRect().bottom);
    assert(top <= page.viewportSize().height, `主ボタンが最初の画面に入っていない ${top}`);
    await page.click('#due-row .link-btn'); await page.waitForSelector('.q-card');
    assert((await page.evaluate(() => window.HQ._state().ids.length)) <= 10, '今日の復習は10問まで');
    await page.click('.choice-btn >> nth=0'); await page.waitForSelector('.next-rev');
    // 読み直して再開しても、直前の解答に自信度を付けられる
    await page.reload(); await page.click('#sess-row >> text=再開'); await page.waitForSelector('.conf-row');
    await page.click('.conf-btn >> text=迷った'); await page.waitForSelector('.conf-btn.on');
    await page.click('.back-btn');
  });
  await check('復習が溜まったとき、今日の学習で出す数と残りを言う。科目の札は、判定できない正答率を並べない', async () => {
    const saved = await page.evaluate(() => { const m = {}; for (let i = 0; i < localStorage.length; i++) m[localStorage.key(i)] = localStorage.getItem(localStorage.key(i)); return m; });
    await page.evaluate(() => { localStorage.removeItem('himq_v8_q'); localStorage.removeItem('himq_v8_log'); localStorage.removeItem('himq_v8_session'); });
    await page.reload(); await page.waitForSelector('.today');
    assert(!/正答率|10問から/.test(await page.textContent('.chapter-grid >> nth=0')), '1問も解いていないのに、札に正答率の欄がある');
    await page.evaluate(() => { const S = window.HQ._S, t = Date.now() - 40 * 864e5, qs = window.asked().filter((q) => q.course === '専門'); qs.slice(0, 60).forEach((q, i) => S.answer(q.id, i >= 25, { ts: t })); window.HQ.home(); });
    const note = await page.textContent('.today-note'), n = Number((await page.textContent('.today .btn-primary')).match(/(\d+)問/)[1]);
    const m = note.match(/復習 (\d+)問と、まだ解いていない (\d+)問を混ぜて出します。残りの復習 (\d+)問は/);
    assert(m && Number(m[1]) + Number(m[2]) === n && Number(m[1]) + Number(m[3]) === 60, `内訳: ${note}`);
    await page.click('.today .btn-primary'); await page.waitForSelector('.q-card');
    const got = await page.evaluate(() => window.HQ._state().ids.filter((id) => (window.HQ._S.rec(id) || {}).n > 0).length);
    assert(got === Number(m[1]), `復習 ${m[1]}問と書いて ${got}問出した`);
    await page.click('.choice-btn >> nth=0'); await page.waitForSelector('.next-rev');
    assert(/^復習に出る日: (今日|明日|\d+日後)から/.test(await page.textContent('.next-rev')), await page.textContent('.next-rev'));
    await noOverflow(page, '復習が溜まったとき');
    await page.evaluate((v) => { localStorage.clear(); for (const k in v) localStorage.setItem(k, v[k]); }, saved);
    await page.reload(); await page.waitForSelector('.today');
  });
  await check('途中の模擬試験を、別の演習で黙って消さない', async () => {
    await page.click('button.btn-accent:has-text("模擬試験")'); await page.click('.modal >> text=ICD-10集中'); await page.waitForSelector('#exam-timer');
    await page.click('.choice-btn >> nth=0'); await page.click('.back-btn'); await page.waitForSelector('#sess-row');
    page.removeListener('dialog', accept); let msg = ''; page.once('dialog', (d) => { msg = d.message(); d.dismiss(); });
    await page.click('.seg-btn >> text=5問');
    page.on('dialog', accept);
    assert(/途中の「/.test(msg), `確認の文: ${msg}`);
    assert(await page.$('#sess-row'), '取り消したのに途中の試験が消えた');
    await page.click('#sess-row >> text=再開'); await page.waitForSelector('#exam-timer');
    await page.click('.pal-open'); await page.click('text=解答を終了して採点する'); await page.waitForSelector('.pass');
  });
  await check('模擬試験の結果から、落とした単元の演習へ移れる。記録からも結果を開ける', async () => {
    await page.evaluate(() => { window.HQ.home(); window.HQ.startExam('full'); const s = window.HQ._state(); s.ids.forEach((id) => { const q = window.HQ._S.byId[id]; s.answers[id] = (q.answer + 1) % q.choices.length; }); window.HQ.finishExam(); });
    await page.waitForSelector('#exam-units');
    await page.click('#exam-units .link-btn >> nth=0'); await page.waitForSelector('.modal');
    assert(await page.evaluate(() => document.querySelector('.modal').contains(document.activeElement)), 'モーダルにフォーカスが入っていない');
    await page.keyboard.press('Escape'); assert(!(await page.$('.modal')), 'Esc で閉じない');
    await page.click('button:has-text("ホームに戻る")'); await page.click('.record summary');
    await page.click('.record .link-btn:has-text("結果") >> nth=0'); await page.waitForSelector('.pass'); await page.waitForSelector('#exam-units');
    await page.click('button:has-text("ホームに戻る")');
  });
  await check('壊れたファイルを読み込んでも、いまの記録は変わらない', async () => {
    const p = path.join(os.tmpdir(), `himq-bad-${Date.now()}.json`); fs.writeFileSync(p, JSON.stringify({ himq_v8_q: '{"s01-0001":{"n":1' }));
    const before = await page.evaluate(() => localStorage.getItem('himq_v8_q'));
    const seen = []; const on = (d) => seen.push(d.message()); page.on('dialog', on);
    await page.setInputFiles('#import-file', p); await page.waitForTimeout(400); page.off('dialog', on);
    assert(seen.some((m) => /壊れています/.test(m)), seen.join('/'));
    assert((await page.evaluate(() => localStorage.getItem('himq_v8_q'))) === before, '記録が変わった');
  });
  await check('横のはみ出しなし（320〜1920px、ホーム・問題・結果）', async () => {
    const vp = page.viewportSize();
    for (const w of [320, 375, 390, 430, 768, 1280, 1440, 1920]) {
      await page.setViewportSize({ width: w, height: 800 });
      await page.evaluate(() => window.HQ.home()); await noOverflow(page, `home ${w}`);
      await page.evaluate(() => window.HQ.openExam(window.HQ._S.exams.length - 1)); await noOverflow(page, `result ${w}`);
      await page.evaluate(() => { window.HQ.practiceIds('s11-0083,s06-0052'); }); await page.click('.choice-btn >> nth=0'); await noOverflow(page, `quiz ${w}`);
      await page.evaluate(() => window.HQ.home());
    }
    await page.setViewportSize(vp);
    await page.evaluate(() => { window.HQ._store.remove('himq_v8_session'); window.HQ.home(); });
  });
  await check('過去の模試の見直しで、途中の模試が消えない。前の版が残した「見直し」の保存からも戻れる', async () => {
    await page.evaluate(() => { window.HQ.startExam('full'); for (let i = 0; i < 12; i++) { window.HQ.jump(i); window.HQ.select(0); } window.HQ.leaveExam(); });
    assert(/12\/50問/.test(await page.textContent('#sess-row')), '中断の表示');
    await page.click('details.record summary'); await page.click('.record .link-btn:has-text("結果") >> nth=0');
    await page.click('.result-list-item.btnlike >> nth=0'); await page.click('#nextBtn'); await page.click('#nextBtn');
    await page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
    await page.click('.back-btn'); await page.waitForSelector('.pass'); await page.click('.back-btn');
    await page.reload(); await page.click('#sess-row >> text=再開'); await page.waitForSelector('#exam-timer');
    assert((await page.evaluate(() => Object.keys(window.HQ._state().answers).length)) === 12, '12問の解答が残っていない');
    await page.evaluate(() => { window.HQ.finishExam(); window.HQ.reviewExam(0); const s = window.HQ._state(); window.HQ._store.set('himq_v8_session', { mode: 'review', title: '見直し', ids: s.ids, idx: s.ids.length - 1, answers: s.answers, at: Date.now() }); window.HQ.home(); });
    await page.click('#sess-row >> text=再開'); await page.click('#nextBtn'); await page.waitForSelector('.pass');
    await page.evaluate(() => { window.HQ._store.set('himq_v8_session', { mode: 'review', title: '見直し', ids: ['s06-0052'], idx: 0, answers: { 's06-0052': 0 }, at: Date.now() }); window.HQ.home(); });
    await page.click('#sess-row >> text=再開'); await page.click('.back-btn'); await page.waitForSelector('.today');
    assert(!(await page.$('#sess-row')), '結果のない見直しが残っている');
  });
  await check('終わった演習は、再読み込みで「前回の続き」に戻らない。開始直後は問題文にフォーカス', async () => {
    await page.click('.seg-btn >> text=5問'); await page.waitForSelector('.q-card');
    assert(await page.evaluate(() => document.activeElement.classList.contains('q-text')), '開始直後のフォーカス');
    for (let i = 0; i < 5; i++) { await page.click('.choice-btn >> nth=0'); await page.click('#nextBtn'); }
    await page.waitForSelector('.result-score'); await page.reload(); await page.waitForSelector('.today');
    assert(!(await page.$('#sess-row')), '前回の続きに出ている');
  });
  await check('時間切れの後に開いた模試: 所要は制限時間まで', async () => {
    await page.evaluate(() => { window.HQ.startExam('icd'); window.HQ.select(0); window.HQ._state().exam.startedAt -= 5 * 86400000; window.HQ._store.set('himq_v8_session', { ...JSON.parse(localStorage.himq_v8_session), exam: window.HQ._state().exam }); window.HQ.home(); });
    await page.click('#sess-row >> text=再開'); await page.waitForSelector('.pass');
    assert(/所要 40:00（時間切れ）/.test(await page.textContent('.result-label')), await page.textContent('.result-label'));
    await page.evaluate(() => window.HQ.home());
  });
  await check('2つのタブ: 古いタブが、新しい記録と途中の模試を消さない', async () => {
    await page.click('.seg-btn >> text=5問'); await page.click('.choice-btn >> nth=0');
    const p2 = await ctx.newPage(); p2.on('pageerror', (e) => errors.push(e.message)); p2.on('dialog', accept);
    await p2.addInitScript(() => sessionStorage.setItem('seeded', '1')); await p2.goto(URL0); await p2.waitForSelector('.today');
    // 同じ演習を2つ目で再開して解くと、1つ目にも反映される
    await p2.click('#sess-row >> text=再開'); await p2.click('#nextBtn'); await p2.click('.choice-btn >> nth=0');
    await page.waitForFunction(() => Object.keys(window.HQ._state().answers).length === 2);
    // 2つ目で模試を始めて中断 → 1つ目が解いて閉じても、模試も両方の記録も残る。
    // 片方の書き込みがもう片方に見えるまでの時間は、ブラウザが決める（WebKit は別のプロセスを通るので、書いた直後はまだ見えないことがある）。
    // 届くのを待ってから、両方のタブで同じ中身になっているかを見る。記録が消える・上書きされるときは、待っても合わずに落ちる
    const view = (p) => p.evaluate(() => { const s = JSON.parse(localStorage.himq_v8_session || 'null'), log = JSON.parse(localStorage.himq_v8_log); return { exam: !!(s && s.exam), n: s ? Object.keys(s.answers).length : 0, log: log.length, last: log.at(-1)[1] }; });
    const settle = async (p, want) => { let r; for (let i = 0; i < 50; i++) { r = JSON.stringify(await view(p)); if (r === JSON.stringify(want)) break; await p.waitForTimeout(100); } return r; };
    await p2.evaluate(() => { window.HQ.home(); window.HQ.startExam('icd'); for (let i = 0; i < 4; i++) { window.HQ.jump(i); window.HQ.select(0); } });
    const before = await view(p2);
    assert(before.exam && before.n === 4 && await settle(page, before) === JSON.stringify(before), `2つ目の模試が1つ目に届かない: ${JSON.stringify([before, await view(page)])}`);
    await page.click('#nextBtn').catch(() => {});
    const id = await page.evaluate(() => { const s = window.HQ._state(); s.idx = 2; window.HQ.select(0); window.dispatchEvent(new Event('pagehide')); return s.ids[2]; });
    const want = { exam: true, n: 4, log: before.log + 1, last: id }, got = [await settle(p2, want), await settle(page, want)];
    assert(got.every((r) => r === JSON.stringify(want)), `書く前 ${JSON.stringify(before)}、望み ${JSON.stringify(want)}、2つ目 ${got[0]}、1つ目 ${got[1]}`);
    // 2つ目で破棄すると、1つ目のホームにも反映される
    await page.evaluate(() => window.HQ.home()); await page.waitForSelector('#sess-row');
    await p2.evaluate(() => { window.HQ.home(); window.HQ.discardSession(); });
    await page.waitForFunction(() => !document.querySelector('#sess-row')); await p2.close();
  });
  await check('容量不足は、解いている画面で知らせる', async () => {
    await page.evaluate(() => { const real = Storage.prototype.setItem; window.__realSet = real; Storage.prototype.setItem = function () { throw new DOMException('full', 'QuotaExceededError'); }; });
    await page.click('.seg-btn >> text=5問'); await page.click('.choice-btn >> nth=0');
    assert(await page.isVisible('#save-warn'), '警告がない'); await noOverflow(page, 'save-warn');
    const [d] = await Promise.all([page.waitForEvent('download'), page.click('#save-warn >> text=いまの記録を書き出す')]);
    const id = await page.evaluate(() => window.HQ._state().ids[0]);
    const out = JSON.parse(fs.readFileSync(await d.path(), 'utf8')), seen = JSON.parse(out.himq_v8_log).at(-1);
    assert(seen[1] === id, '保存できていない解答が書き出しに入っていない');
    await page.evaluate(() => { Storage.prototype.setItem = window.__realSet; window.HQ._store.ok = true; window.HQ._store.remove('himq_v8_session'); window.HQ.home(); });
  });
  await check('掲載元が消えた根拠資料は、リンクにせずに示す', async () => {
    await page.evaluate(() => window.HQ.practiceIds('s06-0052')); await page.click('.choice-btn >> nth=0');
    assert(await page.$('.src-gone'), '表示がない'); assert(!(await page.$('.src-list a[href*="s0331-9b1"]')), '開けないリンクがある');
    await page.click('.back-btn');
  });
  let exported;
  await check('データのエクスポート', async () => {
    const [dl] = await Promise.all([page.waitForEvent('download'), page.click('button.data-btn:has-text("書き出し")')]);
    const p = path.join(os.tmpdir(), `himq-export-${Date.now()}.json`);
    await dl.saveAs(p);
    exported = JSON.parse(fs.readFileSync(p, 'utf8'));
    assert(exported._version === 'him-quiz-v8' && exported.himq_v8_q, 'export content');
    fs.writeFileSync(p, JSON.stringify(exported)); exported.path = p;
  });
  await check('全リセット → インポートで復元', async () => {
    await page.click('button.data-btn:has-text("全リセット")');
    const n0 = await page.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('himq_v8_q') || '{}')).length);
    assert(n0 === 0, 'reset');
    await page.setInputFiles('#import-file', exported.path);
    await page.waitForFunction(() => Object.keys(JSON.parse(localStorage.getItem('himq_v8_q') || '{}')).length > 0);
  });
  await check('旧版の書き出しファイルを取り込むと移行', async () => {
    const p = path.join(os.tmpdir(), `himq-v2-${Date.now()}.json`);
    fs.writeFileSync(p, JSON.stringify({ himq_wrong: JSON.stringify([{ chId: 10, qIdx: 1 }]), himq_bookmarks: '[]', _version: 'him-quiz-v2' }));
    await page.setInputFiles('#import-file', p);
    await page.waitForFunction(() => JSON.parse(localStorage.getItem('himq_v8_meta') || '{}').migratedFrom === 'v2' && localStorage.getItem('himq_v8_q'));
  });
  await check('バックアップから復元', async () => {
    await page.click('button.data-btn:has-text("バックアップから復元")'); await page.click('.modal-opt >> nth=0');
    await page.waitForSelector('.tiles');
  });
  await check('ICD の版の表示（問題・解説）と免責の出典', async () => {
    const d = await page.$eval('.disclaimer', (e) => ({ t: e.textContent, href: e.querySelector('a') ? e.querySelector('a').href : '' }));
    assert(d.t.includes('ICD-11（2023年版）') && d.href === 'https://www.mhlw.go.jp/stf/toukei/goriyou/sippei.html', '免責に ICD-11 への切り替えと出典がない');
    assert(d.t.includes('当分の間') && d.t.includes('どちらの版で出題されるかは、未確認です'), '免責に、切り替えの例外と、試験の版が未確認であることがない');
    assert(!/予定|現在|現行/.test(d.t), '免責に、替わる日の後に読むと古くなる書き方がある');
    // ICD-10（2013年版）準拠の資料に基づく問 → ICD-11 の資料だけに基づく問（版は付けない）
    await page.evaluate(() => window.HQ.practiceIds('s12-0165,s11-0082'));
    await page.waitForSelector('.q-card');
    const chips1 = await page.$$eval('.meta-chips .chip', (els) => els.map((e) => e.textContent));
    assert(chips1.includes('ICD-10（2013年版）'), `版のチップがない: ${chips1.join('/')}`);
    await page.click('.choice-btn >> nth=0'); await page.waitForSelector('.explanation');
    // 基準時点に版名がある問では、解説の「ICD の版」の行を重ねて出さない
    assert(!(await page.$('.icd-edition')), '基準時点に版名があるのに解説に版の行がある');
    await page.click('#nextBtn'); await page.waitForFunction(() => !document.querySelector('.explanation'));
    const chips2 = await page.$$eval('.meta-chips .chip', (els) => els.map((e) => e.textContent));
    assert(!chips2.some((c) => c.startsWith('ICD-10')), `版を付けない問にチップがある: ${chips2.join('/')}`);
    await page.click('.choice-btn >> nth=0'); await page.waitForSelector('.explanation');
    assert(!(await page.$('.icd-edition')), '版を付けない問の解説に版がある');
    // 根拠資料の名称だけに版がある問（いまの公開バンクにはない）を画面の上だけで作り、解説に版の行が出ることを確かめる
    await page.evaluate(() => { const q = window.HIMQ_BANK.questions.find((x) => x.id === 's12-0166'); q.asOf = '2026-11'; window.HQ.practiceIds('s12-0166'); });
    await page.waitForFunction(() => !document.querySelector('.explanation'));
    await page.click('.choice-btn >> nth=0'); await page.waitForSelector('.explanation');
    const note = await page.$eval('.icd-edition', (e) => e.textContent);
    assert(note === 'ICD の版: ICD-10（2013年版）準拠の資料に基づく', `解説の版: ${note}`);
    await noOverflow(page, 'icd-edition');
    await page.evaluate(() => window.HQ.home()); await page.waitForSelector('.tiles');
  });
  await check('ICD-10 の問題の解説に、分類が替わる日と、試験の版が未確認であることを書く', async () => {
    const notes = async (id) => {
      await page.evaluate((x) => window.HQ.practiceIds(x), id);
      await page.waitForFunction(() => !document.querySelector('.explanation'));
      await page.click('.choice-btn >> nth=0'); await page.waitForSelector('.explanation');
      return page.$$eval('.explanation .icd-note', (els) => els.map((e) => e.textContent));
    };
    const dpcId = await page.evaluate(() => window.asked().find((q) => q.icdEdition === '10' && q.subtopic === 'DPCのコーディング').id);
    // 版の札が付く問には1つだけ出す。原死因を選ぶ単元（s11-0001・s11-0002・s11-0003）では手順が書きかえられたことも、DPC の問では DPC の扱いが未確認であることも書く
    for (const [id, step, dpc] of [['s12-0165'], ['s11-0086'], ['s11-0001', true], ['s11-0002', true], ['s11-0003', true], [dpcId, false, true]]) {
      const n = await notes(id);
      assert(n.length === 1, `${id}: 注が ${n.length} 個`);
      assert(n[0].includes('2026年12月31日まで') && n[0].includes('2027年1月1日から') && n[0].includes('未確認'), `${id}: ${n[0]}`);
      assert(/未確認です（\d{4}年\d{1,2}月\d{1,2}日時点）/.test(n[0]) && !/予定|現在|現行/.test(n[0]), `${id}: 替わる日の後に読むと古くなる書き方: ${n[0]}`);
      assert(n[0].includes('ステップ SP1〜SP8 と M1〜M4') === !!step, `${id}: 手順の一文が${step ? 'ない' : '余分にある'}: ${n[0]}`);
      assert(n[0].includes('DPC での扱い') === !!dpc, `${id}: DPC の一文が${dpc ? 'ない' : '余分にある'}: ${n[0]}`);
      await noOverflow(page, `icd-note ${id}`);
    }
    assert(!(await notes('s11-0082')).length, '版を付けない問に、ICD-10 の注がある');
    await page.evaluate(() => window.HQ.home()); await page.waitForSelector('.tiles');
  });
  await check('改行を含む問題文（a〜e の記述など）が行に分かれて表示される', async () => {
    // 組合せ問題の a〜e や死亡診断書の欄は、問題文の中の改行で区切っている。改行がつぶれると 1 つの段落になり読めない
    const r = await page.evaluate(() => {
      const qs = window.asked().filter((q) => /\n/.test(q.question));
      window.HQ.practiceIds(qs.map((q) => q.id).join(','));
      const st = window.HQ._state(); const bad = [];
      for (let k = 0; k < st.ids.length; k++) {
        st.idx = k; window.HQ.toggleBookmark(st.ids[k]); window.HQ.toggleBookmark(st.ids[k]); // 2 回で元に戻る（描き直すため）
        const el = document.querySelector('.q-text'); const q = qs.find((x) => x.id === st.ids[k]);
        const rows = Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight));
        if (rows < q.question.split('\n').length || document.documentElement.scrollWidth > window.innerWidth + 1) bad.push(q.id);
      }
      return { n: qs.length, bad };
    });
    assert(r.n > 0, '改行を含む問題文がない（このテストの前提が変わった）');
    assert(r.bad.length === 0, `改行がつぶれている・はみ出している問: ${r.bad.slice(0, 5).join(', ')}`);
    await page.evaluate(() => window.HQ.home()); await page.waitForSelector('.tiles');
  });
  await check('押せる範囲は 44px 以上、文字は 12px 以上（ホーム・問題・解説・模擬試験・一覧）', async () => {
    // ::after で押せる範囲を広げている釦は、その分を足して測る。文中のリンクは上下の padding を含む
    const measure = () => page.evaluate(() => {
      const vis = (el) => { const s = getComputedStyle(el); const b = el.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && b.width > 0 && b.height > 0; };
      const small = [], tiny = [];
      for (const el of document.querySelectorAll('button,a,summary,input:not([type=file]),select')) {
        if (!vis(el)) continue;
        const b = el.getBoundingClientRect(); const pa = getComputedStyle(el, '::after');
        const ex = pa.content !== 'none' && pa.position === 'absolute' ? [pa.top, pa.right, pa.bottom, pa.left].map((v) => Math.max(0, -parseFloat(v) || 0)) : [0, 0, 0, 0];
        const w = b.width + ex[1] + ex[3], h = b.height + ex[0] + ex[2];
        if (w < 43.95 || h < 43.95) small.push(`${(el.innerText || el.tagName).trim().slice(0, 12)} ${Math.round(w)}x${Math.round(h)}`);
      }
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
      while ((n = walker.nextNode())) { if (!n.textContent.trim()) continue; const el = n.parentElement; if (!vis(el)) continue; const fs = parseFloat(getComputedStyle(el).fontSize); if (fs < 11.95) tiny.push(`${n.textContent.trim().slice(0, 12)} ${fs}px`); }
      const before = parseFloat(getComputedStyle(document.querySelector('h1') || document.body, '::before').fontSize);
      if (document.querySelector('h1') && before < 11.95) tiny.push(`h1::before ${before}px`);
      return { small, tiny };
    });
    const bad = [];
    const step = async (name) => { const r = await measure(); if (r.small.length || r.tiny.length) bad.push(`${name}: ${[...r.small, ...r.tiny].slice(0, 4).join(' / ')}`); };
    await page.evaluate(() => window.HQ.home()); await page.waitForSelector('.tiles'); await step('ホーム');
    await page.evaluate(() => window.HQ.startSkima(5)); await page.waitForSelector('.choice-btn'); await step('問題');
    await page.locator('.choice-btn').first().click(); await page.waitForSelector('.answer-line'); await step('解説');
    // 出題は無作為なので、いちばん狭くなる問題（根拠資料の名前がいちばん短い）を名指しで開く
    const narrow = await page.evaluate(() => { let best = null; for (const q of window.asked()) for (const x of q.sources || []) if (!x.gone && !q.review && (!best || x.title.length < best[1].length)) best = [q.id, x.title]; window.HQ.practiceIds(best[0]); return best; });
    await page.locator('.choice-btn').first().click(); await page.waitForSelector('.src-list'); await step(`解説（資料名が短い: ${narrow.join(' ')}）`);
    await page.evaluate(() => window.HQ.home()); await page.waitForSelector('.tiles'); await step('中断のあるホーム');
    await page.evaluate(() => window.HQ.examMenu()); await page.waitForSelector('.modal'); await step('模擬試験の選択');
    await page.evaluate(() => { const m = document.getElementById('modal-root'); if (m) m.remove(); window.HQ.startExam('subject', 'S07'); }); await page.waitForSelector('.choice-btn'); await step('模擬試験の問題');
    await page.evaluate(() => window.HQ.examPalette()); await page.waitForSelector('.pal-btn'); await step('一覧');
    assert(bad.length === 0, bad.join(' ｜ '));
    await page.evaluate(() => { const m = document.getElementById('modal-root'); if (m) m.remove(); window.HQ.discardSession('mock'); window.HQ.discardSession(); window.HQ.home(); });
    await page.waitForSelector('.tiles');
  });
  await check('JavaScript エラーなし', async () => { assert(errors.length === 0, errors.join(' | ')); });
  await page.screenshot({ path: path.join(os.tmpdir(), `himq-${deviceName.replace(/\W+/g, '_')}.png`) });
  await browser.close();
}

// スマートフォンの画面と PC の画面。Firefox は isMobile を指定できないので外す
const { defaultBrowserType, isMobile, ...phone } = devices['iPhone 13'];
await run(playwright[ENGINE], `iPhone 13 (${ENGINE} emulation)`, ENGINE === 'firefox' ? phone : { ...phone, isMobile });
await run(playwright[ENGINE], `Desktop 1280x800 (${ENGINE})`, { viewport: { width: 1280, height: 800 } });
server.close();
const ng = results.filter((r) => !r.ok);
for (const r of results) console.log(`${r.ok ? 'ok  ' : 'FAIL'} ${r.name}${r.ok ? '' : ' — ' + r.err}`);
console.log(`\n${results.length - ng.length}/${results.length} passed`);
process.exit(ng.length ? 1 : 0);
