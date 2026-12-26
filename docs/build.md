# ビルドと公開の経路（v8）

## 正規の経路

```
bank/questions/*.json ─┐
bank/cases.json       ─┼─ node tools/build.mjs ─→ data/bank.js（verified のみ）
bank/subjects.json    ─┤                        ─→ data/icd-ref.json（使っているICDコードと公式名称）
bank/settings.json    ─┘（出題の設定）
js/core.js, js/app.js ──────────────────────────→ index.html の読み込み版（?v=ハッシュ）を更新
```

- **生成元**: `bank/`。問題は科目ごとのJSON（`bank/questions/S01.json` …）。status が `verified`・`provisional`・`rejected` のすべてを含む。
- **公開物**: `data/bank.js`。`verified` の問題だけ。直接編集しない。
- **乖離の検出**: `node tools/build.mjs --check` が、生成元から作り直した内容と、コミットされている `data/bank.js`・`index.html` の読み込み版・`data/icd-ref.json` を比べる。違えば失敗する。
- **CI**: `.github/workflows/check.yml`（PR と master への push）で `--check` と `node --test tests/*.test.mjs` を実行する。
- **デプロイ**: `.github/workflows/deploy.yml`（master への push）。同じ検査とテストに通ったときだけ、アプリ本体（`index.html`・`404.html`・`js/`・`data/`）を GitHub Pages に公開する。公開するものは名指しで選ぶ。アプリが新しいファイルを読むようにしたら、`deploy.yml` の一覧にも足す。

## 問題を追加・修正する手順

1. 問題を作る・直す（作業ディレクトリの生成・監査の結果を `node tools/merge-results.mjs` で `bank/` に反映する。手で直すときも `bank/questions/*.json` を直す）
2. `node tools/validate.mjs bank/questions/S01.json --require-id`（一次資料キャッシュがある環境では引用の照合も行う）
3. `node tools/build.mjs`
4. `node --test tests/*.test.mjs` と、手元で `node tests/e2e/e2e.mjs`
5. `node tools/stats.mjs > docs/bank-stats.md`
6. コミット

`verified` にする条件は `docs/audit-report.md` の「検証の方法」に書いた。条件を満たさない問題は `provisional` か `rejected` のまま残り、公開されない。

## 法令の改正で見直す問題

`bank/review-due.json` に、問題の id・期限の日・根拠の条文を書く。公開バンクに入り、解説の先頭に改正の日が出る。期限の日からは、画面がその問題を新しい出題（今日の学習・復習・ランダム・科目・模擬試験）から外し、外している数を示す。ブックマークと過去の模擬試験の結果からは見られ、記録は消さない。CI は警告を出すだけで、公開は止めない。問題を直すか、変わらないと確かめたら一覧から外す。

## 旧版から引き継いだ332問を、出題から外す・戻す

`bank/settings.json` の `askLegacy` を1行だけ変える。2026-12-26 から `false`（出題しない。経営者の決定。作ったときの出典を確かめられないため）。

1. `askLegacy` を変える（`false` = 外す、`true` = 戻す）。戻すのは、出どころを確かめられたときだけ
2. `node tools/build.mjs`
3. テスト（CI と同じもの）。どちらの設定でも、そのまま通る
4. bridge-lp の2か所の数（`him-quiz/index.html` の「問題の数」、`concept/index.html` の `data-count`）と、画像2枚（`images/products/him-quiz.png`、`images/products/thumbs/him-quiz.webp`）を合わせる

外している間に起きること（`tests/legacy-off.test.mjs` と `tests/legacy-off.e2e.cjs` で確かめている）:

- **問題文・選択肢・解説・出典は、公開ファイル `data/bank.js` に入らない。** 入るのは、記録と過去の点数のための id・科目・単元・正答の番号だけ
- 専門課程は 1,592問 → 1,315問。12科目とも75問以上、すべての単元に問題が残る。基礎課程の参考55問は、すべて旧版なので欄ごと消える
- 科目ごと: 第1科目 107→75、第2 103→100、第3 121→91、第4 107→92、第5 114→87、第6 132→104、第7 112→87、第8 97→76、第9 127→114、第10 147→109、第11 153→128、第12 272→252
- 演習・復習・模擬試験・ブックマークの一覧に、外した問題は出ない。新しく作る模擬試験の問題数と時間は変わらない
- 途中の演習と模擬試験は、外した問題だけを抜いて続きから始まる
- 解いた記録と過去の模擬試験の点数は変わらない。過去の結果の見直しでは、外した問題は正誤の記録だけを示す。解いたことのある人にだけ、数が減った理由を「学習の記録」に示す
- `true` に戻すと、記録も数も元どおりになる（抜いた問題は、途中の模擬試験には戻らない）

生成元 `bank/questions/` と `archive/` には、332問の文が残っている。配信はしないが、リポジトリが公開なので GitHub では読める。

## 旧ファイルについて

旧版（`him-quiz-v1.html`・`him-quiz-v2.html`・`v3.html`・`v7.html`・`questions.txt` など）と、`him-quiz-v2.html` を作るスクリプト（`build.js`・`build.py`）は `archive/` に移した。旧版の問題には誤りがあるため、2026-12-06 に配信を止めた。`archive/` は公開しない。旧版の URL を開くと `404.html`（最新版への案内）が出る。一覧は `archive/README.md`。

## ツール一覧

| ツール | 役割 |
|---|---|
| `tools/build.mjs` | 公開バンクの生成と乖離の検査 |
| `tools/validate.mjs` | 問題ファイルのスキーマ・選択肢・否定形の指定・引用の照合・ICDコード・計算の検査 |
| `tools/icd.mjs` | ICD-10（2013年版）準拠 基本分類表の照会（コード・名称・中間分類・章・剣星） |
| `tools/blind.mjs` | 解答者用の「正答を除いた」問題ファイルを作る |
| `tools/extract-fixes.mjs` | 監査で修正された問題を再監査用に取り出す |
| `tools/merge-results.mjs` | 監査結果を判定規則に沿って `bank/` へ反映（冪等。IDは固定） |
| `tools/import-legacy.mjs` | 旧版360問の新形式への変換（一回限り） |
| `tools/stats.mjs` | 集計表（`docs/bank-stats.md`）の生成 |
| `tools/ledger.mjs` | 検証の台帳（`bank/verification-ledger.json`）の検査と集計。台帳は公開物に入れない。build と `--check` も同じ検査をする |
| `tools/audit.mjs` | 問題の品質の詳しい点検。`bank/quality-report.json` と `docs/quality-report.md` を作る。`--urls OUT.json` で出典の URL に届くかを確かめる（同じホストへは1件ずつ、1秒あける）。CI で走る短い検査は `tests/quality.test.mjs` |
| `tools/law-watch.mjs` | 問題が引く条が、施行前の改正で変わるかを e-Gov 法令 API で調べる（`--until YYYY-MM-DD`）。引用文ではなく条の全文を比べる。年度の変わり目と、大きな改正の公布の後に回し、出た問題を読んで `bank/review-due.json` に足す |
| `tools/fetch-sources.mjs` | 一次資料キャッシュの取り直しと、取った分の引用の照合 |
| `tools/sources-doc.mjs` | 一次資料の一覧（`docs/sources.md`）の生成。手で書く注記と登録簿の訂正は `docs/sources-notes.md` に書き、ここから取り込む |

一次資料キャッシュ（法令の条文・厚生労働省等の文書のテキスト）はリポジトリに含めていない。資料の一覧と取得元URLは `docs/sources.md` にある。`docs/sources.md` は生成物なので直接直さない（注記は `docs/sources-notes.md`。`tests/sources-doc.test.mjs` が食い違いを落とす）。

### 一次資料キャッシュを取り直す

キャッシュのない環境で引用の照合をやり直すときは、`tools/fetch-sources.mjs` で取り直す。

```
node tools/fetch-sources.mjs --out /path/to/new-empty-dir      # verified の問題が引用している資料（--all で bank/ の全資料）
HIMQ_SOURCES=/path/to/new-empty-dir node tools/validate.mjs bank/questions/S01.json
```

- e-Gov の法令は法令 API v2 から、PDF は `pdftotext`（poppler-utils。日本語の PDF には poppler-data も要る。無いと文字が黙って抜け、引用が見つからなくなる。そのときは `fetch-report.json` の `warned` に出る）で、HTML はタグを外してテキストにする。出力先に分類ごとの `registry.json` と本文を置き、取った資料の分だけ引用が本文に見つかるかを `fetch-report.json` に出す。二度目からは取得済みの資料を飛ばす（`--force` で取り直す）
- 取り直した本文は実行した日の版になる。2026-11-24 の取得以後に改正・差し替え・削除があった資料は、引用が見つからなかったり、取れなかったりする。その一覧が問題を見直す候補になる
- 外部から取ったファイルは新しい空のディレクトリに置き、実行しない
