/* HIM Quiz v8 — 学習ロジック（DOMを持たない）。ブラウザでは window.HQCore、Node では module.exports。
 * 保存はすべて localStorage（キー接頭辞 himq_）。問題は永続ID（bank の id）で記録する。 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HQCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var DAY = 86400000;
  var INTERVALS = [0, 1, 3, 7, 14, 30]; // 箱（習熟段階）ごとの次回までの日数
  var MASTER_BOX = 2; // 2日以上に分けて正答し、連続正答2以上で「習熟」
  var LOG_MAX = 2000; // 240問の模擬試験を挟んでも、科目ごとの直近の成績と学習した日が残る長さ
  // 成績を判断する最小の問題数（異なる問題の数）。これより少ない間は割合を出さず、弱いとも言わない
  var MIN_SUBJECT = 10, MIN_UNIT = 5;
  var K = {
    meta: 'himq_v8_meta', q: 'himq_v8_q', bm: 'himq_v8_bm', exams: 'himq_v8_exams', log: 'himq_v8_log',
    legacy: 'himq_v8_legacy', session: 'himq_v8_session', mock: 'himq_v8_mock', broken: 'himq_backup_broken', backupV7: 'himq_backup_v7', backupLast: 'himq_backup_last',
  };
  var CONF = { s: '自信あり', u: '迷った', g: '勘' };

  // ---------- 日付 ----------
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dayKey(ts) { var d = new Date(ts); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function startOfDay(ts) { var d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function parseDate(s) { // 'YYYY-MM-DD' をローカル日付の 0 時として読む
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    if (!m) return null;
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    return isNaN(d.getTime()) ? null : d.getTime();
  }

  // ---------- 保存 ----------
  function Store(ls) { this.ls = ls; this.ok = true; this.locked = {}; } // locked: 読めない中身の控えが取れていないので、上書きしないキー
  Store.prototype.raw = function (k) { try { return this.ls.getItem(k); } catch (e) { return null; } };
  Store.prototype.get = function (k, d) {
    var v = this.raw(k);
    if (v === null || v === undefined) return d;
    try { return JSON.parse(v); } catch (e) { return d; }
  };
  Store.prototype.setRaw = function (k, v) {
    if (this.locked[k]) return false;
    try { this.ls.setItem(k, v); return true; } catch (e) { this.ok = false; return false; }
  };
  Store.prototype.set = function (k, v) { return this.setRaw(k, JSON.stringify(v)); };
  Store.prototype.remove = function (k) { try { this.ls.removeItem(k); } catch (e) { /* noop */ } };
  Store.prototype.keys = function (prefix) {
    var out = [];
    try { for (var i = 0; i < this.ls.length; i++) { var k = this.ls.key(i); if (k && k.indexOf(prefix) === 0) out.push(k); } } catch (e) { /* noop */ }
    return out;
  };
  Store.prototype.snapshot = function (excludeBackups) {
    var data = {}, self = this;
    this.keys('himq_').forEach(function (k) {
      if (excludeBackups && k.indexOf('himq_backup_') === 0) return;
      data[k] = self.raw(k);
    });
    return data;
  };

  // ---------- 問題ごとの記録 ----------
  // n 解答回数 / c 正答 / w 誤答 / s 連続正答 / f 初回の正誤(1/0) / l 最終解答時刻 / cf 最終の自信(s,u,g,'')
  // b 習熟段階(0-5) / d 次回復習推奨時刻 / wf 誤答リストに載っている / cd 誤答後に正答した日(異なる日) / h 直近の履歴 / lw 旧版の誤答から移行
  function emptyRec() { return { n: 0, c: 0, w: 0, s: 0, b: 0, d: 0, wf: 0, cd: [], h: [] }; }
  function cloneRec(r) {
    var o = {}; r = r || emptyRec();
    for (var k in r) if (Object.prototype.hasOwnProperty.call(r, k)) o[k] = Array.isArray(r[k]) ? r[k].map(function (x) { return Array.isArray(x) ? x.slice() : x; }) : r[k];
    if (!o.cd) o.cd = []; if (!o.h) o.h = [];
    ['n', 'c', 'w', 's', 'b', 'd', 'wf'].forEach(function (k) { if (typeof o[k] !== 'number') o[k] = 0; });
    return o;
  }
  // 解答1回分の更新。conf: 's' 自信あり / 'u' 迷った / 'g' 勘 / '' 未入力
  function nextRec(prev, correct, conf, ts, mode) {
    var r = cloneRec(prev);
    var first = r.n === 0;
    var today = dayKey(ts);
    // 端末の時計が進んでいた間の記録（未来の日付）は、「同じ日」「別の日」の判定に使わない
    if (r.lc > ts + DAY) r.lc = 0;
    r.cd = r.cd.filter(function (d) { return d <= today; });
    var sameDayAsLastCorrect = r.lc ? dayKey(r.lc) === today : false;
    r.n++;
    if (first) r.f = correct ? 1 : 0;
    conf = conf || '';
    if (correct) {
      r.c++; r.s++;
      if (conf === 'g') { // 勘で当たった: 覚えていない扱い。誤答リストに入れ、翌日に再出題
        r.b = Math.min(r.b, 1) || 1; r.d = ts + DAY; r.wf = 1; r.cd = [];
      } else {
        if (conf === 'u') { r.b = Math.max(1, r.b); r.d = ts + DAY; } // 迷った: 段階を上げない
        else { if (!sameDayAsLastCorrect || r.b === 0) r.b = Math.min(5, r.b + 1); r.d = ts + INTERVALS[r.b] * DAY; }
        if (r.wf) { // 誤答リストは「異なる2日に正答」するまで外さない
          if (r.cd.indexOf(today) < 0) r.cd.push(today);
          if (r.cd.length >= 2) { r.wf = 0; r.cd = []; r.lw = 0; }
        }
        r.lc = ts;
      }
    } else {
      r.w++; r.s = 0; r.b = 0; r.d = ts; r.wf = 1; r.cd = [];
    }
    r.l = ts; r.cf = conf;
    r.h.push([ts, correct ? 1 : 0, conf, mode || '']);
    if (r.h.length > 8) r.h = r.h.slice(-8);
    return r;
  }
  function isMastered(r) { return !!r && r.b >= MASTER_BOX && r.s >= 2 && !r.wf && r.cf !== 'g'; }
  // 復習の日が来たか。時刻ではなく日付で見る（夜に解いた問題も、翌日の朝から復習に出す）
  // 時計が進んでいた間に付いた記録（解答が未来の日付）は、いつまでも出てこなくならないよう、すぐ復習に出す
  function dayCame(r, now) { return startOfDay(r.d || 0) <= now || (r.l || 0) > now + DAY || r.d > now + (INTERVALS[INTERVALS.length - 1] + 1) * DAY; }
  function isDue(r, now) { return !!r && r.n > 0 && dayCame(r, now); } // 習熟した問題も、次の間隔の日が来たら復習に数える
  function level(r) {
    if (!r || !r.n) return 'new';
    if (r.wf) return 'review';
    if (isMastered(r)) return 'mastered';
    return 'learning';
  }

  // ---------- 状態 ----------
  function asObject(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }
  function asArray(v) { return Array.isArray(v) ? v : []; }
  // 記録の1件ずつの形。壊れた1件で画面が止まらないよう、読むときは外し（元は控える）、取り込みでは断る
  function isObj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function isNum(v) { return typeof v === 'number' && isFinite(v); }
  function every(v, f) { return Array.isArray(v) && v.every(f); }
  var ITEM = {};
  ITEM[K.q] = function (r) {
    return isObj(r) && isNum(r.n) && ['c', 'w', 's', 'b', 'd', 'wf', 'l', 'lc'].every(function (k) { return r[k] === undefined || isNum(r[k]); }) && (r.b === undefined || (r.b >= 0 && r.b < INTERVALS.length)) &&
      (r.cd === undefined || every(r.cd, function (d) { return typeof d === 'string'; })) && (r.h === undefined || every(r.h, function (h) { return Array.isArray(h) && isNum(h[0]) && isNum(h[1]); }));
  };
  ITEM[K.bm] = function (id) { return typeof id === 'string'; };
  ITEM[K.log] = function (e) { return Array.isArray(e) && isNum(e[0]) && typeof e[1] === 'string' && isNum(e[2]); };
  ITEM[K.exams] = function (e) {
    return isObj(e) && isNum(e.at) && typeof e.title === 'string' && isNum(e.pct) && isNum(e.correct) && isNum(e.total) &&
      (e.items === undefined || every(e.items, function (it) { return Array.isArray(it) && typeof it[0] === 'string' && isNum(it[1]); })) &&
      (e.perSubject === undefined || (isObj(e.perSubject) && Object.keys(e.perSubject).every(function (s) { return every(e.perSubject[s], isNum) && e.perSubject[s].length === 2; })));
  };
  function itemsOk(k, v) { return !ITEM[k] || (Array.isArray(v) ? v.every(ITEM[k]) : Object.keys(v).every(function (id) { return ITEM[k](v[id]); })); }
  function clean(k, v) {
    if (itemsOk(k, v)) return v;
    if (Array.isArray(v)) return v.filter(ITEM[k]);
    var o = {}; Object.keys(v).forEach(function (id) { if (ITEM[k](v[id])) o[id] = v[id]; }); return o;
  }
  // 途中の保存（演習・模擬試験）として開ける形か
  function sessionOk(s) {
    return isObj(s) && s.ids && every(s.ids, function (id) { return typeof id === 'string'; }) && s.ids.length > 0 && (!s.answers || isObj(s.answers)) && (!s.conf || isObj(s.conf)) && (!s.snap || isObj(s.snap)) &&
      (!s.exam || (isObj(s.exam) && isNum(s.exam.startedAt) && isNum(s.exam.minutes) && isObj(s.exam.flags)));
  }
  // 読めない記録があれば、空で上書きする前に元の文字列を控える。戻り値は読めなかったキー。
  // 控えが書けなかったキーは、書き込めるようになって控えが取れるまで上書きしない
  function keepBroken(store) {
    var bad = {};
    var asSession = function (v) { return sessionOk(v) ? v : null; };
    store.locked = {};
    [[K.meta, asObject], [K.q, asObject], [K.bm, asArray], [K.exams, asArray], [K.log, asArray], [K.session, asSession], [K.mock, asSession]].forEach(function (x) {
      var raw = store.raw(x[0]);
      if (raw === null || raw === undefined || raw === 'null') return;
      var v; try { v = JSON.parse(raw); } catch (e) { v = undefined; }
      if (v === undefined || x[1](v) !== v || !itemsOk(x[0], v)) bad[x[0]] = raw;
    });
    var keys = Object.keys(bad);
    if (keys.length) {
      var prev = asObject(store.get(K.broken, null)), items = asArray(prev.items);
      var same = items.some(function (it) { return JSON.stringify(it.data) === JSON.stringify(bad); });
      if (!same && !store.set(K.broken, { items: items.concat([{ at: Date.now(), data: bad }]).slice(-3) })) keys.forEach(function (k) { store.locked[k] = 1; });
    }
    return keys;
  }
  function State(store, bank) {
    this.st = store; this.bank = bank;
    this.byId = {};
    var self = this;
    (bank.questions || []).forEach(function (q) { self.byId[q.id] = q; });
    this.load();
  }
  State.prototype.load = function () {
    this.dirty = {}; // 書き込みに失敗して、画面の側にしかないキー
    this.broken = keepBroken(this.st);
    this.meta = this.st.get(K.meta, null); if (!isObj(this.meta)) this.meta = null;
    this.q = clean(K.q, asObject(this.st.get(K.q, {})));
    this.bm = clean(K.bm, asArray(this.st.get(K.bm, [])));
    this.exams = clean(K.exams, asArray(this.st.get(K.exams, [])));
    this.log = clean(K.log, asArray(this.st.get(K.log, [])));
    var self = this; this.seen = {}; SHARED.forEach(function (k) { self.seen[k] = self.st.raw(k); });
    this.legacy = this.st.get(K.legacy, null);
  };
  // 別のタブが書いた記録を、古い内容で上書きしない: 書く前に、保存の中身が前に見たものと違えば読み直す。読み直したら true。
  // このタブで保存できていない分は、読み直した中身に重ねて残す（別のタブで全リセットした場合を除く）
  var SHARED = [K.meta, K.q, K.bm, K.exams, K.log];
  var PROP = {}; PROP[K.meta] = 'meta'; PROP[K.q] = 'q'; PROP[K.bm] = 'bm'; PROP[K.exams] = 'exams'; PROP[K.log] = 'log';
  State.prototype.sync = function () {
    var self = this;
    if (SHARED.every(function (k) { return self.st.raw(k) === self.seen[k]; })) return false;
    var broken = this.broken, mine = {}, dirty = Object.keys(this.dirty), created = this.meta && this.meta.createdAt;
    dirty.forEach(function (k) { mine[k] = self[PROP[k]]; });
    this.load();
    this.broken = broken.concat(this.broken.filter(function (k) { return broken.indexOf(k) < 0; }));
    if (dirty.length && (this.meta && this.meta.createdAt) === created) {
      dirty.forEach(function (k) { self[PROP[k]] = mergeRecords(k, self[PROP[k]], mine[k]); self.dirty[k] = 1; });
    }
    return true;
  };
  // 保存できていない分（mine）を、別のタブが書いた中身（theirs）に重ねる。同じ問題は、後に解いた方を残す
  function mergeRecords(k, theirs, mine) {
    if (k === K.meta) return mine || theirs;
    if (k === K.q) {
      var o = {}; Object.keys(theirs).forEach(function (id) { o[id] = theirs[id]; });
      Object.keys(mine).forEach(function (id) { if (!o[id] || (mine[id].l || 0) > (o[id].l || 0)) o[id] = mine[id]; });
      return o;
    }
    // 模擬試験の解答と結果は、開始時刻で同じものと見る（2 つのタブが別々に採点しても 1 回）
    var idOf = k === K.bm ? function (x) { return x; } : k === K.log ? function (x) { return (x[5] || x[0]) + ' ' + x[1]; } : function (x) { return x.startedAt || x.at; };
    var have = {}, out = theirs.slice(); out.forEach(function (x) { have[idOf(x)] = 1; });
    mine.forEach(function (x) { if (!have[idOf(x)]) out.push(x); });
    if (k === K.log) out = out.sort(function (a, b) { return a[0] - b[0]; }).slice(-LOG_MAX);
    if (k === K.exams) out = out.sort(function (a, b) { return a.at - b.at; }).slice(-30);
    return out;
  }
  // 保存する。成功なら true。失敗したキーは dirty に残し、flush でやり直す
  State.prototype.put = function (k, v) {
    var s = JSON.stringify(v), ok = this.st.setRaw(k, s);
    if (ok) { this.seen[k] = s; delete this.dirty[k]; } else this.dirty[k] = 1;
    return ok;
  };
  State.prototype.unsaved = function () { return Object.keys(this.dirty).length > 0; };
  // 保存できていない分をもう一度書く。すべて書けたら true
  State.prototype.flush = function () {
    if (!this.unsaved()) return true;
    this.sync();
    if (Object.keys(this.st.locked).length) keepBroken(this.st);
    var self = this;
    Object.keys(this.dirty).forEach(function (k) { self.put(k, self[PROP[k]]); });
    return !this.unsaved();
  };
  State.prototype.saveMeta = function () { return this.put(K.meta, this.meta); };
  State.prototype.saveQ = function () { return this.put(K.q, this.q); };
  State.prototype.saveRecords = function () { var ok = this.put(K.q, this.q); return this.put(K.log, this.log) && ok; };
  State.prototype.saveAll = function () {
    var ok = this.put(K.q, this.q);
    ok = this.put(K.bm, this.bm) && ok;
    ok = this.put(K.exams, this.exams) && ok;
    ok = this.put(K.log, this.log) && ok;
    if (this.meta) ok = this.put(K.meta, this.meta) && ok;
    return ok;
  };
  State.prototype.rec = function (id) { return this.q[id] || null; };

  // 解答を記録する。戻り値の before は自信度の付け直し用
  State.prototype.answer = function (id, correct, opts) {
    opts = opts || {};
    var ts = opts.ts || Date.now();
    if (!opts.defer) this.sync();
    var before = this.q[id] ? cloneRec(this.q[id]) : null;
    var entry = [ts, id, correct ? 1 : 0, opts.conf || '', opts.mode || ''];
    // 模擬試験（opts.exam は開始時刻）の採点は、やり直しても 1 回だけ数える。q と log は別々に書くので、別々に確かめる
    var ex = opts.exam, counted = ex && before && asArray(before.ex).indexOf(ex) >= 0;
    var logged = ex && this.log.some(function (e) { return e[5] === ex && e[1] === id; });
    if (ex) entry.push(ex);
    if (!counted) {
      this.q[id] = nextRec(before, correct, opts.conf || '', ts, opts.mode || '');
      if (ex) this.q[id].ex = asArray(this.q[id].ex).concat(ex).slice(-3);
    }
    if (!logged) this.log.push(entry);
    if (this.log.length > LOG_MAX) this.log = this.log.slice(-LOG_MAX);
    if (!opts.defer) { this.saveRecords(); this.flush(); } // defer: 模擬試験の採点。まとめて 1 回だけ書く（saveRecords）
    return { before: before, after: this.q[id], ts: ts };
  };
  // 解答後に自信度を付けた（付け直した）とき: 解答前の記録から計算し直す
  State.prototype.setConfidence = function (id, before, correct, conf, ts, mode) {
    this.sync();
    if (this.q[id] && this.q[id].l > ts) return this.q[id]; // その後に（別のタブで）解き直した記録を巻き戻さない
    this.q[id] = nextRec(before, correct, conf, ts, mode);
    for (var i = this.log.length - 1; i >= 0; i--) { if (this.log[i][1] === id && this.log[i][0] === ts) { this.log[i][3] = conf; break; } }
    this.saveRecords(); this.flush();
    return this.q[id];
  };
  State.prototype.toggleBookmark = function (id) {
    var want = this.bm.indexOf(id) < 0; // 画面に見えている状態を反対にする
    this.sync();
    var i = this.bm.indexOf(id);
    if (want && i < 0) this.bm.push(id); else if (!want && i >= 0) this.bm.splice(i, 1);
    this.put(K.bm, this.bm);
    return want;
  };
  State.prototype.setExamDate = function (s) {
    this.sync();
    // 旧版の引き継ぎが終わっていないときは、済みの印（schema）を付けない
    this.meta = this.meta || (legacyKeys(this.st).length ? {} : { schema: 8 });
    this.meta.examDate = s || null;
    this.saveMeta();
  };
  State.prototype.addExam = function (r) {
    this.sync();
    if (r.startedAt && this.exams.some(function (e) { return e.startedAt === r.startedAt; })) { if (this.dirty[K.exams]) this.put(K.exams, this.exams); return; }
    this.exams.push(r);
    if (this.exams.length > 30) this.exams = this.exams.slice(-30);
    this.put(K.exams, this.exams);
  };

  // 模擬試験の採点を記録する。res は scoreExam の結果に at・startedAt を足したもの。戻り値はすべて保存できたか
  State.prototype.recordExam = function (res) {
    var self = this;
    this.sync();
    res.items.forEach(function (it) { if (it[1] >= 0) self.answer(it[0], !!it[2], { mode: 'exam', ts: res.at, exam: res.startedAt, defer: true }); });
    this.saveRecords();
    this.addExam(res);
    return !this.unsaved();
  };

  // ---------- 集計 ----------
  function proQuestions(bank) { return bank.questions.filter(function (q) { return q.course === '専門'; }); }
  // 法令の改正の日を過ぎて、まだ見直していない問題は、新しく出題しない（記録は消さない）
  function expired(q, now) { return !!(q.review && dayKey(now || Date.now()) >= q.review.date); }
  // 新しく出題しない問題。上の expired と、設定で止めたもの（off。bank/settings.json）
  function closed(q, now) { return !!q.off || expired(q, now); }
  function activeBank(bank, now) {
    var o = {}; for (var k in bank) o[k] = bank[k];
    o.questions = bank.questions.filter(function (q) { return !closed(q, now); });
    return o;
  }
  State.prototype.stats = function (qs, now) {
    now = now || Date.now();
    var self = this, o = { total: qs.length, seen: 0, firstCorrect: 0, n: 0, c: 0, mastered: 0, review: 0, due: 0 };
    qs.forEach(function (q) {
      var r = self.q[q.id];
      if (!r || !r.n) return;
      o.seen++; o.n += r.n; o.c += r.c;
      if (r.f === 1) o.firstCorrect++;
      if (isMastered(r)) o.mastered++;
      if (r.wf) o.review++;
      if (isDue(r, now)) o.due++;
    });
    o.unseen = o.total - o.seen;
    o.coverage = o.total ? o.seen / o.total : 0;
    o.cumAcc = o.n ? o.c / o.n : null;
    o.firstAcc = o.seen ? o.firstCorrect / o.seen : null;
    o.masteryRate = o.total ? o.mastered / o.total : 0;
    return o;
  };
  State.prototype.recentAccuracy = function (n, filterIds) {
    n = n || 50;
    var ev = this.log;
    if (filterIds) ev = ev.filter(function (e) { return filterIds[e[1]]; });
    ev = ev.slice(-n);
    if (!ev.length) return null;
    var c = 0; ev.forEach(function (e) { c += e[2]; });
    return { acc: c / ev.length, n: ev.length };
  };
  // サブトピック（科目×サブトピック）ごとの状況。弱点度は直近3回の正誤から（ラプラス平滑化）
  State.prototype.subtopicStats = function (qs) {
    var self = this, map = {};
    qs.forEach(function (q) {
      var key = q.subject + '|' + q.subtopic;
      var m = map[key] || (map[key] = { key: key, subject: q.subject, subtopic: q.subtopic, total: 0, seen: 0, mastered: 0, rc: 0, rn: 0, n: 0, c: 0 });
      m.total++;
      var r = self.q[q.id];
      if (!r || !r.n) return;
      m.seen++; m.n += r.n; m.c += r.c;
      if (isMastered(r)) m.mastered++;
      (r.h || []).slice(-3).forEach(function (h) { m.rn++; m.rc += h[1]; });
    });
    return Object.keys(map).map(function (k) {
      var m = map[k];
      m.recentAcc = m.rn ? m.rc / m.rn : null;
      m.score = (m.rc + 1) / (m.rn + 2); // 小さいほど弱い
      return m;
    });
  };
  State.prototype.weakSubtopics = function (qs, k, minSeen) {
    minSeen = minSeen || MIN_UNIT;
    return this.subtopicStats(qs).filter(function (m) { return m.seen >= Math.min(minSeen, m.total) && m.rn >= minSeen && m.recentAcc !== null && m.recentAcc < 0.8; })
      .sort(function (a, b) { return a.score - b.score; }).slice(0, k || 3);
  };

  // 誤答の傾向: 問い方（正しいもの／誤っているもの）と形式ごとの、これまでの正答率。解いた問題が少ない区分は enough=false
  State.prototype.tendency = function (qs) {
    var self = this, g = {};
    function add(kind, key, r) {
      var k = kind + ':' + key, m = g[k] || (g[k] = { kind: kind, key: key, seen: 0, n: 0, c: 0 });
      m.seen++; m.n += r.n; m.c += r.c;
    }
    qs.forEach(function (q) {
      var r = self.q[q.id]; if (!r || !r.n) return;
      add('polarity', q.polarity === 'negative' ? 'negative' : 'positive', r);
      add('format', q.format || 'knowledge', r);
    });
    return Object.keys(g).map(function (k) { var m = g[k]; m.acc = m.n ? m.c / m.n : null; m.enough = m.seen >= MIN_SUBJECT; return m; });
  };
  // くり返し間違えた問題（2回以上誤答し、まだ誤答リストにある）と、「自信あり」で間違えた問題（最後の解答）
  State.prototype.stubborn = function (qs) {
    var self = this;
    return {
      repeated: qs.filter(function (q) { var r = self.q[q.id]; return r && r.w >= 2 && r.wf; }).map(function (q) { return q.id; }),
      sure: qs.filter(function (q) { var r = self.q[q.id]; return r && r.n > 0 && r.wf && r.cf === 's' && r.s === 0; }).map(function (q) { return q.id; }),
    };
  };
  // 学習した日ごとの解答数（新しい日から）。残している解答の記録の範囲だけ
  State.prototype.studyDays = function (k, now) {
    var by = {}, order = [], today = dayKey(now || Date.now());
    this.log.forEach(function (e) { var d = dayKey(e[0]); if (d > today) return; /* 時計が進んでいた間の記録 */ if (!by[d]) { by[d] = { day: d, n: 0, c: 0 }; order.push(d); } by[d].n++; by[d].c += e[2]; });
    return order.sort().reverse().slice(0, k || 7).map(function (d) { return by[d]; });
  };
  // 今日解く復習を n 問まで選ぶ。誤答 → 迷った・勘 → 習熟の前 → 習熟した問題（間隔の日が来たもの）の順。
  // 誤答が溜まっていても習熟した問題の確認が止まらないよう、3問以上なら 5問に1問（最低1問）は確認に回す
  State.prototype.reviewQueue = function (qs, n, now) {
    now = now || Date.now();
    var self = this, main = [[], [], []], check = [];
    qs.forEach(function (q) {
      var r = self.q[q.id];
      if (!isDue(r, now)) return;
      if (r.wf) main[0].push(q); else if (isMastered(r)) check.push(q); else main[r.cf === 'u' || r.cf === 'g' ? 1 : 2].push(q);
    });
    var byDue = function (a, b) { return (self.q[a.id].d || 0) - (self.q[b.id].d || 0); };
    var unsure = function (q) { return self.q[q.id].cf === 'u' ? 1 : 0; };
    main = main[0].sort(byDue).concat(main[1].sort(byDue), main[2].sort(byDue));
    check.sort(function (a, b) { return unsure(b) - unsure(a) || byDue(a, b); });
    var k = Math.min(check.length, Math.max(n >= 3 ? Math.max(1, Math.floor(n / 5)) : 0, n - main.length));
    return main.slice(0, Math.max(0, n - k)).concat(check.slice(0, k)).slice(0, n);
  };
  // 復習の日が来た問題（誤答リスト・迷った・勘・習熟の前・習熟後の確認）。誤答を先に、日の早い順
  State.prototype.dueList = function (qs, now) {
    now = now || Date.now();
    var self = this;
    return qs.filter(function (q) { return isDue(self.q[q.id], now); })
      .sort(function (x, y) { var a = self.q[x.id], b = self.q[y.id]; return (b.wf ? 1 : 0) - (a.wf ? 1 : 0) || (a.d || 0) - (b.d || 0); }).map(function (q) { return q.id; });
  };

  // 試験日までの計画: 未習得 ÷ 残り日数
  State.prototype.plan = function (qs, now) {
    now = now || Date.now();
    var ed = this.meta && this.meta.examDate ? parseDate(this.meta.examDate) : null;
    var s = this.stats(qs, now);
    var out = { examDate: this.meta && this.meta.examDate || null, due: s.due, unmastered: s.total - s.mastered, days: null, perDay: null };
    if (ed === null) return out;
    var days = Math.round((ed - startOfDay(now)) / DAY);
    out.days = days;
    if (days <= 0) return out;
    out.perDay = Math.ceil(out.unmastered / days);
    return out;
  };

  // ---------- 出題の組み立て ----------
  function rng(seed) { // 再現できる乱数（テスト用に seed を渡せる）
    if (seed === undefined || seed === null) return Math.random;
    var x = (seed >>> 0) || 1;
    return function () { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; };
  }
  function shuffle(arr, rand) { rand = rand || Math.random; var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // スキマ時間・今日の学習: 復習対象（reviewQueue の順）と未演習を半分ずつ。足りなければ互いに補う
  // 内訳（復習・未演習・それでも足りないときの解き直し）。画面で「何問が復習か」を示すのにも使う
  State.prototype.sessionMix = function (qs, count, now) {
    now = now || Date.now();
    var self = this, due = 0, unseen = 0;
    qs.forEach(function (q) { var r = self.q[q.id]; if (!r || !r.n) unseen++; else if (isDue(r, now)) due++; });
    var review = Math.min(due, Math.ceil(count / 2)), fresh = Math.min(unseen, count - review);
    review = Math.min(due, count - fresh);
    return { review: review, fresh: fresh, again: Math.min(count, qs.length) - review - fresh, due: due };
  };
  State.prototype.smartSession = function (qs, count, opts) {
    opts = opts || {};
    var now = opts.now || Date.now(), rand = rng(opts.seed), self = this;
    var unseen = [], later = [], mastered = [];
    qs.forEach(function (q) {
      var r = self.q[q.id];
      if (!r || !r.n) unseen.push(q);
      else if (isDue(r, now)) return;
      else if (!isMastered(r)) later.push(q);
      else mastered.push(q);
    });
    // 未演習は弱いサブトピックの類題を先に
    var weakKeys = {};
    this.weakSubtopics(qs, 5).forEach(function (m) { weakKeys[m.key] = 1; });
    var u = shuffle(unseen, rand);
    u = u.filter(function (q) { return weakKeys[q.subject + '|' + q.subtopic]; }).concat(u.filter(function (q) { return !weakKeys[q.subject + '|' + q.subtopic]; }));
    var mix = this.sessionMix(qs, count, now);
    var pick = this.reviewQueue(qs, mix.review, now).concat(u.slice(0, mix.fresh));
    var fill = shuffle(later, rand).concat(shuffle(mastered, rand));
    for (var i = 0; pick.length < count && i < fill.length; i++) pick.push(fill[i]);
    return shuffle(pick, rand).map(function (q) { return q.id; });
  };
  // 弱点集中: 弱いサブトピックの誤答→未習得→未演習の類題→その他
  State.prototype.weakSession = function (qs, count, opts) {
    opts = opts || {};
    var rand = rng(opts.seed), self = this;
    var weak = opts.subtopicKeys || this.weakSubtopics(qs, 3).map(function (m) { return m.key; });
    if (!weak.length) return { ids: [], weak: [] };
    var set = {}; weak.forEach(function (k) { set[k] = 1; });
    var inWeak = qs.filter(function (q) { return set[q.subject + '|' + q.subtopic]; });
    var a = [], b = [], c = [], d = [];
    inWeak.forEach(function (q) {
      var r = self.q[q.id];
      if (r && r.wf) a.push(q); else if (r && r.n && !isMastered(r)) b.push(q); else if (!r || !r.n) c.push(q); else d.push(q);
    });
    var pick = shuffle(a, rand).concat(shuffle(b, rand), shuffle(c, rand), shuffle(d, rand)).slice(0, count);
    return { ids: shuffle(pick, rand).map(function (q) { return q.id; }), weak: weak };
  };
  // 誤答リスト。opts.dueOnly を付けると、次回復習推奨日（d）が来た問題だけを返す（間隔を空けて再出題するため）
  State.prototype.wrongList = function (qs, opts) {
    var self = this, dueOnly = !!(opts && opts.dueOnly), now = (opts && opts.now) || Date.now();
    return qs.filter(function (q) { var r = self.q[q.id]; return r && r.wf && (!dueOnly || dayCame(r, now)); })
      .sort(function (x, y) { return (self.q[x.id].d || 0) - (self.q[y.id].d || 0); }).map(function (q) { return q.id; });
  };
  // 復習の予定: 誤答リストの問題（all なら復習に回るすべての問題）を、次回復習推奨日ごとに数える（今日まで／明日／2〜7日後／それより先）
  State.prototype.reviewSchedule = function (qs, now, all) {
    now = now || Date.now();
    var self = this, t0 = startOfDay(now), o = { due: 0, tomorrow: 0, week: 0, later: 0, total: 0 };
    qs.forEach(function (q) {
      var r = self.q[q.id];
      if (!r || !(all ? r.n > 0 : r.wf)) return;
      o.total++;
      var d = r.d || 0;
      if (dayCame(r, now)) o.due++;
      else if (d < t0 + 2 * DAY) o.tomorrow++;
      else if (d < t0 + 8 * DAY) o.week++;
      else o.later++;
    });
    return o;
  };

  // ---------- 模擬試験 ----------
  var EXAM_TYPES = {
    full: { title: '全範囲模擬試験', count: 50, minutes: 60 },
    subject: { title: '科目別模擬試験', count: 20, minutes: 25 },
    icd: { title: 'ICD-10集中', count: 30, minutes: 40 },
    summary: { title: '退院時要約集中', count: 16, minutes: 30 },
  };
  function buildExam(bank, type, opts) {
    opts = opts || {};
    var rand = rng(opts.seed), conf = EXAM_TYPES[type];
    if (!conf) throw new Error('unknown exam type ' + type);
    var pro = proQuestions(bank), ids = [];
    if (type === 'full') {
      var bySub = {};
      pro.forEach(function (q) { (bySub[q.subject] = bySub[q.subject] || []).push(q); });
      var subs = Object.keys(bySub).sort();
      var total = pro.length, n = Math.min(conf.count, total), alloc = {}, used = 0;
      subs.forEach(function (s) { alloc[s] = Math.min(bySub[s].length, Math.max(2, Math.floor(n * bySub[s].length / total))); used += alloc[s]; });
      var order = shuffle(subs, rand), i = 0;
      while (used < n && i < 1000) { var s = order[i % order.length]; if (alloc[s] < bySub[s].length) { alloc[s]++; used++; } i++; }
      while (used > n) { var s2 = order[i % order.length]; if (alloc[s2] > 1) { alloc[s2]--; used--; } i++; }
      subs.forEach(function (s) { ids = ids.concat(shuffle(bySub[s], rand).slice(0, alloc[s]).map(function (q) { return q.id; })); });
      ids = shuffle(ids, rand);
    } else if (type === 'subject') {
      ids = shuffle(pro.filter(function (q) { return q.subject === opts.subject; }), rand).slice(0, conf.count).map(function (q) { return q.id; });
    } else if (type === 'icd') {
      ids = shuffle(pro.filter(function (q) { return q.subject === 'S11' || q.subject === 'S12'; }), rand).slice(0, conf.count).map(function (q) { return q.id; });
    } else if (type === 'summary') {
      var byCase = {};
      pro.forEach(function (q) { if (q.caseId) (byCase[q.caseId] = byCase[q.caseId] || []).push(q); });
      var cases = shuffle(Object.keys(byCase).sort(), rand);
      for (var c = 0; c < cases.length && ids.length < conf.count; c++) ids = ids.concat(byCase[cases[c]].map(function (q) { return q.id; }));
    }
    // 問題数が規定より少ないときは時間も比例して短くする（1問あたりの時間は同じ）
    return { type: type, title: conf.title, ids: ids, minutes: ids.length >= conf.count ? conf.minutes : Math.max(5, Math.round(conf.minutes * ids.length / conf.count)) };
  }
  // 模擬試験で落とした単元（科目×サブトピック）。落とした数の多い順。未解答は分けて数える
  function examUnits(bank, res) {
    var byId = {}, map = {}; bank.questions.forEach(function (q) { byId[q.id] = q; });
    (res.items || []).forEach(function (it) {
      var q = byId[it[0]]; if (!q) return;
      var k = q.subject + '|' + q.subtopic, m = map[k] || (map[k] = { key: k, subject: q.subject, subtopic: q.subtopic, total: 0, wrong: 0, blank: 0, ids: [] });
      m.total++;
      if (it[1] < 0) m.blank++; else if (!it[2]) { m.wrong++; m.ids.push(q.id); }
    });
    return Object.keys(map).map(function (k) { return map[k]; }).filter(function (m) { return m.wrong > 0; })
      .sort(function (a, b) { return b.wrong - a.wrong || b.wrong / b.total - a.wrong / a.total || (a.key < b.key ? -1 : 1); });
  }
  function scoreExam(bank, ids, answers) {
    var byId = {}; bank.questions.forEach(function (q) { byId[q.id] = q; });
    var r = { total: ids.length, correct: 0, unanswered: 0, perSubject: {}, items: [] };
    ids.forEach(function (id) {
      var q = byId[id]; if (!q) return;
      var a = answers[id]; var ok = a !== undefined && a !== null && a === q.answer;
      if (a === undefined || a === null) r.unanswered++;
      if (ok) r.correct++;
      var ps = r.perSubject[q.subject] || (r.perSubject[q.subject] = [0, 0]);
      ps[1]++; if (ok) ps[0]++;
      r.items.push([id, (a === undefined || a === null) ? -1 : a, ok ? 1 : 0]);
    });
    r.pct = r.total ? Math.round(r.correct / r.total * 100) : 0;
    return r;
  }

  // ---------- 240問の模擬試験（本アプリ独自の構成。設定で変えられる） ----------
  // 認定試験・科目試験の問題数は公式の公開資料で確認できない（docs/exam-research.md §8）。ここの数字は公式の構成ではない。
  // total: 出題数 / minutes: 制限時間 / course: 出題する課程 / split: 'equal'（科目に均等）か 'proportional'（バンクの問題数に比例）
  // perSubject: { 科目ID: 問題数 } を書くと split より優先し、合計が出題数になる / order: 'subject'（科目順）か 'shuffled'
  var MOCK_CONFIG = { type: 'mock240', title: '240問 模擬試験', total: 240, minutes: 288, course: '専門', split: 'equal', perSubject: null, order: 'subject' };
  function mockConfig(over) {
    var c = {}, k;
    for (k in MOCK_CONFIG) c[k] = MOCK_CONFIG[k];
    for (k in (over || {})) if (over[k] !== undefined) c[k] = over[k];
    return c;
  }
  // 科目ごとの出題数を決める（乱数を使わない。同じ入力なら同じ結果）。avail: { 科目ID: 出題できる問題数 }
  // ある科目の問題が配分に足りないときは、その科目は全問を出し、足りない分をほかの科目へ科目順に1問ずつ回す。
  // バンク全体が出題数に足りないときは、あるだけを出す（complete: false）。
  function allocateMock(avail, cfg) {
    cfg = mockConfig(cfg);
    var subs = Object.keys(avail).filter(function (s) { return avail[s] > 0; }).sort();
    var want = {}, alloc = {}, total, sumAvail = 0;
    subs.forEach(function (s) { sumAvail += avail[s]; want[s] = 0; });
    if (cfg.perSubject) {
      total = 0;
      Object.keys(cfg.perSubject).sort().forEach(function (s) { var n = Math.max(0, Math.floor(cfg.perSubject[s]) || 0); want[s] = n; total += n; });
    } else {
      total = Math.max(0, Math.floor(cfg.total) || 0);
      if (subs.length && cfg.split === 'proportional') { // 最大剰余法
        var rest = total, fr = [];
        subs.forEach(function (s) { var x = total * avail[s] / sumAvail; want[s] = Math.floor(x); rest -= want[s]; fr.push([s, x - Math.floor(x)]); });
        fr.sort(function (a, b) { return b[1] - a[1] || (a[0] < b[0] ? -1 : 1); });
        for (var i = 0; i < rest; i++) want[fr[i % fr.length][0]]++;
      } else if (subs.length) { // 均等。割り切れない分は科目順に1問ずつ
        var base = Math.floor(total / subs.length), rem = total - base * subs.length;
        subs.forEach(function (s, j) { want[s] = base + (j < rem ? 1 : 0); });
      }
    }
    var used = 0, shortages = [];
    Object.keys(want).sort().forEach(function (s) {
      var have = avail[s] || 0;
      alloc[s] = Math.min(want[s], have); used += alloc[s];
      if (want[s] > have) shortages.push({ subject: s, want: want[s], have: have });
    });
    var moved = 0, progressed = true;
    while (used < total && progressed) {
      progressed = false;
      for (var k = 0; k < subs.length && used < total; k++) {
        if (alloc[subs[k]] < avail[subs[k]]) { alloc[subs[k]]++; used++; moved++; progressed = true; }
      }
    }
    Object.keys(alloc).forEach(function (s) { if (!alloc[s]) delete alloc[s]; });
    return { alloc: alloc, want: want, total: used, requested: total, shortages: shortages, redistributed: moved, complete: used === total };
  }
  // 出題を組む。opts.seed を渡すと同じ出題を再現できる（渡さなければ種を作って返す）
  function buildMock(bank, cfg, opts) {
    cfg = mockConfig(cfg); opts = opts || {};
    var seed = (opts.seed === undefined || opts.seed === null) ? (Math.floor(Math.random() * 4294967295) + 1) : opts.seed;
    var rand = rng(seed), bySub = {}, avail = {};
    bank.questions.forEach(function (q) { if (!cfg.course || q.course === cfg.course) (bySub[q.subject] = bySub[q.subject] || []).push(q); });
    Object.keys(bySub).forEach(function (s) { avail[s] = bySub[s].length; });
    var plan = allocateMock(avail, cfg), ids = [];
    Object.keys(plan.alloc).sort().forEach(function (s) {
      ids = ids.concat(shuffle(bySub[s], rand).slice(0, plan.alloc[s]).map(function (q) { return q.id; }));
    });
    if (cfg.order === 'shuffled') ids = shuffle(ids, rand);
    // 出題数が規定より少ないときは時間も比例して短くする（1問あたりの時間は同じ）
    var minutes = plan.complete || !plan.requested ? cfg.minutes : Math.max(5, Math.round(cfg.minutes * ids.length / plan.requested));
    return { type: cfg.type, title: cfg.title, ids: ids, minutes: minutes, seed: seed, alloc: plan.alloc, requested: plan.requested, shortages: plan.shortages, complete: plan.complete };
  }

  // ---------- 模擬試験の時間 ----------
  // 従来の模擬試験: 開始時刻からの経過（中断中も進む）。pausable な試験（240問）: 解いている間だけ進む。
  // elapsedMs は保存した時点までの経過、runningSince はそこから先を数え始めた時刻（中断中は null）。
  function examRemainingMs(exam, now) {
    var limit = (exam.minutes || 0) * 60000;
    if (!exam.pausable) return Math.min(limit, Math.max(0, (exam.startedAt || 0) + limit - now));
    var run = exam.runningSince ? Math.max(0, now - exam.runningSince) : 0;
    return Math.max(0, limit - (exam.elapsedMs || 0) - run);
  }
  function examElapsedMs(exam, now) {
    if (!exam.pausable) return Math.max(0, now - (exam.startedAt || now));
    return (exam.elapsedMs || 0) + (exam.runningSince ? Math.max(0, now - exam.runningSince) : 0);
  }
  // 経過を確定する（保存の直前に呼ぶ）。running=false で中断
  function examCheckpoint(exam, now, running) {
    if (!exam.pausable) return exam;
    exam.elapsedMs = examElapsedMs(exam, now);
    exam.runningSince = running === false ? null : now;
    return exam;
  }
  // 途中保存（saved）が、いま解いている模擬試験（exam）のものか。別のタブで採点・破棄された後の古いタブを見分ける
  function sameMock(saved, exam) {
    return !!(saved && saved.exam && exam && saved.exam.seed === exam.seed && saved.exam.startedAt === exam.startedAt);
  }
  // 保存から読み直したとき: 閉じていた間は数えない
  function examResume(exam, now) {
    if (exam.pausable) exam.runningSince = now;
    return exam;
  }

  // ---------- 旧版（v2: 章ID＋配列インデックス）からの移行 ----------
  function legacyKeys(store) {
    return store.keys('himq_').filter(function (k) { return /^himq_(score_\d+|wrong|bookmarks)$/.test(k); });
  }
  function migrate(store, bank, now) {
    now = now || Date.now();
    var meta = store.get(K.meta, null);
    if (meta && meta.schema >= 8) return { migrated: false, reason: 'already' };
    var lk = legacyKeys(store);
    var report = { at: now, wrong: { total: 0, mapped: 0, inactive: 0, unknown: 0 }, bookmarks: { total: 0, mapped: 0, inactive: 0, unknown: 0 }, scores: 0 };
    if (!lk.length) {
      store.set(K.meta, { schema: 8, createdAt: now });
      return { migrated: false, reason: 'no-legacy' };
    }
    // 1) 移行前のデータを丸ごと退避（復元できるように）
    var backup = { at: now, reason: '旧版からの移行前', data: store.snapshot(true) };
    // 控えと移した記録が書けなければ、済みの印を付けない（次に開いたときにやり直す。旧版の記録は消さない）
    var failed = { migrated: false, reason: 'no-space' };
    if (!store.get(K.backupV7, null) && !store.set(K.backupV7, backup)) return failed;
    var map = bank.legacyMap || {};
    var q = store.get(K.q, {}) || {};
    function resolve(item, bucket) {
      bucket.total++;
      if (!item || typeof item.chId !== 'number' || typeof item.qIdx !== 'number') { bucket.unknown++; return null; }
      var m = map[item.chId + '_' + item.qIdx];
      if (!m) { bucket.unknown++; return null; }
      if (m.active) bucket.mapped++; else bucket.inactive++;
      return m.id;
    }
    // 2) 誤答リスト → 問題IDの誤答フラグ（いつ解いたかは不明なので、今すぐ復習対象）
    (store.get('himq_wrong', []) || []).forEach(function (w) {
      var id = resolve(w, report.wrong);
      if (!id) return;
      var r = cloneRec(q[id] || emptyRec());
      r.n = Math.max(r.n, 1); r.w = Math.max(r.w, 1); r.s = 0; r.b = 0; r.d = now; r.wf = 1; r.cd = []; r.lw = 1;
      if (r.f === undefined) r.f = 0;
      q[id] = r;
    });
    // 3) ブックマーク → 問題ID
    var bm = store.get(K.bm, []) || [];
    (store.get('himq_bookmarks', []) || []).forEach(function (b) {
      var id = resolve(b, report.bookmarks);
      if (id && bm.indexOf(id) < 0) bm.push(id);
    });
    // 4) 章別スコアは問題単位に分解できないので、旧版の記録として保存
    var chapters = {};
    lk.forEach(function (k) {
      var m = /^himq_score_(\d+)$/.exec(k);
      if (m) { chapters[m[1]] = store.get(k, { correct: 0, total: 0 }); report.scores++; }
    });
    if (!store.set(K.q, q) || !store.set(K.bm, bm) || !store.set(K.legacy, { chapters: chapters, chapterNames: bank.legacyChapters || {}, at: now })) return failed;
    if (!store.set(K.meta, { schema: 8, migratedAt: now, migratedFrom: 'v2', report: report, examDate: (meta && meta.examDate) || null })) return failed;
    return { migrated: true, report: report };
  }

  // ---------- 入出力・バックアップ ----------
  // state を渡すと、保存できていない記録は画面の側の内容を書き出す
  function exportData(store, bank, now, state) {
    var data = store.snapshot(true);
    if (state) Object.keys(state.dirty).forEach(function (k) { data[k] = JSON.stringify(state[PROP[k]]); });
    data._format = 'him-quiz';
    data._version = 'him-quiz-v8';
    data._exportDate = new Date(now || Date.now()).toISOString();
    data._bankVersion = bank.version;
    data._totalQuestions = bank.questions.length;
    var broken = store.get(K.broken, null); if (broken) data._unreadable = broken; // 読めなかった記録の控え（読み込みでは使わない）
    return data;
  }
  function backupNow(store, reason, now) {
    var b = { at: now || Date.now(), reason: reason, data: store.snapshot(true) };
    // 控えが取れないまま置き換え・消去へ進まない（容量不足のときに記録を失わないため）
    if (!store.set(K.backupLast, b)) throw new Error('いまの記録の控えを端末に保存できないため、中止しました。記録は変わっていません');
    return b;
  }
  // 記録を data の中身に入れ替える。先にすべて書き、書けたときだけ余分なキーを消す（書けないのに消えることがないように）
  function replaceAll(store, data) {
    var next = {};
    Object.keys(data).forEach(function (k) {
      if (k.indexOf('himq_') !== 0 || k.indexOf('himq_backup_') === 0) return;
      next[k] = typeof data[k] === 'string' ? data[k] : JSON.stringify(data[k]);
    });
    var ok = true;
    Object.keys(next).forEach(function (k) { ok = store.setRaw(k, next[k]) && ok; });
    if (ok) store.keys('himq_').forEach(function (k) { if (k.indexOf('himq_backup_') !== 0 && next[k] === undefined) store.remove(k); });
    return ok;
  }
  // 入れ替えに失敗したあとで元に戻し、実際に戻ったかを確かめて、その通りに伝える
  function putBack(store, before, what) {
    replaceAll(store, before);
    var same = Object.keys(before).every(function (k) { return store.raw(k) === before[k]; });
    throw new Error('端末の空きが足りず（または保存が使えず）、' + what + 'できませんでした。' + (same ? '記録は' + what + '前のままです' : '一部の記録が' + what + '前に戻せていません。端末の空きを作ってから、「バックアップから復元」の「直前のバックアップ」で戻してください'));
  }
  function parsed(v) { return typeof v === 'string' ? JSON.parse(v) : v; }
  // 壊れたファイルで、いまの記録を置き換えない
  function checkImport(data, keys) {
    // 全部の書き出しには必ず設定（meta）が入る。解いた記録も設定もない断片で、いまの記録を置き換えない
    if (keys.some(function (k) { return k.indexOf('himq_v8_') === 0; }) && data[K.q] === undefined && data[K.meta] === undefined) throw new Error('学習の記録がそろっていません');
    keys.forEach(function (k) {
      var v; try { v = parsed(data[k]); } catch (e) { throw new Error('ファイルの中の記録（' + k + '）が壊れています'); }
      if ((k === K.q && asObject(v) !== v) || ((k === K.bm || k === K.exams || k === K.log || k === 'himq_wrong' || k === 'himq_bookmarks') && asArray(v) !== v) || (k === K.meta && !isObj(v))) throw new Error('ファイルの中の記録（' + k + '）の形が違います');
      if (k === K.meta && isNum(v.schema) && v.schema > 8) throw new Error('このアプリより新しい版で書き出されたファイルです。ページを再読み込みして、新しい版で読み込んでください');
      if (!itemsOk(k, v) || ((k === K.session || k === K.mock) && v !== null && !sessionOk(v))) throw new Error('ファイルの中の記録（' + k + '）に、読めない項目があります');
    });
  }
  function importKeys(data) {
    if (!isObj(data)) throw new Error('形式が違います');
    var keys = Object.keys(data).filter(function (k) { return k.indexOf('himq_') === 0 && k.indexOf('himq_backup_') !== 0; });
    if (!keys.length) throw new Error('HIM Quiz の学習データが含まれていません');
    checkImport(data, keys);
    return keys;
  }
  // 取り込む前に見せる中身の要約。取り込めないファイルは、確認を出す前にここで断る
  function importSummary(data) {
    importKeys(data);
    var get = function (k, d) { try { return data[k] === undefined ? d : parsed(data[k]); } catch (e) { return d; } };
    var q = asObject(get(K.q, {}));
    return { questions: Object.keys(q).filter(function (id) { return q[id] && q[id].n > 0; }).length, exams: asArray(get(K.exams, [])).length, legacyWrong: asArray(get('himq_wrong', [])).length, at: data._exportDate || null, v8: Object.keys(data).some(function (k) { return k.indexOf('himq_v8_') === 0; }) };
  }
  // 旧版(v2)・v8 どちらの書き出しファイルも受け付ける。取り込み前の状態は himq_backup_last に退避
  function importData(store, bank, data, now) {
    var keys = importKeys(data);
    var before = backupNow(store, '取り込み前', now);
    if (!replaceAll(store, data)) putBack(store, before.data, '取り込み');
    var hasV8 = keys.some(function (k) { return k.indexOf('himq_v8_') === 0; });
    var res = { count: keys.length, migrated: false };
    if (!hasV8) { var m = migrate(store, bank, now); res.migrated = m.migrated; res.report = m.report; }
    return res;
  }
  function restoreBackup(store, which, now) {
    var key = which === 'v7' ? K.backupV7 : K.backupLast;
    var b = store.get(key, null);
    if (!b || !b.data) throw new Error('バックアップがありません');
    var cur = backupNow(store, '復元前', now); // 控えが書けなければ、ここで中止する
    if (!replaceAll(store, b.data)) {
      if (which !== 'v7') store.set(K.backupLast, b); // 戻し先にしていた控えを残す
      putBack(store, cur.data, '復元');
    }
    return b;
  }
  function resetAll(store, now) {
    backupNow(store, '全リセット前', now);
    store.keys('himq_').forEach(function (k) { if (k.indexOf('himq_backup_') !== 0) store.remove(k); });
    store.set(K.meta, { schema: 8, createdAt: now || Date.now() });
  }

  return {
    DAY: DAY, INTERVALS: INTERVALS, MASTER_BOX: MASTER_BOX, KEYS: K, CONF: CONF, MIN_SUBJECT: MIN_SUBJECT, MIN_UNIT: MIN_UNIT, EXAM_TYPES: EXAM_TYPES,
    Store: Store, State: State, nextRec: nextRec, isMastered: isMastered, isDue: isDue, level: level, emptyRec: emptyRec,
    dayKey: dayKey, parseDate: parseDate, startOfDay: startOfDay, shuffle: shuffle, rng: rng,
    proQuestions: proQuestions, expired: expired, closed: closed, activeBank: activeBank, buildExam: buildExam, scoreExam: scoreExam, examUnits: examUnits, sessionOk: sessionOk, importSummary: importSummary,
    MOCK_CONFIG: MOCK_CONFIG, mockConfig: mockConfig, allocateMock: allocateMock, buildMock: buildMock,
    examRemainingMs: examRemainingMs, examElapsedMs: examElapsedMs, examCheckpoint: examCheckpoint, examResume: examResume, sameMock: sameMock,
    migrate: migrate, exportData: exportData, importData: importData, backupNow: backupNow, restoreBackup: restoreBackup, resetAll: resetAll,
  };
});
