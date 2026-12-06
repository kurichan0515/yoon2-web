# yoon² ゆんゆん

松山市のイヤーエステ・耳つぼ専門サロン「yoon²」の公式ホームページ。

## 技術スタック

- **Next.js 15** (App Router, Static Export)
- **React 19** + **TypeScript 5** (strict)
- **Firebase Hosting** (デプロイのみ)
- **Tailwind CSS 3**
- **jest** + **ts-jest** (テスト)

## セットアップ

```bash
git clone <repository-url>
cd yoon2-web
npm install
cp env.example .env.local  # 環境変数を設定
npm run dev                 # http://localhost:4000
```

環境変数の詳細: [docs/setup/ENVIRONMENT_SETUP.md](docs/setup/ENVIRONMENT_SETUP.md)

## コマンド

```bash
npm run dev          # 開発サーバー
npm run build        # 本番ビルド (静的エクスポート)
npm test             # テスト (jest)
npm run typecheck    # 型チェック (tsc --noEmit)
```

## ルート構成

```
/                  → ホーム (src/views/Home.tsx)
/about             → サロン紹介 (src/views/AboutDetail.tsx)
/menu/ear-este     → イヤーエステ詳細 (src/views/EarEsteDetail.tsx)
/menu/mimitsubo    → 耳つぼ詳細 (src/views/MimitsuboDetail.tsx)
/menu/oil-lymph    → オイルリンパ詳細 (src/views/OilLymphDetail.tsx)
/event             → 出張イベント募集 (src/views/Event.tsx)
/sns               → SNS導線ページ (src/views/HomeSns.tsx)
/privacy           → プライバシーポリシー (src/views/PrivacyPolicy.tsx)
```

`app/` 配下の `page.tsx` はメタデータ定義とルーティングのみ。ページ本体は `src/views/`。

## ファイル構成

```
app/              # ルーティング (Next.js App Router) / layout.tsx
src/
├── views/        # ページ本体
├── components/   # トップページ等のセクション (FAQ, MenuSection, SpecialScheduleSection 等)
│   ├── common/   # Button, Breadcrumb, ReservationCTA, MobileBookingBar, ErrorBoundary 等
│   └── public/   # PublicHeader, PublicFooter
├── layouts/      # PublicLayout
├── services/     # analyticsService (GA4/gtag), googleAdsService
├── config/       # appConfig.ts (店舗情報一元管理)
├── constants/    # theme.ts
├── data/         # faqData / menuData / specialSchedule (静的データ)
├── types/        # global.d.ts
├── utils/        # logger / validation / seoHelper / specialSchedule 等
└── __tests__/    # jest テスト
public/           # 静的ファイル (images, sitemap.xml, robots.txt)
scripts/          # サイトマップ送信・画像圧縮・git-crypt 関連
```

メニューや年末年始などの営業日を変えるときは、主に `src/data/` を編集する。

## デプロイ

`main` ブランチに push → GitHub Actions が自動的に Firebase Hosting にデプロイ。

本番 URL: https://yoon2.com

## ドキュメント

[docs/README.md](docs/README.md) を参照。
