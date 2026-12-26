# HIM Quiz — 診療情報管理士 模擬問題集

日本病院会 診療情報管理士通信教育 **専門課程の科目試験（Web）** に向けた、無料の学習アプリ。公開先: https://bridge-med.github.io/him-quiz/

- 専門課程の12科目に沿った問題。根拠資料（法令・厚生労働省等）と基準時点つきの解説
- 誤答と自信度にもとづく復習（1・3・7・14・30日と間隔を空けて再出題）、スキマ時間の5・10・20問、弱点集中、模擬試験（50問・科目別・ICD-10集中・退院時要約集中・240問。いずれも本アプリ独自の形式）、模試で落とした単元からの演習、誤答の傾向
- 学習記録は端末のブラウザにだけ保存（ログイン不要）。エクスポート・インポート・バックアップ復元に対応

日本病院会の公式教材・公式サービスではありません。各問に根拠資料と基準時点を付けています。作問と点検には AI を使っており、専門家の監修は受けていません。出題しているのは専門課程の1,315問です。旧版から引き継いだ332問は、作ったときの出典の記録が残っていないため、2026-12-26 に出題から外しました（公開ファイルに問題文を入れていません）。退院時要約は架空症例です。

## 開発

| 目的 | コマンド |
|---|---|
| 公開バンクの生成 | `node tools/build.mjs` |
| 生成物とソースの乖離チェック | `node tools/build.mjs --check` |
| テスト | `node --test tests/*.test.mjs` |
| ブラウザテスト（Playwright） | `node tests/e2e/e2e.mjs`（`BROWSER=firefox` / `webkit` で切り替え） |
| 保存に失敗したときの動き（Playwright） | `node tests/save.e2e.cjs` |
| 問題の品質の詳しい点検 | `node tools/audit.mjs` |
| 法令の改正で見直す問題の洗い出し（通信あり） | `node tools/law-watch.mjs --until 2027-12-31` |
| 集計表 | `node tools/stats.mjs > docs/bank-stats.md` |
| 検証の台帳の検査と集計 | `node tools/ledger.mjs` |

- 構成とビルドの経路: [docs/build.md](docs/build.md)
- 試験範囲の調査: [docs/exam-research.md](docs/exam-research.md)
- 問題品質の監査: [docs/audit-report.md](docs/audit-report.md)、集計: [docs/bank-stats.md](docs/bank-stats.md)
- 品質監査の記録（2026-12-14。機械検出と 120 問の解き直し）: [docs/quality-audit-2026-12-14.md](docs/quality-audit-2026-12-14.md)
- 既存問題の修正・除外: [docs/legacy-changes.md](docs/legacy-changes.md)
- 根拠資料の一覧: [docs/sources.md](docs/sources.md)
- 変更履歴: [docs/CHANGELOG.md](docs/CHANGELOG.md)
