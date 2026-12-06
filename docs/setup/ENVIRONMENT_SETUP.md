# 環境変数設定ガイド

## ファイル

- `.env.local` — ローカル開発用 (gitignore済み)
- `env.example` — テンプレート

未設定でも開発サーバーは動く（SNS URL は `appConfig.ts` の既定値、計測は無効）。

## 変数一覧

```bash
# SNS (未設定なら appConfig.ts の既定値)
NEXT_PUBLIC_TWITTER_URL=
NEXT_PUBLIC_INSTAGRAM_URL=
NEXT_PUBLIC_LINE_URL=

# Google Analytics
NEXT_PUBLIC_GA4_MEASUREMENT_ID=

# Google Ads コンバージョン
NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_ID=
NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL=
NEXT_PUBLIC_GOOGLE_ADS_PAGEVIEW_CONVERSION_LABEL=
NEXT_PUBLIC_GOOGLE_ADS_HOTPEPPER_CONVERSION_LABEL=
NEXT_PUBLIC_GOOGLE_ADS_LINE_CONVERSION_LABEL=
NEXT_PUBLIC_GOOGLE_ADS_ENABLED=false
```

## ローカル開発

```bash
cp env.example .env.local
npm run dev
```

## 本番・プレビュー

値は GitHub Actions のワークフローがビルド時に渡す。詳細は [deployment/DEPLOYMENT.md](../deployment/DEPLOYMENT.md)。
