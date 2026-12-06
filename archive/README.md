# archive（旧版。公開しない）

v8 より前の版のファイルを、記録として残している。GitHub Pages には載せない（`.github/workflows/deploy.yml` は `index.html`・`404.html`・`js/`・`data/` だけを公開する）。

- 旧版の問題には誤りがある（例: ICD-10（2013年版）の章数を21章とする問題。正しくは22章）。監査と修正の結果は `docs/audit-report.md`・`docs/legacy-changes.md`。v8 が旧版の問題を取り込むときは `bank/legacy/v2-bank.json` を使い、ここのファイルは使わない。
- 2026-12-06 に配信を止めた。それまで公開先の直下にあったため、旧版の URL は公開先の `404.html`（最新版への案内）になる。

| ファイル | 内容 |
|---|---|
| `him-quiz-v1.html`・`him-quiz-v2.html` | 旧版のアプリ（v2 は `build.js`・`build.py` の生成物） |
| `v3.html`・`v7.html` | 旧版のアプリ。`診療情報管理士_クイズ_埋め込み版_v3.html`・`診療情報管理士_学習アプリ_v7.html` と同じ内容 |
| `questions.txt` | 旧版の問題のテキスト。`診療情報管理士_拡張問題セット_ALL.txt` と同じ内容 |
| `build.js`・`build.py` | `him-quiz-v2.html` を作るスクリプト（v8 のビルドには使わない） |
