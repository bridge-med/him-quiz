// 検証台帳（bank/verification-ledger.json）の読み書きと検査。
// 台帳は、公開している問題ごとに「検証の状況・確認日・確認者の種別」を持つ。問題データ本体には書かない。
// 根拠資料（sources）と基準時点（asOf）は問題データが正で、台帳には写さない。台帳は id で問題を指す。
// 公開バンク（data/bank.js）には入れない。利用者の画面には出さない。
import fs from 'node:fs';
import path from 'node:path';

export const LEDGER_REL = path.join('bank', 'verification-ledger.json');

// 検証の状況。上から順に「確かめた度合いが弱い」。
export const STATUSES = {
  unverified: '未検証。この台帳に記録できる確認を、まだしていない。',
  'ai-resolve-match': 'AI の解き直しで一致。正答と解説を見ない AI の答えが、登録された正答と同じだった。明らかな誤りが検出されなかった、という意味だけを持つ。医学的・学術的・制度的な正しさの根拠ではない。',
  'ai-resolve-mismatch': 'AI の解き直しで不一致・要確認。finding に切り分けの見立てを書く。正答は変えない。',
  'source-checked': '原典と照合済み。出典の本文をこの確認の日に取り寄せ、正答がその記述と合うことを確かめた。evidence に、見た資料と箇所を書く。資料そのものが最新で正しいことまでは示さない。',
  'human-reviewed': '人の確認済み。checker に人の種別を書く。',
};

// 確認者の種別
export const CHECKERS = {
  ai: 'AI（問題を作った担当とは別の担当）。人の専門家ではない。',
  'human-staff': '人（運営の担当者）',
  'human-expert': '人（その分野の資格・実務経験を持つ専門家）',
};

// 不一致の切り分け
export const FINDINGS = {
  'answer-suspect': '正答の誤りの疑い',
  ambiguous: '設問が曖昧・複数正答の疑い',
  'solver-error': '解いた側の誤り',
  unresolved: '切り分け未了（原典を確かめられていない）',
};

// 出典 URL の到達確認の区分
export const URL_RESULTS = {
  ok: '200 で応答した',
  redirect: '転送の後に 200 で応答した',
  'not-found': '404 または 410 で応答した',
  unreachable: 'この環境から到達できなかった（通信の制限・拒否・時間切れ・その他の応答）。リンク切れとは断定しない',
};

const DATE = /^\d{4}-\d{2}-\d{2}$/;

export function loadLedger(root) {
  return JSON.parse(fs.readFileSync(path.join(root, LEDGER_REL), 'utf8'));
}

// entries と sourceUrls は 1 件 1 行で書く（差分を読めるようにするため）
export function serializeLedger(ledger) {
  const { entries, sourceUrls, ...head } = ledger;
  const lines = (obj) => Object.keys(obj).sort().map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(obj[k])}`).join(',\n');
  let out = JSON.stringify(head, null, 1).replace(/\n}$/, '');
  out += `,\n "sourceUrls": {\n${lines(sourceUrls || {})}\n }`;
  out += `,\n "entries": {\n${lines(entries)}\n }\n}\n`;
  return out;
}

export function saveLedger(root, ledger) {
  fs.writeFileSync(path.join(root, LEDGER_REL), serializeLedger(ledger));
}

// 解き直しの答え（{ id, a }。a は元の選択肢の番号、0 始まり）を登録された正答と突き合わせ、台帳の項目を書きかえる。
export function recordAnswers(ledger, questions, rows, { date, run }) {
  const byId = new Map(questions.map((q) => [q.id, q])), n = { match: 0, mismatch: 0, skipped: 0 };
  for (const r of rows) {
    const q = byId.get(r.id), cur = ledger.entries[r.id];
    if (!q || q.status !== 'verified') throw new Error(`${r.id} は公開している問題ではない`);
    if (cur && (cur.status === 'source-checked' || cur.status === 'human-reviewed')) { n.skipped++; continue; }
    const ok = r.a === q.answer;
    ledger.entries[r.id] = {
      status: ok ? 'ai-resolve-match' : 'ai-resolve-mismatch', checkedAt: date, checker: 'ai', run,
      ...(ok ? {} : { finding: 'unresolved', note: `解いた側の答えは選択肢 ${r.a + 1}` }),
      ...(cur?.asOfReview ? { asOfReview: cur.asOfReview } : {}), // 基準時点の見直しは、解き直しと関わりなく残す
    };
    n[ok ? 'match' : 'mismatch']++;
  }
  return n;
}

// 台帳と問題の対応、項目の形を検査する。問題の配列は生成元（bank/questions）の全問。
export function validateLedger(ledger, questions) {
  const errs = [];
  const byId = new Map(questions.map((q) => [q.id, q]));
  const entries = ledger.entries || {};
  for (const q of questions) if (q.status === 'verified' && !entries[q.id]) errs.push(`${q.id}: 公開している問題が台帳にない`);
  for (const [id, e] of Object.entries(entries)) {
    const q = byId.get(id);
    if (!q) { errs.push(`${id}: 台帳にあるが、問題がない`); continue; }
    if (q.status !== 'verified') errs.push(`${id}: 公開していない問題（${q.status}）が台帳にある`);
    if (!Object.hasOwn(STATUSES, e.status)) { errs.push(`${id}: 不明な検証の状況 ${e.status}`); continue; }
    if (e.status === 'unverified') {
      if (e.checkedAt || e.checker) errs.push(`${id}: 未検証なのに確認日・確認者がある`);
    } else {
      if (!DATE.test(e.checkedAt || '')) errs.push(`${id}: 確認日（checkedAt, YYYY-MM-DD）がない`);
      if (!Object.hasOwn(CHECKERS, e.checker)) errs.push(`${id}: 確認者の種別（checker）が不明`);
    }
    if (e.status.startsWith('ai-') && e.checker && e.checker !== 'ai') errs.push(`${id}: AI の解き直しの確認者は ai`);
    if (e.status === 'human-reviewed' && !String(e.checker || '').startsWith('human-')) errs.push(`${id}: 人の確認済みの確認者は human-*`);
    if (e.status === 'ai-resolve-mismatch' && !Object.hasOwn(FINDINGS, e.finding)) errs.push(`${id}: 不一致には切り分け（finding）が要る`);
    if (e.status === 'source-checked' && !e.evidence) errs.push(`${id}: 原典と照合済みには、見た資料と箇所（evidence）が要る`);
    if (e.finding !== undefined && !Object.hasOwn(FINDINGS, e.finding)) errs.push(`${id}: 不明な切り分け ${e.finding}`);
    if (e.asOfReview !== undefined && !(e.asOfReview && e.asOfReview.reason)) errs.push(`${id}: asOfReview には理由（reason）が要る`);
    for (const k of Object.keys(e)) if (!['status', 'checkedAt', 'checker', 'run', 'finding', 'note', 'evidence', 'asOfReview'].includes(k)) errs.push(`${id}: 不明な項目 ${k}`);
  }
  // 出典 URL の記録は、公開している問題の出典にある URL だけを持つ
  const urls = new Set();
  for (const q of questions) if (q.status === 'verified') for (const s of q.sources || []) urls.add(s.url);
  for (const [u, r] of Object.entries(ledger.sourceUrls || {})) {
    if (!urls.has(u)) errs.push(`sourceUrls: 公開している問題の出典にない URL ${u}`);
    if (!Object.hasOwn(URL_RESULTS, r.result)) errs.push(`sourceUrls: 不明な区分 ${r.result}（${u}）`);
    if (!DATE.test(r.checkedAt || '')) errs.push(`sourceUrls: 確認日がない（${u}）`);
  }
  return errs;
}

export function summarize(ledger) {
  const by = {};
  for (const e of Object.values(ledger.entries)) by[e.status] = (by[e.status] || 0) + 1;
  return by;
}
