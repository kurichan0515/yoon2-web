# デプロイメントガイド

## 概要

- **本番:** `main` ブランチへの push（PR マージ）で GitHub Actions が自動デプロイ。手動デプロイはしない
- **プレビュー:** `main` 向け PR を開くと、Firebase Hosting のプレビューチャネル（本番とは別の一時URL）へ自動デプロイし、URL を PR にコメントする
- **ホスティング:** Firebase Hosting。`next build`（`output: 'export'`）で `out/` に出力した静的ファイルを配信

## ワークフロー

### 本番: `.github/workflows/deploy.yml`

`main` への push（または手動の workflow_dispatch）で実行。

1. `npm install --legacy-peer-deps`
2. `npm run build`（GA4・Google Ads の ID を環境変数で渡す）
3. サービスアカウントで Google Cloud に認証
4. `firebase deploy --only hosting,firestore:rules`
5. `scripts/submit-sitemap.js` で Search Console にサイトマップを送信

`firestore.rules` と `storage.rules` はどちらも全拒否（サイトは Firestore / Storage を使わない）。`storage.rules` は自動デプロイの対象外で、変更したときだけ手元で `firebase deploy --only storage` を実行する。

### プレビュー: `.github/workflows/preview.yml`

- PR の作成・更新でチャネル `pr-<PR番号>` にデプロイ（有効期限 30日）
- 計測タグ（GA4・Google Ads）は読み込まず、noindex を付ける
- PR を閉じるとチャネルを削除
- フォークからの PR は Secrets が渡らないため対象外

## 必要な GitHub Secrets

- `FIREBASE_DEPLOY_SA_KEY` — デプロイ専用サービスアカウントの JSON キー（旧 `FIREBASE_TOKEN` 方式は使わない）
- `REACT_APP_GA4_MEASUREMENT_ID` — GA4 測定 ID。名前は旧構成のまま流用し、ビルド時に `NEXT_PUBLIC_GA4_MEASUREMENT_ID` として渡す
- `GOOGLE_SEARCH_CONSOLE_SERVICE_ACCOUNT` / `SEARCH_CONSOLE_SITE_URL` — サイトマップ送信用

Google Ads のコンバージョン ID・ラベルは公開値のため `deploy.yml` に直接書いている。

## デプロイの確認

- GitHub の Actions タブで「Deploy to Firebase Hosting」の結果を見る
- 本番 URL: https://yoon2.com

## ロールバック

問題のあるコミットを `git revert` して PR → マージする。急ぐ場合は Firebase Console → Hosting → リリース履歴から前のバージョンに戻せる（次の main push で上書きされる点に注意）。

## トラブルシューティング

- **認証エラー:** `FIREBASE_DEPLOY_SA_KEY` が有効か、サービスアカウントに Hosting と Firestore ルールのデプロイ権限があるか確認
- **ビルドのメモリ不足（exit code 137）:** ワークフローの `NODE_OPTIONS: '--max-old-space-size=...'` を増やす
- **サイトマップ送信の失敗:** デプロイ自体は完了している。Search Console 用サービスアカウントの権限を確認

関連: [GOOGLE_SEARCH_CONSOLE_AUTO_SUBMIT.md](GOOGLE_SEARCH_CONSOLE_AUTO_SUBMIT.md) / [CUSTOM_DOMAIN_SETUP.md](CUSTOM_DOMAIN_SETUP.md)
