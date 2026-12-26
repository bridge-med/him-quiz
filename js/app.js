/* HIM Quiz v8 — 画面。ロジックは js/core.js（HQCore）、問題は data/bank.js（HIMQ_BANK）。 */
(function () {
  'use strict';
  var C = window.HQCore, BANK = window.HIMQ_BANK;
  var app = document.getElementById('app');
  var bnav = document.getElementById('bottomNav'), prevBtn = document.getElementById('prevBtn'), nextBtn = document.getElementById('nextBtn'), navCenter = document.getElementById('navCenter');

  // ---------- 保存先 ----------
  // 触るだけで例外になる（ブラウザの設定）ときはメモリで動かす。読めるが書けないとき（容量不足など）は本物を使い、
  // これまでの記録を見せたまま、書けないことを知らせる
  var storageOk = true, writable = true, ls;
  try { ls = window.localStorage; ls.getItem('himq_v8_meta'); } catch (e) { storageOk = false; }
  function probe() { try { ls.setItem('himq__probe', '1'); ls.removeItem('himq__probe'); return true; } catch (e) { return false; } }
  if (storageOk) writable = probe();
  else {
    var mem = {};
    ls = { getItem: function (k) { return Object.prototype.hasOwnProperty.call(mem, k) ? mem[k] : null; }, setItem: function (k, v) { mem[k] = String(v); }, removeItem: function (k) { delete mem[k]; }, key: function (i) { return Object.keys(mem)[i] || null; }, get length() { return Object.keys(mem).length; } };
  }
  var store = new C.Store(ls);
  var migration = C.migrate(store, BANK);
  var S = new C.State(store, BANK);

  var SUBJ = {}; BANK.subjects.forEach(function (s) { SUBJ[s.id] = s; });
  var CASES = {}; (BANK.cases || []).forEach(function (c) { CASES[c.id] = c; });
  var BY = S.byId;
  // 出題に使う問題（法令の改正の日を過ぎて未対応のものと、設定で止めたものを除く）。開いたまま日付が変わっても追いつくよう、日ごとに作り直す
  var liveDay = '', liveBank = null;
  function live() { var d = C.dayKey(Date.now()); if (d !== liveDay) { liveDay = d; liveBank = C.activeBank(BANK); } return liveBank; }
  function askable() { return live().questions; }
  function pro() { return C.proQuestions(live()); }
  function held(sid) { return BANK.questions.filter(function (q) { return !q.off && C.expired(q) && (!sid || q.subject === sid); }).length; }
  // 設定で止めた問題のうち、解いた記録があるもの。問題数の表示が減った理由を、当てはまる人にだけ示す
  function offSeen(only) { return BANK.questions.filter(function (q) { var r = q.off && S.rec(q.id); return r && r.n > 0 && (!only || r[only]); }).length; }
  function heldNote(n) { return n ? '<p class="held-note">法令の改正の日を過ぎ、内容をまだ直していない ' + n + '問は、出題していません。ブックマークと過去の模擬試験の結果からは見られます。</p>' : ''; }
  var LABELS = ['A', 'B', 'C', 'D', 'E'];
  var FORMAT = BANK.formats || {}, DIFF = BANK.difficulties || {};

  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function pct(x) { return x === null || x === undefined ? '—' : Math.round(x * 100) + '%'; }
  function subjLabel(s) { return s.course === '専門' ? '第' + s.no + '科目' : '基礎課程'; }
  function qsOf(filter) { return askable().filter(filter); }
  // 途中の保存は2枠。240問の模擬試験（中断中は時間を止める）は専用の枠に置き、ほかの演習を始めても消えない
  function isMock(st) { return !!(st && st.exam && st.exam.pausable); }
  function sessionKey(st) { return isMock(st) ? C.KEYS.mock : C.KEYS.session; }
  // 採点は画面に出たが記録を書けていない試験。書けるまで途中の保存は消さず、続きとしても出さない
  var graded = null, sessionUnsaved = false, saveNote = '';
  function savedSession(key) { var s = store.get(key || C.KEYS.session, null); return C.sessionOk(s) && !(graded && C.sameMock(s, graded.exam)) ? s : null; }
  // 途中の保存のうち、いまも出題している問題と、その中で答えた数。公開を終えた問題は、続きに出ないので数えない
  function left(s) {
    var ids = s.ids.filter(function (id) { return BY[id] && !BY[id].off; }), a = s.answers || {}, off = s.ids.filter(function (id) { return BY[id] && BY[id].off; }).length;
    return { ids: ids, n: ids.filter(function (id) { return a[id] !== undefined; }).length, off: off, note: off ? '。公開を終えた ' + off + '問を除く' : '' };
  }
  // 途中の保存が、いまこの画面で解いているものか
  function sameSession(saved, st) { return !!saved && (st.exam ? C.sameMock(saved, st.exam) : !saved.exam && saved.mode !== 'review' && saved.sid === st.sid); }
  function sessionData(now) { return { sid: state.sid, mode: state.mode, title: state.title, ids: state.ids, idx: state.idx, answers: state.answers, conf: state.conf, snap: state.snap || null, exam: state.exam || null, at: now }; }
  function putSession(now) {
    var had = state.exam && state.exam.saved;
    if (state.exam) state.exam.saved = 1;
    var ok = store.set(sessionKey(state), sessionData(now));
    sessionUnsaved = !ok;
    if (ok) { state.saved = 1; state.at = now; } else if (state.exam && !had) delete state.exam.saved;
    return ok;
  }
  // passive: 画面を閉じるときなどの自動の保存。別のタブが進めた途中の保存を、古い内容で上書きしない
  function saveSession(passive) {
    if (!(state && (state.screen === 'quiz' || state.screen === 'exam'))) return;
    if (state.mode === 'review') return; // 結果の見直しは保存しない（途中の模擬試験の保存を消さないため）
    var now = Date.now(), saved = savedSession(sessionKey(state)), same = sameSession(saved, state);
    if (state.exam ? state.exam.saved : state.saved) {
      // 別のタブで採点・破棄された後に、古いタブの保存で途中保存を復活させない。別のタブの途中の模擬試験も消さない
      if (!same && (state.exam || passive || (saved && saved.exam && Object.keys(saved.answers || {}).length))) return false;
      if (same && passive && (saved.at || 0) > (state.at || 0)) return true;
    }
    if (isMock(state) && state.screen === 'exam') C.examCheckpoint(state.exam, now, true);
    return putSession(now);
  }
  // 模擬試験が、別のタブで採点・破棄されていたら、このタブの試験を終える（採点も保存もしない）
  function mockGone() {
    if (!(state.exam && state.screen === 'exam' && state.exam.saved)) return false;
    if (sameSession(savedSession(sessionKey(state)), state)) return false;
    stopTimer(); closeModal();
    alert('この模擬試験は、別のタブまたはウィンドウで採点または破棄されています。この画面の試験は終了します。');
    banner('別のタブで終了した模擬試験の画面を閉じました。結果は「学習の記録」で確認できます。');
    renderHome();
    return true;
  }
  function clearSession() { sessionUnsaved = false; if (sameSession(savedSession(sessionKey(state)), state)) store.remove(sessionKey(state)); }
  // ---------- 保存できていないことの知らせ ----------
  function unsaved() { return S.unsaved() || sessionUnsaved; }
  // 保存できていない間は、どの画面にも出し続ける。保存できたら消える
  function saveWarn() {
    var note = saveNote; saveNote = '';
    var exportBtn = '<button class="link-btn" onclick="HQ.exportNow()">いまの記録を書き出す</button>';
    if (!storageOk) return '<div class="banner warn" id="save-warn">この端末では学習データを保存できません（ブラウザの設定など）。このタブを閉じると記録は消えます。' + exportBtn + '</div>';
    if (!unsaved()) return note ? '<div class="banner" role="status">' + esc(note) + '</div>' : '';
    return '<div class="banner warn" id="save-warn" role="alert">' + (note ? esc(note) : '端末の空きが足りないなどの理由で、保存できていない内容があります。') + 'このまま閉じると、その分は消えます。<button class="link-btn" id="save-retry" onclick="HQ.retrySave()">もう一度保存する</button>' + exportBtn + '</div>';
  }
  // 保存できるようになっていれば、書けていない分を書く
  function flushSaves() {
    if (!unsaved() && !graded) return;
    if (!probe()) return;
    writable = true;
    if (!S.flush()) return;
    if (graded) { var s = store.get(graded.key, null); if (s && C.sameMock(s, graded.exam)) store.remove(graded.key); graded = null; }
    if (state.screen === 'quiz' || state.screen === 'exam') saveSession(); else sessionUnsaved = false;
  }
  function retrySave() {
    flushSaves();
    saveNote = unsaved() ? 'まだ保存できません。端末の空きを作ってから、もう一度お試しください。' : '保存しました。';
    rerender();
  }
  var bannerMsg = null;
  function banner(m) { bannerMsg = m; }
  function rerender() {
    if (state.screen === 'quiz') renderQuiz();
    else if (state.screen === 'exam') renderExam();
    else if (state.screen === 'examResult') renderExamResults(state.result);
    else if (state.screen === 'result') renderResults();
    else if (state.screen === 'subject') openSubject(state.subject);
    else renderHome();
  }

  // ---------- モーダル（開いたら中へフォーカス、Esc で閉じる、Tab は中で回す、閉じたら元へ戻す） ----------
  var modalFrom = null;
  function openModal(html) {
    closeModal();
    modalFrom = document.activeElement;
    var div = document.createElement('div'); div.id = 'modal-root'; div.innerHTML = html; document.body.appendChild(div);
    var dlg = div.querySelector('.modal'), h3 = div.querySelector('h3');
    if (h3) { h3.id = 'modal-h'; dlg.setAttribute('aria-labelledby', 'modal-h'); }
    dlg.tabIndex = -1; dlg.focus({ preventScroll: true });
  }
  document.addEventListener('keydown', function (e) {
    var root = document.getElementById('modal-root'); if (!root) return;
    if (e.key === 'Escape') { e.preventDefault(); return closeModal(); }
    if (e.key !== 'Tab') return;
    var f = root.querySelectorAll('button, a[href], input'); if (!f.length) return;
    var first = f[0], last = f[f.length - 1], a = document.activeElement;
    if (e.shiftKey && (a === first || !root.contains(a) || a.classList.contains('modal'))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (a === last || !root.contains(a))) { e.preventDefault(); first.focus(); }
  });
  function focusOn(sel) { var el = app.querySelector(sel); if (el) el.focus({ preventScroll: true }); }

  var state = { screen: 'home' };
  window.addEventListener('beforeunload', function (e) {
    saveSession(true);
    if (unsaved() || (!storageOk && S.log.length)) { e.preventDefault(); e.returnValue = ''; } // 保存できていないまま離れる前に確かめる
  });
  // 開いたまま日付をまたいだら、ホームの「今日やること」を作り直す
  var shownDay = '';
  document.addEventListener('visibilitychange', function () { if (!document.hidden && state.screen === 'home' && !document.getElementById('modal-root') && shownDay !== C.dayKey(Date.now())) renderHome(); });
  window.addEventListener('pagehide', function () { saveSession(true); }); // iOS は beforeunload が来ないことがある

  // 別のタブで記録が変わったら読み直す。同じ演習・試験を開いているときは、向こうで解いた分も取り込む
  window.addEventListener('storage', function (e) {
    if (e.key !== null && String(e.key).indexOf('himq_v8_') !== 0) return;
    S.sync();
    if (document.getElementById('modal-root')) return;
    if (state.screen === 'home') { var rec = app.querySelector('details.record'), open = rec && rec.open; renderHome(); if (open) app.querySelector('details.record').open = true; return; }
    if (state.screen !== 'quiz' && state.screen !== 'exam' || state.mode === 'review' || (e.key !== null && e.key !== sessionKey(state))) return;
    var saved = savedSession(sessionKey(state));
    if (!sameSession(saved, state) || (saved.at || 0) <= (state.at || 0)) return;
    ['answers', 'conf', 'snap'].forEach(function (k) { state[k] = Object.assign(state[k] || {}, saved[k] || {}); });
    if (state.exam) Object.assign(state.exam.flags, saved.exam.flags);
    state.at = saved.at;
    if (state.screen === 'exam') renderExam(); else renderQuiz();
  });

  // ================= ホーム =================
  function renderHome() {
    stopTimer();
    state = { screen: 'home' };
    bnav.classList.add('hidden');
    S.sync(); flushSaves();
    var now = Date.now(); shownDay = C.dayKey(now);
    var PRO = pro();
    var st = S.stats(PRO, now);
    var recent = S.recentAccuracy(50);
    var plan = S.plan(PRO, now);
    var sched = S.reviewSchedule(askable(), now, true), wrongSched = S.reviewSchedule(askable(), now), wrongN = wrongSched.total;
    var bmN = bookmarks().length;
    var h = '<header class="home-head"><h1>診療情報管理士 模擬問題集</h1><p class="subtitle">通信教育 専門課程の科目試験に向けた ' + PRO.length + '問' + (askable().length > PRO.length ? '（ほかに基礎課程の参考 ' + (askable().length - PRO.length) + '問）' : '') + '</p>' + heldNote(held()) + '</header>';
    h += saveWarn();
    if (storageOk && !writable && !unsaved()) h += '<div class="banner warn" id="ro-banner">いまは端末に保存できません（空きが足りないなど）。これまでの記録は読めています。このまま解いた分は、保存できるようになるまで残りません。</div>';
    if (migration.reason === 'no-space') h += '<div class="banner warn">旧版の学習データの引き継ぎが、端末に保存できず終わっていません。旧版の記録は残っています。空きを作ってから、このページを再読み込みしてください。</div>';
    if (S.broken && S.broken.length) h += '<div class="banner warn" id="broken-banner">端末に保存された記録の一部が読めませんでした。元の内容は消さずに控えてあり、「書き出し」のファイルにも入ります。以前に書き出したファイルがあれば、下の「読み込み」で戻せます。</div>';
    if (bannerMsg) { h += '<div class="banner warn" role="status">' + esc(bannerMsg) + '</div>'; bannerMsg = null; }
    if (migration.migrated && S.meta && S.meta.report && !S.meta.reportSeen) {
      var rp = S.meta.report;
      h += '<div class="banner">旧版の学習データを引き継ぎました。間違えた問題 ' + Number(rp.wrong.mapped) + '件・ブックマーク ' + Number(rp.bookmarks.mapped) + '件を新しい問題IDに移しました' + (rp.wrong.inactive + rp.bookmarks.inactive ? '（監査で公開を止めた問題 ' + (Number(rp.wrong.inactive) + Number(rp.bookmarks.inactive)) + '件は除外）' : '') + (offSeen('lw') ? '（間違えた問題のうち ' + offSeen('lw') + '件は、いまは出題していません）' : '') + '。移行前のデータは「バックアップから復元」で戻せます。 <button class="link-btn" onclick="HQ.dismissReport()">閉じる</button></div>';
    }
    // ---- 今日やること ----
    var dueN = sched.due, dueW = wrongSched.due;
    var weak = S.weakSubtopics(askable(), 3);
    h += '<section class="today" aria-labelledby="today-h"><h2 id="today-h">今日やること</h2>';
    var sess = savedSession();
    if (sess && now - (sess.at || 0) < 14 * C.DAY) {
      h += row('前回の続き', esc(sess.title) + '（' + left(sess).n + '/' + left(sess).ids.length + '問）' + left(sess).note + (sess.exam ? '。時間は進んでいます' : ''), '<button class="link-btn" onclick="HQ.resume()">再開</button><button class="link-btn quiet" onclick="HQ.discardSession()">破棄</button>', 'sess-row');
    }
    var mk = savedSession(C.KEYS.mock);
    if (mk && mk.exam) {
      h += row('中断中の模擬試験', '解答 ' + left(mk).n + '/' + left(mk).ids.length + '問' + left(mk).note + ' ・ 残り ' + fmtTime(Math.round(C.examRemainingMs(mk.exam, mk.at || now) / 1000)), '<button class="link-btn" onclick="HQ.resume(\'mock\')">再開</button><button class="link-btn quiet" onclick="HQ.discardSession(\'mock\')">破棄</button>', 'mock-banner');
    }
    if (st.seen || dueN) {
      h += row('復習', (dueN ? '復習の日が来た問題 ' + dueN + '問' + (dueW && dueW < dueN ? '（誤答 ' + dueW + '問 ・ ほかの確認 ' + (dueN - dueW) + '問）' : dueW ? '（すべて誤答）' : '') : '今日の分はありません') + (sched.tomorrow ? '。明日は ' + sched.tomorrow + '問' : ''), dueN ? '<button class="link-btn" onclick="HQ.startDue()">' + (dueN > 10 ? '10問だけ解く' : '解く') + '</button>' : '', 'due-row');
      h += weak.length
        ? row('弱い単元', esc(weak[0].subtopic) + '（直近 ' + weak[0].rn + '回中 ' + weak[0].rc + '回正答）', '<button class="link-btn" onclick="' + subtopicCall(weak[0].subject, weak[0].subtopic) + '">解く</button>', 'weak-row')
        : row('弱い単元', '同じ単元を' + C.MIN_UNIT + '問以上解くと、ここに出します', '', 'weak-row');
    } else h += '<p class="today-first">まずは10問から。解いた結果をもとに、復習する問題と弱い単元をここに出します。</p>';
    var todayN = !st.seen ? 10 : Math.max(10, Math.min(40, Math.min(plan.perDay || 10, 20) + Math.min(dueN, 20)));
    h += '<button class="btn btn-primary" onclick="HQ.startToday(' + todayN + ')">今日の学習を始める（' + todayN + '問）</button>';
    h += '<p class="today-note">' + (st.seen || dueN ? mixText(S.sessionMix(studied(), todayN, now)) : '') + '途中でやめても、続きから再開できます。</p>';
    h += '<div class="seg"><span class="seg-label">短く解く</span><button class="seg-btn" onclick="HQ.startSkima(5)">5問</button><button class="seg-btn" onclick="HQ.startSkima(10)">10問</button><button class="seg-btn" onclick="HQ.startSkima(20)">20問</button></div>';
    h += '</section>';
    // ---- 選んで解く ----
    h += '<h2 class="sec-h">選んで解く</h2><div class="top-actions"><button class="btn btn-accent" onclick="HQ.examMenu()">模擬試験</button><div class="two-col">';
    h += '<button class="btn btn-secondary" onclick="HQ.startWrong()">誤答の復習' + (wrongN ? '<span class="count">' + wrongN + '</span>' : '') + '</button>';
    h += '<button class="btn btn-secondary" onclick="HQ.startWeak()">弱点集中</button>';
    h += '<button class="btn btn-secondary" onclick="HQ.startBookmarks()">ブックマーク' + (bmN ? '<span class="count">' + bmN + '</span>' : '') + '</button>';
    h += '<button class="btn btn-secondary" onclick="HQ.startRandom()">全科目ランダム</button></div>';
    h += '<details class="how"><summary>復習のしくみ</summary><ul><li>間違えた問題は、その日のうちから復習に出ます。正答すると、次は翌日です。</li><li>別の日にもう一度正答すると、誤答リストから外れます。</li><li>その後は 3日、7日、14日、30日と間隔を空けて確かめます。間違えると最初に戻ります。</li><li>「迷った」「勘」を付けた問題は、正答でも翌日が復習の日になります。</li><li>復習の日は「その日から出る」という意味です。溜まっているときは、誤答を日の早い順に出し、5問に1問ほど、習熟した問題の確認を混ぜます。残りは次の回に回るので、間隔が予定より延びることがあります。</li></ul></details>';
    h += '</div>';
    // 科目
    h += '<h2 class="sec-h">専門課程 12科目</h2>' + (BANK.subjects.some(function (s) { var n = S.stats(qsOf(function (q) { return q.subject === s.id; })).seen; return n > 0 && n < C.MIN_SUBJECT; }) ? '<p class="grid-note">正答率は、' + C.MIN_SUBJECT + '問以上解いた科目に出します。</p>' : '') + '<div class="chapter-grid">';
    BANK.subjects.filter(function (s) { return s.course === '専門'; }).forEach(function (s) { h += subjectCard(s); });
    h += '</div>';
    var basics = BANK.subjects.filter(function (s) { return s.course !== '専門' && askable().some(function (q) { return q.subject === s.id; }); });
    if (basics.length) {
      h += '<h2 class="sec-h">基礎課程（参考）</h2><div class="chapter-grid">';
      basics.forEach(function (s) { h += subjectCard(s); });
      h += '</div>';
    }
    // 記録
    h += '<h2 class="sec-h">学習の記録</h2><div class="tiles tiles-3">';
    h += tile(st.seen, '解いた問題', '全' + st.total + '問');
    h += tile(st.mastered, '習熟', '別の2日に正答');
    h += tile(recent && recent.n >= C.MIN_SUBJECT ? pct(recent.acc) : '—', '直近の正答率', recent && recent.n >= C.MIN_SUBJECT ? '直近' + recent.n + '回' : C.MIN_SUBJECT + '回から表示');
    h += '</div>';
    if (offSeen()) h += '<p class="held-note" id="off-note">これまでに解いた問題のうち ' + offSeen() + '問は、作ったときの出典の記録が残っていないため、公開を終えました。「解いた問題」と「習熟」には数えていませんが、解いた記録と過去の模擬試験の点数は残っています。</p>';
    h += '<details class="record"><summary>模試の結果・誤答の傾向・学習した日</summary>' + recordHtml() + '</details>';
    // 試験日と1日の目安
    h += '<div class="plan-row"><label>試験日 <input type="date" id="examDate" value="' + esc(plan.examDate || '') + '" onchange="HQ.setExamDate(this.value)"></label>';
    if (plan.days !== null && plan.days > 0) h += '<span class="plan-text">試験まで <strong>' + plan.days + '日</strong>。' + (plan.perDay > 40 ? '全問を回りきる必要はありません。弱い単元と模擬試験で落とした単元を先にすると、時間を使う先を絞れます。' : '未習熟の ' + plan.unmastered + '問を均等に割ると、1日あたり <strong>' + plan.perDay + '問</strong> です。') + '</span>';
    else if (plan.days !== null) h += '<span class="plan-text">試験日を過ぎています。新しい日付を入れると目安を出します。</span>';
    else h += '<span class="plan-text">入れると、残りの問題数から1日の目安を出します（任意）。</span>';
    h += '</div>';
    // データ
    h += '<div class="data-area"><h2 class="data-h">学習データの管理</h2><div class="data-btns">';
    h += '<button class="data-btn" onclick="HQ.exportData()">書き出し（エクスポート）</button>';
    h += '<button class="data-btn" onclick="document.getElementById(\'import-file\').click()">読み込み（インポート）</button>';
    h += '<input type="file" id="import-file" class="import-input" accept=".json,application/json" aria-label="学習データのファイル" onchange="HQ.importData(event)">';
    h += '<button class="data-btn" onclick="HQ.restoreMenu()">バックアップから復元</button>';
    h += '<button class="data-btn danger" onclick="HQ.resetAll()">全リセット</button>';
    h += '</div><p class="data-note">記録はこの端末のブラウザにだけ保存され、外へは送りません。ブラウザのデータを消すと記録も消えます。iPhone・iPad・Mac の Safari では、7日ほど開かないと消えることがあります。機種変更の前や、しばらく休む前に書き出してください。旧版の書き出しファイルも読み込めます。</p></div>';
    h += '<div class="disclaimer"><p>日本病院会の公式教材・公式サービスではありません。各問に根拠資料（法令、厚生労働省や学会などの公開資料）と基準時点を示しています。作問と点検には AI を使っており、専門家の監修は受けていません。気になる問題は、解説の根拠資料で確かめてください。</p>';
    h += '<p>ICD の問題のうち、根拠資料に版が書かれているものには、その版を示しています。統計法に基づく「疾病、傷害及び死因の統計分類」は、2026年12月31日まで ICD-10（2013年版）準拠、2027年1月1日から ICD-11（2023年版）準拠です（令和8年1月19日総務省告示第11号。この告示の分類表により難い場合は、当分の間、従前の例によることができます）。科目試験・認定試験がどちらの版で出題されるかは、未確認です。第20回認定試験（2027年2月14日）の実施要項には、診療情報管理士テキストを中心に出題するとあり、ICD の版の記載はありません。お使いのテキストの版と、日本病院会の案内で確かめてください。出典: <a href="https://www.mhlw.go.jp/stf/toukei/goriyou/sippei.html" target="_blank" rel="noopener">厚生労働省「疾病、傷害及び死因の統計分類（ICD-11準拠）」</a>（2026年12月24日確認）</p>';
    h += '<p>問題バンク ' + esc(BANK.version) + '</p></div>';
    app.innerHTML = h;
  }
  // 今日の学習の内訳。溜まった復習がこの回に収まらないときは、残りを隠さずに言う
  function mixText(m) {
    var parts = [];
    if (m.review) parts.push('復習 ' + m.review + '問');
    if (m.fresh) parts.push('まだ解いていない ' + m.fresh + '問');
    if (m.again) parts.push('復習の日の前の ' + m.again + '問');
    return parts.join('と、') + (parts.length > 1 ? 'を混ぜて出します。' : 'を出します。') + (m.due > m.review ? '残りの復習 ' + (m.due - m.review) + '問は、誤答を先に、次の回から出します。' : '');
  }
  function row(label, text, actions, id) { return '<div class="today-row"' + (id ? ' id="' + id + '"' : '') + '><div class="tr-main"><span class="tr-label">' + label + '</span><span class="tr-text">' + text + '</span></div>' + (actions ? '<span class="banner-actions">' + actions + '</span>' : '') + '</div>'; }
  function subtopicCall(sid, name) { return 'HQ.startSubtopic(\'' + sid + '\',' + esc(JSON.stringify(name)) + ')'; }
  function tile(num, label, sub) { return '<div class="tile"><div class="tile-num">' + esc(num) + '</div><div class="tile-label">' + esc(label) + '</div>' + (sub ? '<div class="tile-sub">' + esc(sub) + '</div>' : '') + '</div>'; }
  // 正答率は、異なる問題を MIN_SUBJECT 問以上解いてから出す（少ない解答で良し悪しを言わない）
  function subjectCard(s) {
    var qs = qsOf(function (q) { return q.subject === s.id; });
    var st = S.stats(qs);
    if (!qs.length) return '<div class="ch-card empty" aria-disabled="true"><div class="ch-num">' + esc(subjLabel(s)) + '</div><div class="ch-name">' + esc(s.short) + '</div><div class="ch-score">検証済みの問題を準備中</div></div>';
    return '<div class="ch-card" role="button" tabindex="0" onclick="HQ.openSubject(\'' + s.id + '\')"><div class="ch-num">' + esc(subjLabel(s)) + '</div><div class="ch-name">' + esc(s.short) + '</div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + Math.round(st.coverage * 100) + '%"></div></div>' +
      '<div class="ch-score">' + (st.seen ? '解いた ' + st.seen + '/' + st.total + '問' : '全' + st.total + '問') + '</div>' +
      (st.seen >= C.MIN_SUBJECT ? '<div class="ch-score' + (st.cumAcc < 0.6 ? ' low' : '') + '">正答率 ' + pct(st.cumAcc) + '（' + st.n + '回）</div>' : '') + '</div>';
  }
  function recordHtml() {
    var h = '';
    var ex = S.exams.slice(-10);
    h += '<div class="rec-sec"><div class="rec-h">模擬試験の推移</div>';
    if (!ex.length) h += '<p class="muted">まだ模擬試験の記録はありません。</p>';
    else {
      h += sparkline(ex.map(function (e) { return e.pct; }));
      h += '<ul class="hist">' + ex.slice().reverse().map(function (e) { var d = new Date(e.at); return '<li><span>' + (d.getMonth() + 1) + '/' + d.getDate() + ' ' + esc(e.title) + '</span><strong>' + e.pct + '%</strong><span class="muted">' + e.correct + '/' + e.total + '</span>' + (e.items && e.perSubject ? '<button class="link-btn" onclick="HQ.openExam(' + S.exams.indexOf(e) + ')" aria-label="' + esc(e.title) + 'の結果を開く">結果</button>' : '') + '</li>'; }).join('') + '</ul>';
    }
    h += '</div>';
    var weak = S.weakSubtopics(askable(), 5);
    h += '<div class="rec-sec"><div class="rec-h">弱い単元（各問の直近3回の正誤。80%未満）</div>';
    if (!weak.length) h += '<p class="muted">同じ単元を' + C.MIN_UNIT + '問以上解くと判定します。80%以上の単元は載せません。</p>';
    else h += '<ul class="hist">' + weak.map(function (m) { return '<li><span>' + esc(SUBJ[m.subject].short) + ' ／ ' + esc(m.subtopic) + '</span><strong>' + m.rc + '/' + m.rn + '</strong><button class="link-btn" onclick="' + subtopicCall(m.subject, m.subtopic) + '">演習</button></li>'; }).join('') + '</ul>';
    h += '</div>';
    // 誤答の傾向
    var td = S.tendency(BANK.questions), sb = S.stubborn(askable());
    var tr = td.filter(function (m) { return m.enough; });
    var tl = function (m) { return m.kind === 'polarity' ? (m.key === 'negative' ? '「誤っているもの」を選ぶ問題' : '「正しいもの」などを選ぶ問題') : (FORMAT[m.key] || m.key); };
    h += '<div class="rec-sec"><div class="rec-h">誤答の傾向（これまでの正答率）</div>';
    if (!tr.length) h += '<p class="muted">' + C.MIN_SUBJECT + '問以上解いた区分から表示します。</p>';
    else ['polarity', 'format'].forEach(function (kind) {
      var list = tr.filter(function (m) { return m.kind === kind; }).sort(function (a, b) { return a.acc - b.acc; });
      if (list.length) h += '<ul class="hist"><li class="hist-h"><span>' + (kind === 'polarity' ? '問い方' : '形式') + '</span></li>' + list.map(function (m) { return '<li><span>' + esc(tl(m)) + '</span><strong>' + pct(m.acc) + '</strong><span class="muted">' + m.n + '回</span></li>'; }).join('') + '</ul>';
    });
    if (sb.repeated.length) h += '<p class="rec-line">2回以上間違えて、まだ誤答リストにある問題 ' + sb.repeated.length + '問<button class="link-btn" onclick="HQ.practiceSet(\'repeated\')">解く</button></p>';
    if (sb.sure.length) h += '<p class="rec-line">「自信あり」で間違えた問題 ' + sb.sure.length + '問。思い違いの確認に<button class="link-btn" onclick="HQ.practiceSet(\'sure\')">解く</button></p>';
    h += '</div>';
    var days = S.studyDays(7);
    if (days.length) h += '<div class="rec-sec"><div class="rec-h">学習した日（新しい順）</div><ul class="hist">' + days.map(function (d) { return '<li><span>' + esc(d.day.slice(5).replace(/^0/, '').replace('-0', '/').replace('-', '/')) + '</span><span class="muted">' + d.n + '問解答 ・ 正答 ' + d.c + '</span></li>'; }).join('') + '</ul></div>';
    if (S.legacy && S.legacy.chapters && Object.keys(S.legacy.chapters).length) {
      h += '<div class="rec-sec"><div class="rec-h">旧版（全12章版）の章別記録</div><ul class="hist">';
      Object.keys(S.legacy.chapters).forEach(function (k) { var c = S.legacy.chapters[k]; h += '<li><span>旧第' + esc(k) + '章 ' + esc((S.legacy.chapterNames || {})[k] || '') + '</span><strong>' + (c.total ? Math.round(c.correct / c.total * 100) + '%' : '—') + '</strong><span class="muted">' + esc(c.correct) + '/' + esc(c.total) + '</span></li>'; });
      h += '</ul><p class="muted">旧版の章別スコアは問題単位に分けられないため、参考として残しています。</p></div>';
    }
    return h;
  }
  function sparkline(vals) {
    var w = 280, hgt = 56, n = vals.length;
    if (n < 2) return '';
    var pts = vals.map(function (v, i) { return (i * (w - 8) / (n - 1) + 4).toFixed(1) + ',' + (hgt - 4 - v / 100 * (hgt - 8)).toFixed(1); }).join(' ');
    var y60 = (hgt - 4 - 0.6 * (hgt - 8)).toFixed(1);
    return '<svg class="spark" viewBox="0 0 ' + w + ' ' + hgt + '" role="img" aria-label="模擬試験の得点の推移"><line x1="0" x2="' + w + '" y1="' + y60 + '" y2="' + y60 + '" class="spark-60"/><polyline points="' + pts + '" class="spark-line"/></svg>';
  }

  // ================= 科目の画面 =================
  function openSubject(sid) {
    var s = SUBJ[sid]; if (!s) return;
    state = { screen: 'subject', subject: sid };
    bnav.classList.add('hidden');
    var list = qsOf(function (q) { return q.subject === sid; });
    var st = S.stats(list), recent = S.recentAccuracy(30, idSet(list));
    var h = '<div class="quiz-header"><button class="back-btn" aria-label="ホームへ" onclick="HQ.home()">←</button><span class="quiz-title">' + esc(subjLabel(s)) + ' ' + esc(s.name) + '</span></div>' + saveWarn();
    h += '<div class="tiles tiles-3">' + tile(st.seen, '解いた問題', '全' + st.total + '問') + tile(st.mastered, '習熟', '別の2日に正答') + tile(st.seen >= C.MIN_SUBJECT ? pct(st.cumAcc) : '—', '正答率', st.seen >= C.MIN_SUBJECT ? st.n + '回' + (recent && recent.n >= C.MIN_SUBJECT ? ' ・ 直近' + pct(recent.acc) : '') : C.MIN_SUBJECT + '問から表示') + '</div>';
    h += heldNote(held(sid));
    h += '<div class="top-actions">';
    h += '<button class="btn btn-primary" onclick="HQ.startSubject(\'' + sid + '\')">この科目を演習</button>';
    h += '<div class="two-col"><button class="btn btn-secondary" onclick="HQ.startSubjectSmart(\'' + sid + '\')">未演習・復習から10問</button>';
    if (s.course === '専門') h += '<button class="btn btn-accent" onclick="HQ.startExam(\'subject\',\'' + sid + '\')">科目別模擬試験</button>';
    h += '</div></div>';
    h += '<h2 class="sec-h">単元別</h2><div class="sub-list">';
    var subs = S.subtopicStats(list);
    s.subtopics.forEach(function (name) {
      var m = subs.filter(function (x) { return x.subtopic === name; })[0];
      if (!m) return;
      h += '<button class="sub-row" onclick="HQ.startSubtopic(\'' + sid + '\',' + JSON.stringify(name).replace(/"/g, '&quot;') + ')"><span class="sub-name">' + esc(name) + '</span>' +
        '<span class="progress-track"><span class="progress-fill" style="width:' + Math.round(m.seen / m.total * 100) + '%"></span></span>' +
        '<span class="sub-meta">' + (m.seen ? '解いた ' + m.seen + '/' + m.total + '問 ・ 習熟 ' + m.mastered + (m.rn >= C.MIN_UNIT ? ' ・ 直近 ' + m.rn + '回中 ' + m.rc + '回正答' : '') : '全' + m.total + '問') + '</span></button>';
    });
    h += '</div>';
    app.innerHTML = h;
    window.scrollTo(0, 0);
  }
  function idSet(qs) { var o = {}; qs.forEach(function (q) { o[q.id] = 1; }); return o; }

  // ================= 出題数の選択 =================
  var pendingAction = null;
  function showCountModal(title, maxQ, callback, opts) {
    var list = (opts && opts.options) || [10, 20, 30];
    var h = '<div class="modal-overlay" onclick="HQ.closeModal(event)"><div class="modal" role="dialog" aria-modal="true"><h3>' + esc(title) + '</h3>';
    h += '<div class="modal-sub">出題数を選んでください（全' + maxQ + '問）</div><div class="modal-options">';
    list.forEach(function (n) { if (n < maxQ) h += '<button class="modal-opt" onclick="HQ.confirmCount(' + n + ')"><span class="opt-num">' + n + '問</span> <span class="opt-desc">未演習と復習を優先</span></button>'; });
    h += '<button class="modal-opt" onclick="HQ.confirmCount(' + maxQ + ')"><span class="opt-num">全' + maxQ + '問</span> <span class="opt-desc">全問チャレンジ</span></button>';
    h += '</div><button class="modal-cancel" onclick="HQ.closeModal()">キャンセル</button></div></div>';
    openModal(h); pendingAction = callback;
  }
  function closeModal(e) { if (e && e.target !== e.currentTarget) return; var m = document.getElementById('modal-root'); if (m) { m.remove(); if (modalFrom && document.body.contains(modalFrom)) modalFrom.focus({ preventScroll: true }); } modalFrom = null; pendingAction = null; }
  function confirmCount(n) { var cb = pendingAction; closeModal(); if (cb) cb(n); }

  // ================= 演習の開始 =================
  // 途中の模擬試験（50問・科目別など）は、解答がまだ記録に入っていない。別の演習で黙って消さない
  function okToReplaceExam() {
    var s = savedSession(), n = s && s.exam ? left(s).n : 0;
    return !n || confirm('途中の「' + s.title + '」（' + n + '問に解答）があります。新しく始めると、その解答は記録されずに消えます。始めますか？');
  }
  function startPractice(mode, title, ids) {
    if (!ids.length) { alert('出題できる問題がありません。'); return; }
    if (!okToReplaceExam()) return;
    state = { screen: 'quiz', mode: mode, title: title, ids: ids, idx: 0, answers: {}, conf: {}, snap: {}, sid: Date.now() + '-' + Math.floor(Math.random() * 1e6) };
    saveSession(); renderQuiz(); window.scrollTo(0, 0); focusOn('.q-text');
  }
  function prioritized(qs, n) { return S.smartSession(qs, n); }
  function startSubject(sid) {
    var qs = qsOf(function (q) { return q.subject === sid; });
    showCountModal(subjLabel(SUBJ[sid]) + ' ' + SUBJ[sid].short, qs.length, function (n) {
      var ids = n >= qs.length ? C.shuffle(qs).map(function (q) { return q.id; }) : prioritized(qs, n);
      startPractice('subject', SUBJ[sid].short, ids);
    });
  }
  function startSubjectSmart(sid) { var qs = qsOf(function (q) { return q.subject === sid; }); startPractice('smart', SUBJ[sid].short + '（未演習・復習）', prioritized(qs, 10)); }
  function startSubtopic(sid, name) {
    var qs = qsOf(function (q) { return q.subject === sid && q.subtopic === name; });
    if (!qs.length) { alert('この単元には、いま出題している問題がありません。'); return; }
    showCountModal(name, qs.length, function (n) { startPractice('subtopic', name, n >= qs.length ? C.shuffle(qs).map(function (q) { return q.id; }) : prioritized(qs, n)); }, { options: [5, 10, 20] });
  }
  function startRandom() {
    var PRO = pro();
    showCountModal('全科目ランダム', PRO.length, function (n) { startPractice('random', '全科目ランダム', C.shuffle(PRO).slice(0, n).map(function (q) { return q.id; })); });
  }
  // 新しく出すのは専門課程だけ。基礎課程は、解いたことのある問題だけを復習に入れる（ホームの復習の数とそろえる）
  function studied() { return askable().filter(function (q) { var r = S.rec(q.id); return q.course === '専門' || (r && r.n > 0); }); }
  function startToday(n) { startPractice('today', '今日の学習', S.smartSession(studied(), n)); }
  function startDue() { startPractice('due', '今日の復習', S.reviewQueue(askable(), 10).map(function (q) { return q.id; })); }
  function startSkima(n) { startPractice('skima', 'スキマ時間 ' + n + '問', S.smartSession(studied(), n)); }
  function startWeak() {
    var r = S.weakSession(askable(), 15);
    if (!r.ids.length) { alert('まだ弱点を判定できるほどの解答がありません。同じ単元を' + C.MIN_UNIT + '問以上解くと、正答率の低い単元と、その未演習の類題を集中して出題します。'); return; }
    startPractice('weak', '弱点集中', r.ids);
  }
  // 誤答の復習: 次回復習推奨日が来た問題（今日の分）を先に出す。今日すでに正答した問題は、日を空けてから出す
  function startWrong() {
    var all = S.wrongList(askable());
    if (!all.length) { alert('誤答の復習対象はありません。'); return; }
    var due = S.wrongList(askable(), { dueOnly: true });
    if (due.length === all.length && all.length <= 20) return startPractice('wrong', '誤答の復習', all);
    var h = '<div class="modal-overlay" onclick="HQ.closeModal(event)"><div class="modal" role="dialog" aria-modal="true"><h3>誤答の復習</h3>';
    h += '<div class="modal-sub">正答した問題は、間隔を空けてからもう一度出します。誤答リストから外れるのは、異なる2日に正答したときです。</div><div class="modal-options">';
    if (due.length) h += '<button class="modal-opt" id="wrong-due" onclick="HQ.startWrongSet(true' + (due.length > 20 ? ',20' : '') + ')"><span class="opt-num">今日の分 ' + (due.length > 20 ? due.length + '問のうち 20' : due.length) + '問</span> <span class="opt-desc">復習の日が来た問題</span></button>';
    else h += '<p class="muted" id="wrong-none-due">今日の分は終わりました。残りの ' + all.length + '問は、復習の日が来てから出します。</p>';
    h += '<button class="modal-opt" id="wrong-all" onclick="HQ.startWrongSet(false)"><span class="opt-num">すべて ' + all.length + '問</span> <span class="opt-desc">復習の日の前の問題も含める</span></button>';
    h += '</div><button class="modal-cancel" onclick="HQ.closeModal()">キャンセル</button></div></div>';
    openModal(h);
  }
  function startWrongSet(dueOnly, max) { closeModal(); var ids = S.wrongList(askable(), { dueOnly: dueOnly }); startPractice('wrong', '誤答の復習', max ? ids.slice(0, max) : ids); }
  function bookmarks() { return S.bm.filter(function (id) { return BY[id] && !BY[id].off; }); }
  function startBookmarks() {
    var ids = bookmarks();
    if (!ids.length) { alert(S.bm.some(function (id) { return BY[id] && BY[id].off; }) ? 'ブックマークした問題は、すべて公開を終えました。' : 'ブックマークはありません。'); return; }
    startPractice('bookmark', 'ブックマーク', ids);
  }
  function related(q) { return (q.related || []).filter(function (x) { return BY[x] && !C.closed(BY[x]); }); }
  function startRelated(id) {
    var q = BY[id]; if (!q) return;
    var ids = related(q).filter(function (x) { return !C.isMastered(S.rec(x)); });
    if (!ids.length) ids = related(q);
    if (!ids.length) return;
    startPractice('related', '類題', ids.slice(0, 10));
  }

  // ================= 演習画面 =================
  function caseHtml(q, open) {
    if (!q.caseId || !CASES[q.caseId]) return '';
    var c = CASES[q.caseId];
    return '<details class="case-panel"' + (open ? ' open' : '') + '><summary>退院時要約（架空症例）' + (c.title ? '：' + esc(c.title) : '') + '</summary><div class="case-text">' + esc(c.text) + '</div></details>';
  }
  // 問題が前提にした ICD の版（根拠資料と基準時点に版が書かれた問だけ。tools/lib/icd-edition.mjs）
  var ICD_EDITION = { '10': 'ICD-10（2013年版）', '10+11': 'ICD-10（2013年版）・ICD-11' };
  var ICD_EDITION_NOTE = { '10': 'ICD-10（2013年版）準拠の資料に基づく', '10+11': 'ICD-10（2013年版）と ICD-11 の資料に基づく' };
  // 解説の「ICD の版」の行。基準時点にすでに版名が書かれている問では重ねて出さない（根拠資料の名称だけに版がある問で出す）
  function icdEditionNote(q) {
    var note = ICD_EDITION_NOTE[q.icdEdition];
    if (!note) return '';
    var a = String(q.asOf || '').normalize('NFKC');
    var inAsOf = /ICD-10\s*[(（]?\s*2013年版/.test(a) && (q.icdEdition !== '10+11' || /ICD-11/.test(a));
    return inAsOf ? '' : note;
  }
  // ICD-10 の問題に共通の注。公的統計の分類が替わる日（令和8年総務省告示第11号）と、試験の版が未確認であること。
  // 替わる日の前に読んでも後に読んでも正しい書き方にして、日付で出し分けない。DPC が替わる時期は確かめられていないので、DPC の問ではそのことも書く
  function icdChangeNote(q) {
    if (!ICD_EDITION[q.icdEdition]) return '';
    return '<p class="icd-note">公的統計で使う分類は、2026年12月31日までが ICD-10（2013年版）準拠、2027年1月1日からが原則として ICD-11 準拠です。' +
      (q.subtopic === '死因統計と原死因の選択' ? 'ICD-11 では、原死因を選ぶ手順が、ステップ SP1〜SP8 と M1〜M4 に書きかえられています。' : '') +
      (/DPC|診断群分類/.test(q.subtopic) ? 'DPC での扱いと、' : '') + '試験がどちらの版で出題されるかは、未確認です（2026年12月24日時点）。</p>';
  }
  function metaHtml(q) {
    var s = SUBJ[q.subject];
    return '<div class="meta-chips"><span class="chip">' + esc(s ? s.short : q.subject) + '</span><span class="chip">' + esc(q.subtopic) + '</span><span class="chip">' + esc(DIFF[q.difficulty] || '') + '</span>' +
      (q.format && q.format !== 'knowledge' ? '<span class="chip">' + esc(FORMAT[q.format] || q.format) + '</span>' : '') + '<span class="chip">' + q.choices.length + '択</span>' +
      (ICD_EDITION[q.icdEdition] ? '<span class="chip">' + esc(ICD_EDITION[q.icdEdition]) + '</span>' : '') + '</div>';
  }
  // 法令の改正で見直す期日のある問題は、改正の前でも後でも、そのことを示す（bank/review-due.json）
  function reviewNote(q) {
    var r = q.review; if (!r) return '';
    var p = r.date.split('-'), day = p[0] + '年' + Number(p[1]) + '月' + Number(p[2]) + '日';
    return '<p class="law-note">' + (C.dayKey(Date.now()) < r.date ? day + 'に、根拠の法令（' + esc(r.basis) + '）の条文が改正されます。この問題は改正前の内容です。' : day + 'に、根拠の法令（' + esc(r.basis) + '）の条文が改正されました。改正後の内容は、まだ反映していません。') + '</p>';
  }
  function explanationHtml(q) {
    var e = q.explanation || {};
    var h = '<div class="explanation show">' + reviewNote(q) + '<div class="expl-section"><div class="expl-label green">○ 正解 ' + LABELS[q.answer] + ' の解説</div>' + esc(e.correct) + '</div>';
    h += '<div class="expl-section"><div class="expl-label red">✗ ほかの選択肢</div>';
    q.choices.forEach(function (c, i) { if (i !== q.answer && e.choiceNotes && e.choiceNotes[i]) h += '<div class="expl-wrong-item"><strong>' + LABELS[i] + '.</strong> ' + esc(e.choiceNotes[i]) + '</div>'; });
    h += '</div>';
    if (e.point) h += '<div class="expl-section"><div class="expl-label blue">☆ 覚えるポイント</div>' + esc(e.point) + '</div>';
    if (q.sources && q.sources.length) {
      // 公開バンクは引用文を持たないため、同じ資料・同じ箇所が何行も並ぶことがある。表示では 1 行にまとめる
      var seenSrc = {};
      var srcs = q.sources.filter(function (s) { var k = s.title + '|' + (s.locator || '') + '|' + s.url; if (seenSrc[k]) return false; seenSrc[k] = 1; return true; });
      h += '<div class="expl-section src"><div class="expl-label">根拠資料</div><ul class="src-list">' + srcs.map(function (s) {
        if (s.gone) return '<li>' + esc(s.title) + (s.locator ? ' ' + esc(s.locator) : '') + '<span class="src-gone">（掲載元のページは削除されています）</span></li>';
        return '<li><a' + (String(s.title).length < 3 ? ' class="short"' : '') + ' href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.title) + '</a>' + (s.locator ? ' ' + esc(s.locator) : '') + '</li>';
      }).join('') + '</ul><div class="asof">基準時点: ' + esc(q.asOf) + ' ・ 問題ID ' + esc(q.id) + '</div>' +
        (icdEditionNote(q) ? '<div class="asof icd-edition">ICD の版: ' + esc(icdEditionNote(q)) + '</div>' : '') + icdChangeNote(q) + '</div>';
    }
    h += '</div>';
    return h;
  }
  // 自信度を付けられるのは、この演習で解いた直後の記録だけ（ほかの演習で解き直した後の記録を巻き戻さない）
  function canSetConf(id) {
    var sn = state.snap && state.snap[id], r = S.rec(id);
    return state.mode !== 'review' && !!sn && !!r && r.l === sn.ts;
  }
  function nextReviewText(r) {
    var days = Math.round((C.startOfDay(r.d) - C.startOfDay(Date.now())) / C.DAY);
    return '復習に出る日: ' + (days <= 0 ? '今日から' : days === 1 ? '明日から' : days + '日後から') + (r.wf && r.s > 0 && r.cf !== 'g' ? '（別の日にもう一度正答すると、誤答リストから外れます）' : '');
  }
  // 過去の模擬試験の見直しで、公開を終えた問題に来たとき。点の記録だけを示す
  function renderOff(q, ans, total) {
    app.innerHTML = '<div class="quiz-header"><button class="back-btn" aria-label="結果に戻る" onclick="HQ.backToResults()">←</button><span class="quiz-title">' + esc(state.title) + '</span><span class="q-counter">' + (state.idx + 1) + ' / ' + total + '</span></div>' +
      '<div class="q-card"><h2 class="q-text" tabindex="-1">Q' + (state.idx + 1) + '. ' + esc(q.question) + '</h2><p class="muted">このときの記録: ' + (ans < 0 ? '未解答' : ans === q.answer ? '正解' : '不正解') + '</p></div>';
    prevBtn.disabled = state.idx === 0; nextBtn.disabled = false;
    nextBtn.textContent = state.idx === total - 1 ? '結果に戻る' : '次へ →';
    navCenter.textContent = (state.idx + 1) + ' / ' + total;
  }
  function renderQuiz() {
    state.screen = 'quiz';
    bnav.classList.remove('hidden');
    var total = state.ids.length, id = state.ids[state.idx], q = BY[id];
    if (!q) { state.ids.splice(state.idx, 1); if (!state.ids.length) return renderHome(); state.idx = Math.min(state.idx, state.ids.length - 1); return renderQuiz(); }
    var ans = state.answers[id], answered = ans !== undefined, ok = answered && ans === q.answer;
    if (q.off) return renderOff(q, ans, total);
    var isBm = S.bm.indexOf(id) >= 0;
    var back = state.mode === 'review' ? '<button class="back-btn" aria-label="結果に戻る" onclick="HQ.backToResults()">←</button>' : '<button class="back-btn" aria-label="ホームへ" onclick="HQ.home()">←</button>';
    var h = '<div class="quiz-header">' + back + '<span class="quiz-title">' + esc(state.title) + '</span><span class="q-counter">' + (state.idx + 1) + ' / ' + total + '</span></div>';
    h += '<div class="progress-bar-wrap"><div class="progress-track"><div class="progress-fill" style="width:' + Math.round((state.idx + 1) / total * 100) + '%"></div></div></div>' + saveWarn();
    var prevQ = state.idx > 0 ? BY[state.ids[state.idx - 1]] : null;
    h += caseHtml(q, !prevQ || prevQ.caseId !== q.caseId);
    h += '<div class="q-card fade-in' + (answered ? (ok ? ' correct' : ' wrong') : '') + '">';
    h += '<button class="bookmark-btn' + (isBm ? ' active' : '') + '" aria-label="ブックマーク" aria-pressed="' + isBm + '" onclick="HQ.toggleBookmark(\'' + id + '\')">' + (isBm ? '★' : '☆') + '</button>';
    h += metaHtml(q);
    h += '<h2 class="q-text" tabindex="-1">Q' + (state.idx + 1) + '. ' + esc(q.question) + '</h2><div class="choices">';
    q.choices.forEach(function (c, i) {
      var cls = 'choice-btn';
      if (answered) { if (i === q.answer) cls += ' correct-choice'; else if (i === ans) cls += ' wrong-choice'; }
      h += '<button class="' + cls + '"' + (answered ? ' disabled' : '') + ' onclick="HQ.select(' + i + ')"><span class="result-icon">' + (answered && i === q.answer ? '✓ ' : answered && i === ans ? '✗ ' : '') + LABELS[i] + '.</span> ' + esc(c) + '</button>';
    });
    h += '</div>';
    if (answered) {
      h += '<div class="answer-line ' + (ok ? 'ok' : 'ng') + '" role="status" tabindex="-1">' + (ok ? '正解' : '不正解（正解は ' + LABELS[q.answer] + '）') + '</div>';
      if (canSetConf(id)) {
        var cf = state.conf[id] || '';
        h += '<div class="conf-row" role="group" aria-label="解答の自信（任意）"><span class="conf-label">自信</span>' +
          ['s', 'u', 'g'].map(function (k) { return '<button class="conf-btn' + (cf === k ? ' on' : '') + '" aria-pressed="' + (cf === k) + '" onclick="HQ.setConf(\'' + k + '\')">' + C.CONF[k] + '</button>'; }).join('') + '<span class="conf-hint">任意</span></div>' +
          '<p class="next-rev">' + nextReviewText(S.rec(id)) + '</p>';
      }
      h += explanationHtml(q);
      var rel = related(q);
      if (rel.length && state.mode !== 'related' && state.mode !== 'review') h += '<button class="link-btn rel-btn" onclick="HQ.startRelated(\'' + id + '\')">類題を解く（' + rel.length + '問）</button>';
    }
    h += '</div>';
    app.innerHTML = h;
    prevBtn.disabled = state.idx === 0;
    var last = state.idx === total - 1;
    nextBtn.textContent = last && answered ? (state.mode === 'review' ? '結果に戻る' : '結果を見る') : '次へ →';
    nextBtn.disabled = !answered;
    navCenter.textContent = (state.idx + 1) + ' / ' + total;
  }
  function select(i) {
    if (state.screen === 'exam') return examSelect(i);
    var id = state.ids[state.idx], q = BY[id];
    if (state.answers[id] !== undefined) return;
    state.answers[id] = i;
    var ok = i === q.answer;
    var r = S.answer(id, ok, { mode: state.mode });
    state.snap[id] = { before: r.before, ts: r.ts, ok: ok };
    saveSession(); renderQuiz(); focusOn('.answer-line');
  }
  function setConf(k) {
    var id = state.ids[state.idx], sn = state.snap[id];
    S.sync();
    if (!sn || !canSetConf(id)) return renderQuiz();
    var cur = state.conf[id];
    var next = cur === k ? '' : k;
    state.conf[id] = next;
    S.setConfidence(id, sn.before, sn.ok, next, sn.ts, state.mode);
    saveSession(); renderQuiz(); focusOn('.conf-btn:nth-of-type(' + (['s', 'u', 'g'].indexOf(k) + 1) + ')');
  }
  function toggleBookmark(id) { S.toggleBookmark(id); if (state.screen === 'exam') renderExam(); else renderQuiz(); focusOn('.bookmark-btn'); }
  function goPrev() { if (state.idx > 0) { state.idx--; state.screen === 'exam' ? renderExam() : renderQuiz(); window.scrollTo(0, 0); focusOn('.q-text'); } }
  function goNext() {
    if (state.screen === 'exam') { if (state.idx < state.ids.length - 1) { state.idx++; renderExam(); window.scrollTo(0, 0); focusOn('.q-text'); } else examPalette(); return; }
    if (state.idx < state.ids.length - 1) { state.idx++; saveSession(); renderQuiz(); window.scrollTo(0, 0); focusOn('.q-text'); }
    else if (state.mode === 'review') backToResults();
    else renderResults();
  }
  // 見直しから結果へ。前の版が途中の保存に残した「見直し」には結果が付いていないので、模擬試験の記録から探す
  function backToResults() {
    var res = state.result, key = state.ids.join();
    if (!res) {
      res = S.exams.filter(function (e) { return e.items && e.perSubject && e.items.map(function (it) { return it[0]; }).join() === key; }).pop();
      var s = savedSession(); if (s && s.mode === 'review') store.remove(C.KEYS.session);
    }
    if (res) renderExamResults(res); else renderHome();
  }
  function renderResults() {
    clearSession();
    state.screen = 'result'; // 再読み込みのときに、終わった演習を「前回の続き」として保存しない
    bnav.classList.add('hidden');
    var total = state.ids.length, correct = 0, wrong = [];
    state.ids.forEach(function (id, i) { var q = BY[id], a = state.answers[id]; if (a === q.answer) correct++; else wrong.push({ i: i, q: q, a: a }); });
    var h = '<div class="quiz-header"><button class="back-btn" aria-label="ホームへ" onclick="HQ.home()">←</button><span class="quiz-title">結果 ・ ' + esc(state.title) + '</span></div>';
    h += saveWarn() + '<div class="result-card" tabindex="-1"><div class="result-score">' + correct + ' / ' + total + '</div><div class="result-label">正答率 ' + Math.round(correct / total * 100) + '%</div></div>';
    if (wrong.length) {
      h += '<div class="result-card left"><div class="rc-h">間違えた・未解答の問題（' + wrong.length + '問）</div>';
      wrong.forEach(function (w) { h += '<div class="result-list-item"><div class="rl-q">Q' + (w.i + 1) + '. ' + esc(w.q.question) + '</div><div class="rl-ng">✗ ' + (w.a === undefined ? '未解答' : esc(w.q.choices[w.a])) + '</div><div class="rl-ok">○ ' + esc(w.q.choices[w.q.answer]) + '</div><details class="rl-ex"><summary>解説を見る</summary>' + explanationHtml(w.q) + '</details></div>'; });
      h += '</div>';
      h += '<button class="btn btn-secondary" onclick="HQ.practiceIds(\'' + wrong.map(function (w) { return w.q.id; }).join(',') + '\')">間違えた問題をもう一度（' + wrong.length + '問）</button>';
    }
    h += '<button class="btn btn-primary" onclick="HQ.home()" style="margin-top:10px">ホームに戻る</button>';
    app.innerHTML = h; window.scrollTo(0, 0); focusOn('.result-card');
  }

  // ================= 模擬試験 =================
  var timer = null;
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function examMenu() {
    var h = '<div class="modal-overlay" onclick="HQ.closeModal(event)"><div class="modal" role="dialog" aria-modal="true"><h3>模擬試験</h3>';
    var mc = C.MOCK_CONFIG, mp = C.allocateMock(countBySubject(mc.course), mc);
    h += '<div class="modal-sub">本アプリ独自の形式です。科目試験・認定試験の公式な出題数は公開資料で確認できないため、合格基準（各科目100点満点で60点以上）だけを目安に表示します。試験中は正誤と解説を表示しません。</div><div class="modal-options scroll">';
    h += '<button class="modal-opt" id="mock-start" onclick="HQ.startMock()"><span class="opt-num">' + mp.total + '問 ・ ' + mockMinutes(mp) + '分</span> <span class="opt-desc">専門課程' + Object.keys(mp.alloc).length + '科目から' + (mc.split === 'equal' && !mc.perSubject && !mp.shortages.length ? '各' + Math.floor(mp.total / Object.keys(mp.alloc).length) + '問' : '配分') + '。中断すると時間が止まり、続きから再開できます</span></button>';
    h += '<button class="modal-opt" onclick="HQ.startExam(\'full\')"><span class="opt-num">全範囲 50問 ・ 60分</span> <span class="opt-desc">専門課程12科目から配分</span></button>';
    h += '<button class="modal-opt" onclick="HQ.subjectExamMenu()"><span class="opt-num">科目別 20問 ・ 25分</span> <span class="opt-desc">科目を選ぶ</span></button>';
    h += '<button class="modal-opt" onclick="HQ.startExam(\'icd\')"><span class="opt-num">ICD-10集中 30問 ・ 40分</span> <span class="opt-desc">国際統計分類Ⅰ・Ⅱ</span></button>';
    h += '<button class="modal-opt" onclick="HQ.startExam(\'summary\')"><span class="opt-num">退院時要約集中 約16問 ・ 30分</span> <span class="opt-desc">架空症例の読み取り</span></button>';
    h += '</div><button class="modal-cancel" onclick="HQ.closeModal()">キャンセル</button></div></div>';
    openModal(h);
  }
  function countBySubject(course) { var o = {}; askable().forEach(function (q) { if (!course || q.course === course) o[q.subject] = (o[q.subject] || 0) + 1; }); return o; }
  function mockMinutes(plan) { var mc = C.MOCK_CONFIG; return plan.complete ? mc.minutes : Math.max(5, Math.round(mc.minutes * plan.total / plan.requested)); }
  // 240問の模擬試験（構成は js/core.js の MOCK_CONFIG）。途中の状態は専用の枠に保存する
  function startMock(seed) {
    closeModal();
    if (savedSession(C.KEYS.mock) && !confirm('中断中の模擬試験があります。破棄して新しく始めますか？')) return;
    var ex = C.buildMock(live(), null, { seed: seed });
    if (!ex.ids.length) { alert('この模擬試験に出題できる問題がまだありません。'); return; }
    var now = Date.now();
    state = { screen: 'exam', mode: 'exam', title: ex.title, ids: ex.ids, idx: 0, answers: {}, conf: {}, exam: { type: ex.type, subject: null, startedAt: now, minutes: ex.minutes, flags: {}, pausable: true, elapsedMs: 0, runningSince: now, seed: ex.seed, alloc: ex.alloc } };
    saveSession(); startTimer(); renderExam(); window.scrollTo(0, 0); focusOn('.q-text');
  }
  function subjectExamMenu() {
    var h = '<div class="modal-overlay" onclick="HQ.closeModal(event)"><div class="modal" role="dialog" aria-modal="true"><h3>科目別模擬試験</h3><div class="modal-sub">20問・25分（独自形式）</div><div class="modal-options scroll">';
    BANK.subjects.filter(function (s) { return s.course === '専門'; }).forEach(function (s) { h += '<button class="modal-opt" onclick="HQ.startExam(\'subject\',\'' + s.id + '\')"><span class="opt-num">' + esc(subjLabel(s)) + '</span> <span class="opt-desc">' + esc(s.short) + '</span></button>'; });
    h += '</div><button class="modal-cancel" onclick="HQ.closeModal()">キャンセル</button></div></div>';
    openModal(h);
  }
  function startExam(type, sid) {
    closeModal();
    var ex = C.buildExam(live(), type, { subject: sid });
    if (!ex.ids.length) { alert('この模擬試験に出題できる問題がまだありません。'); return; }
    if (!okToReplaceExam()) return;
    var title = ex.title + (sid ? '（' + SUBJ[sid].short + '）' : '');
    state = { screen: 'exam', mode: 'exam', title: title, ids: ex.ids, idx: 0, answers: {}, conf: {}, exam: { type: type, subject: sid || null, startedAt: Date.now(), minutes: ex.minutes, flags: {} } };
    saveSession(); startTimer(); renderExam(); window.scrollTo(0, 0); focusOn('.q-text');
  }
  function startTimer() {
    stopTimer();
    timer = setInterval(function () {
      if (state.screen !== 'exam') return stopTimer();
      var rem = remaining();
      var el = document.getElementById('exam-timer');
      if (el) { el.textContent = fmtTime(rem); if (rem < 300) el.classList.add('low'); }
      if (rem <= 0) { stopTimer(); finishExam(true); }
      else if (++tick % 15 === 0) { if (!mockGone() && isMock(state)) saveSession(true); } // 閉じられても経過が大きくずれないよう、ときどき保存する
    }, 1000);
  }
  var tick = 0;
  function remaining() { return Math.round(C.examRemainingMs(state.exam, Date.now()) / 1000); }
  function fmtTime(sec) { // 1時間以上は 時:分:秒
    var hh = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    return (hh ? hh + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function renderExam() {
    state.screen = 'exam';
    bnav.classList.remove('hidden');
    var total = state.ids.length, id = state.ids[state.idx], q = BY[id], ans = state.answers[id];
    var flagged = !!state.exam.flags[id];
    var h = '<div class="quiz-header"><button class="back-btn" aria-label="中断してホームへ" onclick="HQ.leaveExam()">←</button><span class="quiz-title">' + esc(state.title) + '</span><span id="exam-timer" class="exam-timer' + (remaining() < 300 ? ' low' : '') + '">' + fmtTime(remaining()) + '</span><button class="pal-open" onclick="HQ.examPalette()">一覧</button></div>';
    h += '<div class="progress-bar-wrap"><div class="progress-track"><div class="progress-fill" style="width:' + Math.round(Object.keys(state.answers).length / total * 100) + '%"></div></div></div>' + saveWarn();
    var prevQ = state.idx > 0 ? BY[state.ids[state.idx - 1]] : null;
    h += caseHtml(q, !prevQ || prevQ.caseId !== q.caseId);
    h += '<div class="q-card exam fade-in">';
    if (isMock(state) && SUBJ[q.subject]) h += '<div class="meta-chips"><span class="chip">' + esc(subjLabel(SUBJ[q.subject])) + ' ' + esc(SUBJ[q.subject].short) + '</span></div>';
    h += '<button class="flag-btn' + (flagged ? ' on' : '') + '" aria-pressed="' + flagged + '" onclick="HQ.toggleFlag()">' + (flagged ? '見直し ✓' : '見直す') + '</button>';
    h += '<h2 class="q-text" tabindex="-1">Q' + (state.idx + 1) + '. ' + esc(q.question) + '</h2><div class="choices">';
    q.choices.forEach(function (c, i) { h += '<button class="choice-btn' + (ans === i ? ' selected' : '') + '" aria-pressed="' + (ans === i) + '" onclick="HQ.select(' + i + ')"><span class="result-icon">' + LABELS[i] + '.</span> ' + esc(c) + '</button>'; });
    h += '</div></div>';
    h += '<p class="muted exam-note">選び直しできます。正誤と解説は終了後に表示します。</p>';
    app.innerHTML = h;
    prevBtn.disabled = state.idx === 0;
    nextBtn.disabled = false;
    nextBtn.textContent = state.idx === total - 1 ? '確認して終了' : '次へ →';
    navCenter.textContent = (state.idx + 1) + ' / ' + total;
  }
  function examSelect(i) { if (mockGone()) return; var id = state.ids[state.idx]; state.answers[id] = i; saveSession(); renderExam(); focusOn('.choice-btn.selected'); }
  function toggleFlag() { if (mockGone()) return; var id = state.ids[state.idx]; state.exam.flags[id] = !state.exam.flags[id]; saveSession(); renderExam(); focusOn('.flag-btn'); }
  function examPalette() {
    var total = state.ids.length, un = 0, fl = 0;
    var h = '<div class="modal-overlay" onclick="HQ.closeModal(event)"><div class="modal wide" role="dialog" aria-modal="true"><h3>解答状況</h3><div class="palette">';
    state.ids.forEach(function (id, i) {
      var a = state.answers[id] !== undefined, f = !!state.exam.flags[id];
      if (!a) un++; if (f) fl++;
      h += '<button class="pal-btn' + (a ? ' ans' : '') + (f ? ' flag' : '') + (i === state.idx ? ' cur' : '') + '" onclick="HQ.jump(' + i + ')" aria-label="' + (i + 1) + '問目' + (a ? ' 解答済み' : ' 未解答') + (f ? ' 見直し' : '') + '">' + (i + 1) + '</button>';
    });
    h += '</div><div class="modal-sub">未解答 ' + un + '問 ・ 見直し ' + fl + '問 ・ 残り ' + fmtTime(remaining()) + '</div>';
    h += '<div class="modal-options"><button class="modal-opt primary" onclick="HQ.finishExam()">解答を終了して採点する</button></div>';
    h += '<button class="modal-cancel" onclick="HQ.closeModal()">試験に戻る</button></div></div>';
    openModal(h);
  }
  function jump(i) { closeModal(); state.idx = i; renderExam(); window.scrollTo(0, 0); focusOn('.q-text'); }
  function leaveExam() {
    if (mockGone()) return;
    var mock = isMock(state), now = Date.now();
    // 先に保存してから尋ねる。保存できなかったときは「保存され」と言わず、中断させない（中断すると進行が消えるため）
    var ok = saveSession();
    if (ok && mock) { // 中断中は時間を止める
      C.examCheckpoint(state.exam, now, false);
      ok = putSession(now);
    }
    if (!ok) {
      if (mock) C.examResume(state.exam, Date.now());
      alert('途中の状態を端末に保存できませんでした（容量不足など）。このまま中断すると、ここまでの解答が消えます。\n試験を続けて採点まで進めるか、「一覧」から採点してください。');
      renderExam();
      return;
    }
    if (!confirm(!storageOk ? 'この端末では保存できないため、途中の状態はこのタブを閉じるまでしか残りません。ホームに戻りますか？' : mock ? '途中の状態を保存しました。模擬試験を中断してホームに戻りますか？\n（ホームから再開できます。中断している間、時間は止まります）' : '途中の状態を保存しました。模擬試験を中断してホームに戻りますか？\n（ホームから再開できます。時間は進み続けます）')) {
      if (mock) { C.examResume(state.exam, Date.now()); saveSession(); }
      return;
    }
    stopTimer(); renderHome();
  }
  function finishExam(timeUp) {
    if (mockGone()) return;
    closeModal();
    // 一度採点を始めた試験は、確かめ直さずに同じ時刻で採点し直す
    if (state.exam.gradedAt) timeUp = !!state.exam.timeUp;
    else if (!timeUp) {
      var un = state.ids.filter(function (id) { return state.answers[id] === undefined; }).length;
      if (!confirm((un ? '未解答が ' + un + '問あります。' : '') + '解答を終了して採点しますか？')) return;
    } else alert('時間切れです。採点します。');
    stopTimer();
    var key = sessionKey(state);
    var res = C.scoreExam(BANK, state.ids, state.answers);
    // 記録を書く前に、採点の時刻を途中の保存に固定する（書けずに開き直しても、解答を選び直せず、同じ採点になる）
    var stored = savedSession(key), mine = sameSession(stored, state);
    var now = state.exam.gradedAt || (mine && stored.exam.gradedAt) || Date.now();
    state.exam.gradedAt = now; state.exam.timeUp = !!timeUp;
    if (mine) putSession(now);
    res.at = now; res.startedAt = state.exam.startedAt; res.title = state.title; res.type = state.exam.type; res.subject = state.exam.subject;
    res.dur = Math.min(Math.round(C.examElapsedMs(state.exam, now) / 1000), state.exam.minutes * 60); // 時間切れの後に開いたときも、制限時間まで
    if (isMock(state)) { res.seed = state.exam.seed; res.alloc = state.exam.alloc; res.minutes = state.exam.minutes; }
    res.timeUp = !!timeUp;
    // 模擬試験の解答も学習履歴に記録（未解答は記録しない）
    if (!S.recordExam(res)) { graded = { key: key, exam: state.exam }; sessionUnsaved = false; } else clearSession();
    renderExamResults(res);
  }
  function renderExamResults(res) {
    state = { screen: 'examResult', result: res };
    bnav.classList.add('hidden');
    var h = '<div class="quiz-header"><button class="back-btn" aria-label="ホームへ" onclick="HQ.home()">←</button><span class="quiz-title">' + esc(res.title) + ' 結果</span></div>';
    h += saveWarn() + '<div class="result-card" tabindex="-1"><div class="result-score">' + res.correct + ' / ' + res.total + '</div><div class="result-label">正答率 ' + res.pct + '% ・ 所要 ' + fmtTime(res.dur || 0) + (res.timeUp ? '（時間切れ）' : '') + '</div>';
    h += '<div class="pass ' + (res.pct >= 60 ? 'ok' : 'ng') + '">' + (res.pct >= 60 ? '60%以上でした（合格基準の目安）' : '60%未満でした（合格基準の目安は60%）') + '</div>';
    if (res.unanswered) h += '<div class="muted">未解答 ' + res.unanswered + '問</div>';
    h += '<p class="muted small">合格基準「各科目100点満点で60点以上」は公式情報。この模擬試験の出題数・時間・配分は本アプリ独自です。</p>';
    h += '</div>';
    // 落とした単元 → そのまま演習へ
    var units = C.examUnits(BANK, res), showU = units.slice(0, 5);
    if (showU.length) {
      h += '<div class="result-card left" id="exam-units"><h2 class="rc-h">落とした単元</h2><ul class="hist">' + showU.map(function (m) {
        return '<li><span>' + esc(m.subtopic) + '<small class="unit-sub">' + esc(SUBJ[m.subject] ? SUBJ[m.subject].short : m.subject) + ' ・ ' + m.total + '問中 ' + m.wrong + '問を誤答' + (m.blank ? '、' + m.blank + '問は未解答' : '') + '</small></span><button class="link-btn" onclick="' + subtopicCall(m.subject, m.subtopic) + '" aria-label="' + esc(m.subtopic) + 'を解く">解く</button></li>';
      }).join('') + '</ul><p class="muted small">1回の模擬試験では、1つの単元から出る問題は数問です。弱いかどうかは、その単元を解いて確かめてください。' + (units.length > showU.length ? 'ほかに ' + (units.length - showU.length) + '単元あります（下の見直しで確認できます）。' : '') + '</p></div>';
    }
    h += '<div class="result-card left"><h2 class="rc-h">科目別</h2><div class="subj-table">';
    var few = false;
    Object.keys(res.perSubject).filter(function (sid) { return SUBJ[sid]; }).sort().forEach(function (sid) {
      var p = res.perSubject[sid], r = p[1] ? Math.round(p[0] / p[1] * 100) : 0, en = p[1] >= C.MIN_SUBJECT; if (!en) few = true;
      h += '<div class="st-row"><button class="link-btn plain" onclick="HQ.openSubject(\'' + sid + '\')">' + esc(SUBJ[sid] ? SUBJ[sid].short : sid) + '</button><strong class="' + (en ? (r >= 60 ? 'ok' : 'ng') : '') + '">' + p[0] + '/' + p[1] + (en ? '（' + r + '%）' : '') + '</strong></div>';
    });
    h += '</div>' + (few ? '<p class="muted small">出題が' + C.MIN_SUBJECT + '問に満たない科目は、割合を出していません。科目名を押すと、その科目の単元一覧へ移ります。</p>' : '<p class="muted small">科目名を押すと、その科目の単元一覧へ移ります。</p>');
    if (res.seed) h += '<p class="muted small" id="mock-seed">出題の番号 ' + esc(res.seed) + '</p>';
    h += '</div>';
    h += '<div class="result-card left"><h2 class="rc-h">全問の見直し（押すと解説）</h2>';
    res.items.forEach(function (it, i) {
      var q = BY[it[0]]; if (!q) return;
      h += '<button class="result-list-item btnlike" onclick="HQ.reviewExam(' + i + ')"><span class="mark ' + (it[2] ? 'ok' : 'ng') + '">' + (it[2] ? '○' : it[1] < 0 ? '−' : '✗') + '</span> Q' + (i + 1) + '. ' + esc(q.question.length > 60 ? q.question.slice(0, 60) + '…' : q.question) + '</button>';
    });
    h += '</div>';
    var wrongIds = res.items.filter(function (it) { return !it[2] && BY[it[0]] && !C.closed(BY[it[0]]); }).map(function (it) { return it[0]; });
    if (wrongIds.length) h += '<button class="btn btn-secondary" onclick="HQ.practiceIds(\'' + wrongIds.join(',') + '\')">間違えた問題を解き直す（' + wrongIds.length + '問）</button>';
    h += '<button class="btn btn-primary" onclick="HQ.home()" style="margin-top:10px">ホームに戻る</button>';
    app.innerHTML = h; window.scrollTo(0, 0); focusOn('.result-card');
  }
  function openExam(i) { var e = S.exams[i]; if (e) renderExamResults(e); }
  function reviewExam(i) {
    var res = state.result;
    var ids = res.items.map(function (it) { return it[0]; }).filter(function (id) { return BY[id]; }), answers = {};
    res.items.forEach(function (it) { if (it[1] >= 0) answers[it[0]] = it[1]; else answers[it[0]] = -1; });
    state = { screen: 'quiz', mode: 'review', title: '見直し', ids: ids, idx: Math.max(0, ids.indexOf(res.items[i][0])), answers: answers, conf: {}, snap: {}, result: res };
    renderQuiz(); window.scrollTo(0, 0); focusOn('.q-text');
  }

  // ================= 再開 =================
  function resume(which) {
    var s = savedSession(which === 'mock' ? C.KEYS.mock : C.KEYS.session); if (!s) return renderHome();
    if (s.exam) s.exam.saved = 1;
    // 途中で公開を終えた問題は、続きから外す（文がなく、解けないため）。止めた位置は、その次に残る問題に合わせる
    var on = function (id) { return BY[id] && !BY[id].off; };
    s.idx = s.ids.slice(0, s.idx || 0).filter(on).length; s.ids = left(s).ids;
    Object.keys(s.answers || {}).forEach(function (id) { if (!on(id)) delete s.answers[id]; }); // 進みの棒と解答数を、残る問題だけで数える
    state = { sid: s.sid, at: s.at, saved: 1, screen: s.exam ? 'exam' : 'quiz', mode: s.mode, title: s.title, ids: s.ids, idx: Math.max(0, Math.min(s.idx, s.ids.length - 1)), answers: s.answers || {}, conf: s.conf || {}, snap: s.snap || {}, exam: s.exam };
    if (!state.ids.length) { alert('この続きの問題は、すべて公開を終えたため、再開できません。' + (state.exam ? '途中の模擬試験の解答は、記録に残りません。' : 'これまでの解答は、記録に残っています。')); store.remove(sessionKey(state)); return renderHome(); }
    if (state.exam) { if (state.exam.gradedAt) return finishExam(); C.examResume(state.exam, Date.now()); if (remaining() <= 0) return finishExam(true); startTimer(); renderExam(); } else renderQuiz();
    focusOn('.q-text');
  }
  function discardSession(which) {
    if (which === 'mock') { if (!confirm('中断中の模擬試験を破棄しますか？（解答は記録されません）')) return; store.remove(C.KEYS.mock); }
    else { var s0 = savedSession(); if (s0 && s0.exam && !confirm('途中の模擬試験を破棄しますか？（解答は記録されません）')) return; store.remove(C.KEYS.session); }
    renderHome();
  }

  // ================= データ =================
  function exportData() {
    // 保存できていない分は、画面に残っている内容を書き出す
    var data = C.exportData(store, BANK, Date.now(), S);
    if (sessionUnsaved && (state.screen === 'quiz' || state.screen === 'exam') && state.mode !== 'review') data[sessionKey(state)] = JSON.stringify(sessionData(Date.now()));
    var blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' });
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'him-quiz-progress-' + C.dayKey(Date.now()) + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  // 記録を入れ替える操作の前に、書けていない分を片付ける。残るときは中止する
  function readyToReplace() {
    flushSaves();
    if (!unsaved()) return true;
    alert('保存できていない内容があるため、中止しました。先に「いまの記録を書き出す」で控えを取り、端末の空きを作ってください。');
    return false;
  }
  function importData(ev) {
    var file = ev.target.files[0]; if (!file) return;
    var reader = new FileReader();
    reader.onload = function (e) {
      try {
        if (!readyToReplace()) return;
        var data = JSON.parse(e.target.result);
        var sm = C.importSummary(data), at = sm.at ? new Date(sm.at) : null;
        var what = sm.v8 ? '解いた問題 ' + sm.questions + '問・模擬試験 ' + sm.exams + '回' : '旧版の記録（間違えた問題 ' + sm.legacyWrong + '件）';
        var cur = S.stats(BANK.questions).seen;
        if (!confirm('ファイルの内容: ' + what + (at && !isNaN(at) ? '（' + at.toLocaleString() + ' に書き出し）' : '') + '\nいまの記録: 解いた問題 ' + cur + '問\n\n現在の学習データを、このファイルの内容で置き換えます。（現在のデータは「バックアップから復元」で戻せます）')) return;
        var r = C.importData(store, BANK, data);
        S.load();
        banner('読み込みました（' + what + '）' + (r.migrated ? '。旧版の形式だったため新しい問題IDに移しました' : '') + '。');
        renderHome();
      } catch (err) { S.load(); renderHome(); alert('ファイルを読み込めませんでした: ' + err.message); }
    };
    reader.readAsText(file);
    ev.target.value = '';
  }
  function restoreMenu() {
    var last = store.get(C.KEYS.backupLast, null), v7 = store.get(C.KEYS.backupV7, null);
    var h = '<div class="modal-overlay" onclick="HQ.closeModal(event)"><div class="modal" role="dialog" aria-modal="true"><h3>バックアップから復元</h3><div class="modal-sub">復元すると、現在のデータは「直前のバックアップ」として残ります。</div><div class="modal-options">';
    if (last) h += '<button class="modal-opt" onclick="HQ.restore(\'last\')"><span class="opt-num">直前のバックアップ</span> <span class="opt-desc">' + esc(new Date(last.at).toLocaleString()) + ' ・ ' + esc(last.reason) + '</span></button>';
    if (v7) h += '<button class="modal-opt" onclick="HQ.restore(\'v7\')"><span class="opt-num">旧版から移行する前のデータ</span> <span class="opt-desc">' + esc(new Date(v7.at).toLocaleString()) + '</span></button>';
    if (!last && !v7) h += '<p class="muted">バックアップはまだありません。</p>';
    h += '</div><button class="modal-cancel" onclick="HQ.closeModal()">閉じる</button></div></div>';
    openModal(h);
  }
  function restore(which) {
    if (!confirm('バックアップの内容に戻しますか？')) return;
    closeModal();
    if (!readyToReplace()) return;
    try {
      C.restoreBackup(store, which);
      if (which === 'v7') C.migrate(store, BANK); // 旧版の形式に戻したので、もう一度移行する
      S.load(); banner('バックアップから復元しました。'); renderHome();
    } catch (e) { S.load(); renderHome(); alert(e.message); }
  }
  function resetAll() {
    if (!readyToReplace()) return;
    if (!confirm('すべての学習データをリセットしますか？（直前の状態は「バックアップから復元」で戻せます）')) return;
    try { C.resetAll(store); } catch (e) { alert(e.message); return; }
    S.load(); banner('学習データをリセットしました。'); renderHome();
  }

  window.HQ = {
    home: renderHome, openSubject: openSubject, startSubject: startSubject, startSubjectSmart: startSubjectSmart, startSubtopic: startSubtopic,
    startRandom: startRandom, startToday: startToday, startDue: startDue, openExam: openExam, startSkima: startSkima, startWeak: startWeak, startWrong: startWrong, startBookmarks: startBookmarks,
    startRelated: startRelated, select: select, setConf: setConf, toggleBookmark: toggleBookmark, closeModal: closeModal, confirmCount: confirmCount,
    examMenu: examMenu, subjectExamMenu: subjectExamMenu, startExam: startExam, startMock: startMock, startWrongSet: startWrongSet, examPalette: examPalette, jump: jump, toggleFlag: toggleFlag,
    finishExam: function () { finishExam(false); }, leaveExam: leaveExam, reviewExam: reviewExam,
    backToResults: backToResults,
    practiceIds: function (s) { startPractice('retry', '解き直し', s.split(',').filter(function (id) { return BY[id] && !C.closed(BY[id]); })); },
    practiceSet: function (k) { var ids = S.stubborn(askable())[k] || []; startPractice('retry', k === 'sure' ? '自信ありで間違えた問題' : 'くり返し間違えた問題', ids.slice(0, 20)); },
    resume: resume, discardSession: discardSession, exportData: exportData, exportNow: exportData, retrySave: retrySave, importData: importData, restoreMenu: restoreMenu, restore: restore, resetAll: resetAll,
    setExamDate: function (v) { S.setExamDate(v); renderHome(); },
    dismissReport: function () { S.sync(); S.meta.reportSeen = true; S.saveMeta(); renderHome(); },
    _state: function () { return state; }, _S: S, _store: store,
  };
  window.goPrev = goPrev; window.goNext = goNext; // 既存の下部ナビの onclick
  // role="button" のカードをキーボードでも押せるように
  document.addEventListener('keydown', function (e) {
    var t = e.target;
    if ((e.key === 'Enter' || e.key === ' ') && t && t.getAttribute && t.getAttribute('role') === 'button') { e.preventDefault(); t.click(); }
  });
  renderHome();
})();
