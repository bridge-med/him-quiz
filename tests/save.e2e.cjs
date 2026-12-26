#!/usr/bin/env node
// 保存の失敗・読めない保存先で、成功したように見えないか（Playwright）:
//   node tests/save.e2e.cjs [SITE_DIR]      BROWSER=chromium|firefox|webkit
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const playwright = require('playwright');
const ENGINE = process.env.BROWSER || 'chromium';

const ROOT = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});

// window.__fail = true で書き込みだけが失敗する。sessionStorage の himfail で読み込みの前から、himnoaccess で触るだけで例外
const INIT = () => {
  const set = Storage.prototype.setItem;
  window.__fail = !!sessionStorage.getItem('himfail');
  Storage.prototype.setItem = function (k, v) {
    if (window.__fail && this === window.localStorage) throw new DOMException('full', 'QuotaExceededError');
    return set.call(this, k, v);
  };
  if (sessionStorage.getItem('himnoaccess')) Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('denied', 'SecurityError'); } });
};

let URL0, browser;
const results = [];
function assert(c, m) { if (!c) throw new Error(m || 'assertion failed'); }
async function open(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true, ...opts });
  const page = await ctx.newPage();
  page.errors = []; page.dialogs = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  page.on('dialog', (d) => { page.dialogs.push(d.message()); d.accept().catch(() => {}); });
  await page.addInitScript(INIT);
  await page.goto(URL0);
  await page.waitForSelector('.today');
  return page;
}
async function test(name, fn, opts) {
  let page;
  try { page = await open(opts); await fn(page); assert(!page.errors.length, 'JS: ' + page.errors.join(' / ')); results.push([true, name]); }
  catch (e) { results.push([false, name, e.message.split('\n')[0]]); }
  finally { if (page) await page.context().close(); }
}
const fail = (p, v) => p.evaluate((x) => { window.__fail = x; }, v);
const stored = (p, k) => p.evaluate((x) => JSON.parse(localStorage.getItem(x)), k);
const answered = async (p) => Object.keys((await stored(p, 'himq_v8_q')) || {}).length;
const text = (p) => p.evaluate(() => document.body.innerText);
const warned = async (p) => assert(await p.locator('#save-warn').count() === 1, '保存できていない知らせがない');
const notWarned = async (p) => assert(await p.locator('#save-warn').count() === 0, '知らせが残っている');
async function answerOne(p) { await p.click('.choice-btn >> nth=0'); await p.waitForSelector('.explanation'); }
async function nextOne(p) { await p.click('#nextBtn'); await p.waitForSelector('.choice-btn:not([disabled])'); }
async function download(p, sel) {
  const [d] = await Promise.all([p.waitForEvent('download'), p.click(sel)]);
  return JSON.parse(fs.readFileSync(await d.path(), 'utf8'));
}

async function main() {
  await new Promise((r) => server.listen(0, r));
  URL0 = `http://localhost:${server.address().port}/index.html`;
  browser = await playwright[ENGINE].launch();

  await test('途中で保存に失敗: ホームでも知らせ続け、書き出しに未保存の解答が入り、やり直して保存できる', async (p) => {
    await p.click('.seg-btn >> text=5問'); await answerOne(p);
    await fail(p, true); await nextOne(p); await answerOne(p); await warned(p);
    await p.click('.back-btn'); await warned(p);
    await p.click('.ch-card:not(.empty) >> nth=0'); await p.click('.back-btn'); await warned(p);
    const file = await download(p, 'button:has-text("書き出し（エクスポート）")');
    assert(Object.keys(JSON.parse(file.himq_v8_q)).length === 2, '書き出しに未保存の解答がない');
    await p.click('#save-retry'); await warned(p); // まだ失敗する
    await fail(p, false); await p.click('#save-retry'); await notWarned(p);
    await p.reload(); await p.waitForSelector('.today');
    assert(await answered(p) === 2, '保存されていない');
  });

  await test('最初から書けないが読める: これまでの記録を 0 件に見せない', async (p) => {
    await p.click('.seg-btn >> text=5問'); await answerOne(p); await p.click('.back-btn');
    await p.evaluate(() => sessionStorage.setItem('himfail', '1'));
    await p.reload(); await p.waitForSelector('.today');
    assert((await p.locator('.tiles .tile-num').first().innerText()) === '1', '解いた問題が 1 になっていない');
    assert(/保存できません/.test(await text(p)), '保存できないことを知らせていない');
    await p.click('.seg-btn >> text=5問'); await answerOne(p); await warned(p);
    assert(await answered(p) === 1, 'records');
  });

  await test('localStorage に触れない: 解答画面でも知らせ、「保存しました」と言わない', async (p) => {
    await p.evaluate(() => sessionStorage.setItem('himnoaccess', '1'));
    await p.reload(); await p.waitForSelector('.today');
    await p.click('.seg-btn >> text=5問'); await answerOne(p); await warned(p);
    await p.click('.back-btn');
    await p.click('button.btn-accent:has-text("模擬試験")'); await p.click('.modal-opt:has-text("全範囲 50問")');
    await p.click('.choice-btn >> nth=0'); await p.click('.back-btn');
    assert(!p.dialogs.some((d) => /保存しました/.test(d)), '保存していないのに「保存しました」');
  });

  await test('採点の保存に失敗: 途中の保存を消さず、やり直すと結果が残る', async (p) => {
    await p.click('button.btn-accent:has-text("模擬試験")'); await p.click('.modal-opt:has-text("全範囲 50問")');
    await p.click('.choice-btn >> nth=0'); await p.click('#nextBtn'); await p.click('.choice-btn >> nth=1');
    await fail(p, true);
    await p.click('.pal-open'); await p.click('.modal-opt.primary'); await p.waitForSelector('.result-score');
    await warned(p);
    assert(await stored(p, 'himq_v8_session'), '解答の入った途中の保存が消えた');
    await p.click('.back-btn'); await warned(p);
    assert(!(await p.locator('#sess-row').count()), '採点済みの試験が「前回の続き」に出る');
    await fail(p, false); await p.click('#save-retry'); await notWarned(p);
    await p.reload(); await p.waitForSelector('.today');
    assert((await stored(p, 'himq_v8_exams')).length === 1 && await answered(p) === 2, '結果が保存されていない');
    assert(!(await stored(p, 'himq_v8_session')), '途中の保存が残っている');
  });

  await test('ブックマーク・試験日の保存に失敗したら知らせ、あとで保存される', async (p) => {
    await p.click('.seg-btn >> text=5問'); await fail(p, true); await p.click('.bookmark-btn'); await warned(p);
    await p.click('.back-btn');
    await p.fill('#examDate', '2027-02-14'); await warned(p);
    await fail(p, false); await answerOrRetry(p);
    await p.reload(); await p.waitForSelector('.today');
    assert((await stored(p, 'himq_v8_bm')).length === 1, 'bookmark');
    assert((await stored(p, 'himq_v8_meta')).examDate === '2027-02-14', 'examDate');
  });
  async function answerOrRetry(p) { await p.click('#save-retry'); await notWarned(p); }

  await test('読み込みの途中で書けなくなる: 記録を消さず、「変わっていません」と偽らない', async (p) => {
    await p.click('.seg-btn >> text=5問'); await answerOne(p); await p.click('.back-btn');
    const file = await download(p, 'button:has-text("書き出し（エクスポート）")');
    // 控えの 1 回だけ書けて、そのあとは書けない
    await p.evaluate(() => { const s = Storage.prototype.setItem; let n = 0; Storage.prototype.setItem = function (k, v) { if (++n > 1) throw new DOMException('full', 'QuotaExceededError'); return s.call(this, k, v); }; });
    await p.setInputFiles('#import-file', { name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(file)) });
    await p.waitForTimeout(300);
    assert(p.dialogs.some((d) => /読み込めませんでした|取り込/.test(d)), '失敗を知らせていない');
    assert(await answered(p) === 1, '記録が消えた');
    assert(!/読み込みました/.test(await text(p)), '成功の表示が出た');
  });

  await test('初期化: 控えが書けないときは消さない', async (p) => {
    await p.click('.seg-btn >> text=5問'); await answerOne(p); await p.click('.back-btn');
    await fail(p, true); await p.click('.data-btn.danger');
    assert(await answered(p) === 1, '記録が消えた');
    assert(p.dialogs.some((d) => /中止/.test(d)), '中止を知らせていない');
  });

  await test('旧版の記録の引き継ぎが途中で失敗したら、済みにしない', async (p) => {
    await p.evaluate(() => { localStorage.clear(); localStorage.setItem('himq_wrong', JSON.stringify([{ chId: 9, qIdx: 0 }])); });
    await p.addInitScript(() => {
      if (sessionStorage.getItem('once')) return; sessionStorage.setItem('once', '1');
      const s = Storage.prototype.setItem;
      Storage.prototype.setItem = function (k, v) { if (k === 'himq_v8_q') throw new DOMException('full', 'QuotaExceededError'); return s.call(this, k, v); };
    });
    await p.reload(); await p.waitForSelector('.today');
    assert(!((await stored(p, 'himq_v8_meta')) || {}).schema, '引き継ぎ済みになった');
    await p.reload(); await p.waitForSelector('.today');
    assert(await answered(p) === 1, '引き継がれていない');
  });

  await test('壊れた途中の保存を、控えずに上書きしない', async (p) => {
    await p.evaluate(() => localStorage.setItem('himq_v8_mock', '{"ids":["a"'));
    await p.reload(); await p.waitForSelector('.today');
    assert(JSON.stringify(await stored(p, 'himq_backup_broken') || '').includes('himq_v8_mock'), '控えがない');
  });

  await test('2つのタブ: 片方が保存に失敗している間に他方が解いても、どちらも残る', async (p) => {
    const b = await p.context().newPage(); await b.addInitScript(INIT); await b.goto(URL0); await b.waitForSelector('.today');
    await fail(p, true);
    await p.click('.seg-btn >> text=5問'); await answerOne(p); await warned(p);
    await b.click('.ch-card:not(.empty) >> nth=1'); await b.click('text=この科目を演習'); await b.click('.modal-opt >> nth=0'); await answerOne(b);
    await p.waitForFunction(() => Object.keys(JSON.parse(localStorage.getItem('himq_v8_q') || '{}')).length === 1, null, { timeout: 5000 }); // もう片方の記録が届くのを待つ（届くまでの時間はブラウザによる）
    await fail(p, false);
    await p.click('#save-retry'); await notWarned(p);
    assert(await answered(p) === 2, '片方の記録が消えた: ' + await answered(p));
  });

  await test('読み込んだファイルの値が、画面で命令として動かない', async (p) => {
    const evil = '<img src=x onerror="window.__x=1">', id = "');window.__y=1;//";
    const file = {
      himq_v8_meta: JSON.stringify({ schema: 8, migratedFrom: 'v2', report: { wrong: { mapped: evil, inactive: 0 }, bookmarks: { mapped: 0, inactive: 0 } } }), himq_v8_q: '{}',
      himq_v8_legacy: JSON.stringify({ chapters: { 1: { correct: evil, total: 1 } }, chapterNames: { 1: evil } }),
      himq_v8_exams: JSON.stringify([{ at: 1, title: evil, pct: 1, correct: 1, total: 1, items: [[id, 0, 0]], perSubject: { [id]: [0, 1] } }]),
    };
    await p.setInputFiles('#import-file', { name: 'a.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(file)) });
    await p.waitForSelector('details.record'); await p.click('details.record summary'); await p.click('.hist button >> text=結果');
    for (const sel of ['.subj-table button', 'button:has-text("間違えた問題を解き直す")']) if (await p.locator(sel).count()) await p.locator(sel).first().click();
    await p.waitForTimeout(200);
    assert(await p.evaluate(() => !window.__x && !window.__y), '命令が動いた');
  });

  // 一部のキーだけ書けないまま採点 → 開き直して続きから採点しても、1 回だけ数える
  const failKeys = (p, keys) => p.evaluate((ks) => { const s = Storage.prototype.setItem; window.__set = window.__set || s; Storage.prototype.setItem = function (k, v) { if (ks.includes(k)) throw new DOMException('full', 'QuotaExceededError'); return window.__set.call(this, k, v); }; }, keys);
  const counts = (p) => p.evaluate(() => { const g = (k) => JSON.parse(localStorage.getItem(k)); return { n: Object.values(g('himq_v8_q') || {}).reduce((a, r) => a + r.n, 0), log: (g('himq_v8_log') || []).length, exams: (g('himq_v8_exams') || []).length }; });
  async function answerExam(p, n) {
    await p.click('button.btn-accent:has-text("模擬試験")'); await p.click('.modal-opt:has-text("全範囲 50問")');
    for (let i = 0; i < n; i++) { await p.click('.choice-btn >> nth=0'); if (i < n - 1) await p.click('#nextBtn'); }
  }
  const grade = async (p) => { await p.click('.pal-open'); await p.click('.modal-opt.primary'); await p.waitForSelector('.result-score'); };
  for (const keys of [['himq_v8_exams'], ['himq_v8_log', 'himq_v8_exams'], ['himq_v8_q']]) {
    await test(`採点をやり直しても二重に数えない（書けない: ${keys.join(', ')}）`, async (p) => {
      await answerExam(p, 4); await failKeys(p, keys); await grade(p);
      await p.reload(); await p.waitForSelector('.today');
      await p.click('#sess-row >> text=再開'); if (!(await p.locator('.result-score').count())) await grade(p);
      await p.waitForSelector('.result-score');
      const c = await counts(p);
      assert(c.n === 4 && c.log === 4 && c.exams === 1, JSON.stringify(c));
    });
  }
  await test('2つのタブ: 片方が保存に失敗して採点し、他方も採点してから、やり直しても 1 回', async (p) => {
    await answerExam(p, 4);
    const b = await p.context().newPage(); b.on('dialog', (d) => d.accept().catch(() => {})); await b.addInitScript(INIT); await b.goto(URL0); await b.waitForSelector('.today');
    await b.click('#sess-row >> text=再開');
    await failKeys(p, ['himq_v8_exams', 'himq_v8_q', 'himq_v8_log']); await grade(p);
    await grade(b);
    await p.evaluate(() => { Storage.prototype.setItem = window.__set; }); await p.click('#save-retry'); await notWarned(p);
    const c = await counts(p);
    assert(c.n === 4 && c.log === 4 && c.exams === 1, JSON.stringify(c));
  });

  await test('法令の改正の日を過ぎた問題は出題から外し、数を示す。ブックマークからは見られる', async (p) => {
    const dated = JSON.parse(fs.readFileSync(path.join(ROOT, 'bank', 'review-due.json'), 'utf8')).items.filter((x) => x.date <= '2027-04-02').map((x) => x.id);
    const due = await p.evaluate((l) => window.HIMQ_BANK.questions.filter((q) => l.includes(q.id) && !q.off).length, dated); // 設定で止めている問題は、この数に入らない
    const all = Number((await p.locator('.subtitle').innerText()).match(/(\d+)問/)[1]);
    await p.clock.setFixedTime(new Date(2027, 3, 2, 12, 0)); await p.reload(); await p.waitForSelector('.today');
    assert(due >= 6 && new RegExp(`${due}問は、出題していません`).test(await p.locator('.held-note').innerText()), '知らせがない: ' + due);
    assert(new RegExp(`${all - due}問`).test(await p.locator('.subtitle').innerText()), '分母: ' + await p.locator('.subtitle').innerText());
    await p.evaluate(() => window.HQ.practiceIds('s01-0014,s06-0052'));
    assert(await p.evaluate(() => window.HQ._state().ids.join()) === 's06-0052', '解き直しに出る');
    await p.evaluate(() => { window.HQ._S.toggleBookmark('s01-0014'); window.HQ.home(); });
    await p.click('button:has-text("ブックマーク")'); await answerOne(p);
    assert(await p.locator('.law-note').count() === 1, '改正の知らせがない');
  });

  await browser.close(); server.close();
  for (const [ok, name, err] of results) console.log((ok ? 'ok   ' : 'NG   ') + name + (err ? '\n       ' + err : ''));
  console.log(`\n[${ENGINE}] ${results.filter((r) => r[0]).length}/${results.length} passed`);
  process.exit(results.every((r) => r[0]) ? 0 : 1);
}
main();
