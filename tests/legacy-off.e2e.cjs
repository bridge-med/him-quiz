#!/usr/bin/env node
// 旧版から引き継いだ問題を出題から外したとき（bank/settings.json の askLegacy を false）の画面（Playwright）:
//   node tests/legacy-off.e2e.cjs      BROWSER=chromium|firefox|webkit
// いまの設定がどちらでも、出題する版で記録を作り、外した版へ切り替え、また戻すところまでを通す
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const playwright = require('playwright');
const ENGINE = process.env.BROWSER || 'chromium';

const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8' };
const banks = {}; let mode = 'on';
const server = http.createServer((req, res) => {
  const rel = req.url.split('?')[0].replace(/^\/+/, '') || 'index.html', p = path.join(ROOT, rel);
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream', 'cache-control': 'no-store' });
  res.end(rel === 'data/bank.js' ? banks[mode] : fs.readFileSync(p));
});
const results = [];
function assert(c, m) { if (!c) throw new Error(m || 'assertion failed'); }
async function test(name, fn) {
  try { await fn(); results.push([true, name]); } catch (e) { results.push([false, name, e.message.split('\n')[0]]); }
}
const isOld = (id) => /^lg-/.test(id);

(async () => {
  const { loadBank, buildPublic, bankJs } = await import('../tools/build.mjs');
  const src = loadBank(), make = (askLegacy) => buildPublic({ ...src, settings: { askLegacy } });
  const ON = make(true), OFF = make(false); banks.on = bankJs(ON); banks.off = bankJs(OFF);
  await new Promise((r) => server.listen(0, r));
  const URL0 = `http://localhost:${server.address().port}/index.html`;
  const browser = await playwright[ENGINE].launch();
  const errors = [];
  const open = async (init) => {
    const page = await (await browser.newContext({ viewport: { width: 390, height: 844 } })).newPage();
    page.on('pageerror', (e) => errors.push(e.message)); page.on('dialog', (d) => d.accept().catch(() => {}));
    await page.clock.setFixedTime(new Date(2026, 11, 24, 12)); // 法令の改正で外れる日より前にそろえる
    if (init) await page.addInitScript(init);
    await page.goto(URL0); await page.waitForSelector('.today');
    return page;
  };
  const go = async (page, m) => { mode = m; await page.reload(); await page.waitForSelector('.today'); };
  const records = (page) => page.evaluate(() => ['himq_v8_q', 'himq_v8_log', 'himq_v8_bm', 'himq_v8_exams'].map((k) => localStorage.getItem(k)).join('\n'));
  const ids = (page) => page.evaluate(() => window.HQ._state().ids);
  const home = (page) => page.evaluate(() => { const m = document.getElementById('modal-root'); if (m) m.remove(); window.HQ.home(); });
  // ホームに出ている数: 見出しの問題数、科目の札ごとの全問数、解いた問題
  const numbers = (page) => page.evaluate(() => {
    const cards = [...document.querySelectorAll('.chapter-grid')].map((g) => [...g.children].map((c) => c.textContent.replace(/\s+/g, '')));
    return { subtitle: document.querySelector('.subtitle').textContent, cards, tiles: [...document.querySelectorAll('.tiles .tile')].map((t) => t.textContent), note: (document.getElementById('off-note') || {}).textContent || '', held: document.querySelectorAll('.home-head .held-note').length };
  });
  const pro = OFF.questions.filter((q) => q.course === '専門' && !q.off).length, proOn = ON.questions.filter((q) => q.course === '専門').length;
  const per = (b) => b.subjects.filter((s) => s.course === '専門').map((s) => b.questions.filter((q) => q.subject === s.id && !q.off).length);
  const totals = (cards) => cards.map((t) => Number(/(?:全|\/)(\d+)問/.exec(t)[1]));

  mode = 'on';
  const page = await open();
  // 出題する版で、旧版と新しい問題の両方を解き、ブックマークし、模擬試験を1回終え、演習と240問の模擬試験を途中で止めた人
  await page.evaluate(() => {
    const S = window.HQ._S, day = 864e5, t = Date.now(), qs = window.HIMQ_BANK.questions.filter((q) => q.course === '専門'), old = qs.filter((q) => /^lg-/.test(q.id)), neu = qs.filter((q) => !/^lg-/.test(q.id));
    const s1 = (list) => list.filter((q) => q.subject === 'S01').slice(0, 15), rest = (list) => list.filter((q) => q.subject !== 'S01').filter((_, i) => i % 40 === 0);
    [...s1(old), ...s1(neu), ...rest(old), ...rest(neu)].forEach((q, i) => S.answer(q.id, i % 3 === 0, { ts: t - 5 * day }));
    S.answer(window.HIMQ_BANK.questions.find((q) => q.course !== '専門').id, false, { ts: t - 5 * day }); // 基礎課程（すべて旧版）
    S.toggleBookmark(old[3].id); S.toggleBookmark(neu[3].id);
    window.HQ.startExam('full'); const st = window.HQ._state(), pick = old.slice(100, 105).map((q) => q.id);
    st.ids = pick.concat(st.ids.filter((id) => !pick.includes(id))).slice(0, 50);
    st.ids.forEach((_, i) => { window.HQ.jump(i); window.HQ.select(1); }); window.HQ.finishExam(); window.HQ.home();
    window.HQ.startMock(7); for (let i = 0; i < 40; i++) { window.HQ.jump(i); window.HQ.select(0); } window.HQ.leaveExam();
    window.HQ.practiceIds([old[40], neu[40], old[41]].map((q) => q.id).join(',')); window.HQ.select(0); window.HQ.home();
  });
  const was = await numbers(page), rec = await records(page);
  const mockIds = await page.evaluate(() => JSON.parse(localStorage.getItem('himq_v8_mock')).ids), result = await page.evaluate(() => { window.HQ.openExam(0); const t = document.querySelector('.result-card').innerText; window.HQ.home(); return t; });

  await test('前提: 出題する版では、旧版の問題も数に入り、途中の模擬試験にも入っている', async () => {
    assert(was.subtitle.includes(`${proOn}問（ほかに基礎課程`) && was.cards.length === 2 && !was.note, JSON.stringify(was).slice(0, 200));
    assert(mockIds.length === 240 && mockIds.some(isOld), '240問に旧版の問題がない');
  });

  await go(page, 'off');
  await test('外すと、見出しの問題数と科目の札が、出題する数だけになる。空の欄は出ない', async () => {
    const n = await numbers(page);
    assert(new RegExp(`向けた ${pro}問$`).test(n.subtitle.trim()), n.subtitle);
    assert(n.cards.length === 1 && n.cards[0].length === 12, '基礎課程の欄が残っている');
    const t = totals(n.cards[0]); assert(t.join() === per(OFF).join() && t.reduce((a, b) => a + b, 0) === pro, t.join());
    assert(n.tiles[0].includes(`全${pro}問`) && n.held === 0 && !/準備中/.test(await page.textContent('#app')), n.tiles[0]);
    const seen = n.cards[0].reduce((a, c) => a + Number((/解いた(\d+)\//.exec(c) || [])[1] || 0), 0);
    assert(n.tiles[0].startsWith(String(seen)), `解いた問題 ${n.tiles[0]} / 札の合計 ${seen}`);
  });
  await test('解いた記録・ブックマーク・模擬試験の記録は1文字も変わらず、数が減った理由を示す', async () => {
    assert(await records(page) === rec, '記録が変わった');
    const n = await page.evaluate(() => Object.entries(JSON.parse(localStorage.getItem('himq_v8_q'))).filter(([id, r]) => /^lg-/.test(id) && r.n > 0).length);
    assert(n > 20 && (await numbers(page)).note.includes(`${n}問は、作ったときの出典の記録が残っていない`), (await numbers(page)).note);
    for (const w of [320, 390, 1280]) {
      await page.setViewportSize({ width: w, height: 844 });
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${w}px で横にはみ出す`);
    }
    await page.setViewportSize({ width: 390, height: 844 });
  });
  await test('途中の演習は、外した問題を抜いて続きから終えられる', async () => {
    await page.click('#sess-row >> text=再開');
    const list = await ids(page); assert(list.length === 1 && !list.some(isOld), list.join());
    for (let i = 0; i < 1; i++) { if (await page.locator('.choice-btn:not([disabled])').count()) await page.click('.choice-btn >> nth=0'); await page.click('#nextBtn'); }
    assert(/\/ 1/.test(await page.textContent('.result-score')), '結果'); await home(page);
  });
  await test('途中の240問の模擬試験は、外した問題だけを抜いて再開し、解いた分を採点できる', async () => {
    await page.click('#mock-banner >> text=再開'); await page.waitForSelector('#exam-timer');
    const left = mockIds.filter((x) => !isOld(x)); assert((await ids(page)).join() === left.join() && left.length < 240, '残った問題が変わった');
    assert(await page.locator('.q-text').textContent().then((t) => !t.includes('公開を終えた')) && await page.locator('.choice-btn').count() >= 4, '解けない問題が出た');
    await page.evaluate(() => window.HQ.finishExam()); await page.waitForSelector('.pass');
    assert((await page.textContent('.result-score')).includes(` / ${left.length}`), await page.textContent('.result-score'));
    const n = await page.locator('.result-list-item').count(); assert(n === left.length, `見直し ${n}問`);
    await home(page);
  });
  await test('過去の模擬試験の結果は同じ点のまま。外した問題は点の記録だけを示し、解き直しには出ない', async () => {
    await page.evaluate(() => window.HQ.openExam(0));
    assert(await page.evaluate(() => document.querySelector('.result-card').innerText) === result, '結果が変わった');
    await page.click('.result-list-item >> nth=0'); await page.waitForSelector('.q-card');
    assert(isOld(await page.evaluate(() => { const s = window.HQ._state(); return s.ids[s.idx]; })), '前提: 先頭は旧版の問題');
    assert(/この問題は公開を終えました[\s\S]*このときの記録: (正解|不正解)/.test(await page.textContent('.q-card')) && await page.locator('.choice-btn, .explanation, .bookmark-btn').count() === 0, await page.textContent('.q-card'));
    const at = await page.evaluate(() => window.HQ._state().ids.findIndex((id) => !/^lg-/.test(id)));
    for (let i = 0; i < at; i++) await page.click('#nextBtn');
    await page.waitForSelector('.explanation'); // 残した問題は、これまでどおり解説まで見られる
    await page.click('.back-btn'); await page.waitForSelector('.pass');
    await page.click('button:has-text("間違えた問題を解き直す")'); await page.waitForSelector('.choice-btn');
    assert(!(await ids(page)).some(isOld), '解き直しに外した問題が出た'); await home(page);
    // 落とした単元から移った先も、出題している問題がある
    await page.evaluate(() => window.HQ.openExam(0)); await page.click('#exam-units .link-btn >> nth=0'); await page.waitForSelector('.modal-opt'); await page.click('.modal-opt >> nth=0');
    assert(!(await ids(page)).some(isOld)); await home(page);
  });
  await test('ブックマークには、外した問題を出さない。残した問題は開いて解ける', async () => {
    await page.click('button:has-text("ブックマーク")'); const list = await ids(page);
    assert(list.length === 1 && !list.some(isOld), list.join());
    const at = 0; for (let i = 0; i <= at; i++) { if (i) await page.click('#nextBtn'); await page.click('.choice-btn >> nth=0'); await page.waitForSelector('.explanation'); }
    assert(await page.locator('.src-list a').count() > 0 && !(await page.evaluate(() => window.HIMQ_BANK.questions.find((q) => q.id === window.HQ._state().ids[window.HQ._state().idx]).related.some((id) => /^lg-/.test(id)))), '類題'); await home(page);
  });
  await test('新しい演習・復習・模擬試験のどこにも、外した問題が出ない', async () => {
    const from = async (name, act) => { await act(); const l = await ids(page); assert(l && l.length > 0, `${name}: 始まらない`); const bad = l.filter(isOld); assert(!bad.length, `${name}: ${bad.slice(0, 3).join()}`); await home(page); return l.length; };
    const click = (...s) => async () => { for (const x of s) await page.click(x); await page.waitForSelector('.choice-btn'); };
    for (let k = 0; k < 5; k++) await from('今日の学習', click('.today .btn-primary'));
    await from('復習', click('#due-row >> text=解く'));
    await from('弱い単元', click('#weak-row >> text=解く', '.modal-opt >> nth=0'));
    for (const n of ['5問', '10問', '20問']) await from(n, click(`.seg-btn >> text=${n}`));
    await from('全科目ランダム', click('button:has-text("全科目ランダム")', '.modal-opt >> nth=-1'));
    await from('弱点集中', click('button:has-text("弱点集中")'));
    await page.click('button:has-text("誤答の復習")'); await page.waitForSelector('.modal, .choice-btn'); if (await page.locator('#wrong-all').count()) await page.click('#wrong-all'); await from('誤答の復習', async () => { await page.waitForSelector('.choice-btn'); });
    for (const k of ['repeated', 'sure']) { const n = await page.evaluate((x) => window.HQ._S.stubborn(window.HIMQ_BANK.questions.filter((q) => !q.off))[x].length, k); if (n) await from(k, () => page.evaluate((x) => window.HQ.practiceSet(x), k)); }
    for (let i = 0; i < 12; i++) {
      const n = await from(`科目${i + 1}（全問）`, click(`.chapter-grid .ch-card >> nth=${i}`, 'text=この科目を演習', '.modal-opt >> nth=-1'));
      assert(n === per(OFF)[i], `科目${i + 1}: 全問で ${n}問`);
      await from(`科目${i + 1}（10問）`, click(`.chapter-grid .ch-card >> nth=${i}`, 'text=未演習・復習から10問'));
      const e = await from(`科目別模擬試験${i + 1}`, click(`.chapter-grid .ch-card >> nth=${i}`, 'button:has-text("科目別模擬試験")')); assert(e === 20, `科目別 ${e}問`);
    }
    for (const [t, want] of [['full', 50], ['icd', 30], ['summary', null]]) { const n = await from(t, () => page.evaluate((x) => window.HQ.startExam(x), t)); assert(want === null ? n >= 16 : n === want, `${t} ${n}問`); }
    assert(await from('240問', () => page.evaluate(() => window.HQ.startMock(11))) === 240, '240問そろわない');
    await page.evaluate(() => { window.HQ.discardSession('mock'); window.HQ.discardSession(); });
  });
  await test('戻すと、問題数も旧版の記録も元どおりに数える', async () => {
    await go(page, 'on'); const n = await numbers(page);
    assert(n.subtitle === was.subtitle && !n.note && n.cards.length === 2 && totals(n.cards[0]).join() === per(ON).join(), n.subtitle);
    const seen = await page.evaluate(() => { const q = JSON.parse(localStorage.getItem('himq_v8_q')); return window.HIMQ_BANK.questions.filter((x) => x.course === '専門' && (q[x.id] || {}).n > 0).length; });
    assert(n.tiles[0].startsWith(String(seen)), n.tiles[0]);
  });
  await page.context().close();

  await test('初めての人には、外したことを知らせない。旧版の記録を引き継いだ人には、出題していない件数を示す', async () => {
    mode = 'off'; const a = await open();
    assert(!(await numbers(a)).note && !/出題していません|旧版の問題/.test(await a.textContent('.home-head')), '初めての人に出ている'); await a.context().close();
    const b = await open(() => { if (sessionStorage.getItem('s')) return; sessionStorage.setItem('s', '1'); localStorage.setItem('himq_wrong', JSON.stringify([{ chId: 9, qIdx: 0 }, { chId: 6, qIdx: 1 }, { chId: 1, qIdx: 2 }])); localStorage.setItem('himq_bookmarks', JSON.stringify([{ chId: 2, qIdx: 0 }])); });
    const t = await b.textContent('.banner'); assert(/間違えた問題 3件・ブックマーク 1件/.test(t) && /3件は、いまは出題していません/.test(t), t);
    assert(!/公開を終えた/.test(await b.textContent('#app')), '初期の画面に出ている'); await b.context().close();
  });
  await test('途中の試験は、残る問題だけで解答数を数える。全部が外した問題なら、理由を知らせてから消す', async () => {
    mode = 'on'; const c = await open(); const said = []; c.on('dialog', (d) => said.push(d.message()));
    const start = (onlyOld) => c.evaluate((o) => {
      const qs = window.HIMQ_BANK.questions.filter((q) => q.course === '専門'), old = qs.filter((q) => /^lg-/.test(q.id)).slice(0, 5).map((q) => q.id), neu = qs.filter((q) => !/^lg-/.test(q.id)).slice(0, 5).map((q) => q.id);
      window.HQ.startExam('full'); const st = window.HQ._state(); st.ids = o ? old : old.concat(neu);
      for (let i = 0; i < (o ? 5 : 7); i++) { window.HQ.jump(i); window.HQ.select(0); } window.HQ.leaveExam();
    }, onlyOld);
    await start(false); await go(c, 'off');
    assert(/（2\/5問）。公開を終えた 5問を除く/.test(await c.textContent('#sess-row')), await c.textContent('#sess-row'));
    await c.click('#sess-row >> text=再開'); await c.waitForSelector('#exam-timer');
    assert(await c.evaluate(() => document.querySelector('.progress-fill').style.width) === '40%', '進みの棒');
    await c.evaluate(() => window.HQ.leaveExam()); assert(/（2\/5問）/.test(await c.textContent('#sess-row')), await c.textContent('#sess-row'));
    await c.evaluate(() => window.HQ.discardSession()); await go(c, 'on'); await start(true); await go(c, 'off'); said.length = 0;
    await c.click('#sess-row >> text=再開'); await c.waitForSelector('.today');
    assert(said.length === 1 && /すべて公開を終えたため、再開できません/.test(said[0]) && await c.locator('#sess-row').count() === 0, said.join());
    said.length = 0; await go(c, 'on'); await c.evaluate(() => window.HQ._S.toggleBookmark(window.HIMQ_BANK.questions.find((q) => /^lg-/.test(q.id)).id)); await go(c, 'off');
    await c.click('button:has-text("ブックマーク")'); assert(said.length === 1 && /すべて公開を終えました/.test(said[0]), said.join());
    await c.context().close();
  });
  await test('JavaScript エラーなし', async () => assert(!errors.length, errors.join(' | ')));

  await browser.close(); server.close();
  for (const [ok, name, err] of results) console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${ok ? '' : ' — ' + err}`);
  const ng = results.filter((r) => !r[0]).length;
  console.log(`\n[${ENGINE}] ${results.length - ng}/${results.length} passed`);
  process.exit(ng ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
