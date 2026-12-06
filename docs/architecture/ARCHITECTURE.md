# yoon² アーキテクチャドキュメント

## 技術スタック

- **Next.js 15** (App Router, Static Export) — フレームワーク
- **React 19** — UI
- **TypeScript 5** (strict: true, noUncheckedIndexedAccess) — 型安全
- **Firebase Hosting** — 静的サイトホスティング (認証・DBは使用しない。Firestore / Storage のルールは全拒否)
- **Tailwind CSS 3** + コンポーネント単位の `.css` — スタイル
- **lucide-react** — アイコン
- **jest + ts-jest + Testing Library** — テスト
- **googleapis** — Search Console へのサイトマップ送信スクリプト (`scripts/submit-sitemap.js`) 専用。サイト本体では使わない

## ファイル構成

```
app/                         # ルーティング (Next.js App Router)
├── layout.tsx               # 全体レイアウト・メタデータ・計測タグ
├── font-loader.tsx
└── */page.tsx               # 各ルートのメタデータ定義 + src/views の呼び出し

src/
├── views/                   # ページ本体
│   ├── Home.tsx             # ホーム (/)
│   ├── AboutDetail.tsx      # /about
│   ├── EarEsteDetail.tsx    # /menu/ear-este
│   ├── MimitsuboDetail.tsx  # /menu/mimitsubo
│   ├── OilLymphDetail.tsx   # /menu/oil-lymph
│   ├── Event.tsx            # /event
│   ├── HomeSns.tsx          # /sns
│   └── PrivacyPolicy.tsx    # /privacy
│
├── components/              # ページ内セクション
│   ├── ConcernSection.tsx        # お悩みセクション
│   ├── FAQ.tsx                   # よくある質問
│   ├── FlowSection.tsx           # 施術の流れ
│   ├── MenuDiagnosis.tsx         # メニュー診断
│   ├── MenuSection.tsx           # メニュー・料金
│   ├── ReviewsSection.tsx        # 口コミ
│   ├── SocialFeed.tsx            # Instagram誘導
│   ├── SpecialScheduleSection.tsx # 年末年始など特別営業日
│   ├── common/
│   │   ├── Breadcrumb.tsx
│   │   ├── Button.tsx
│   │   ├── ErrorBoundary.tsx
│   │   ├── ErrorMessage.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── MobileBookingBar.tsx  # スマホ下部の予約バー
│   │   └── ReservationCTA.tsx    # 予約導線
│   └── public/
│       ├── PublicHeader.tsx
│       └── PublicFooter.tsx
│
├── layouts/
│   └── PublicLayout.tsx      # PublicHeader + {children} + PublicFooter
│
├── services/
│   ├── analyticsService.ts   # GA4/gtag イベント送信
│   └── googleAdsService.ts   # Google Ads コンバージョン
│
├── config/
│   └── appConfig.ts          # 店舗情報・SNS・広告設定を一元管理
│
├── constants/
│   └── theme.ts
│
├── data/
│   ├── faqData.ts            # FAQ
│   ├── menuData.ts           # メニュー・料金
│   └── specialSchedule.ts    # 特別営業日 (年末年始など)
│
├── types/
│   └── global.d.ts           # window.gtag 等の型定義
│
├── utils/
│   ├── configValidator.ts
│   ├── logger.ts
│   ├── seoHelper.ts
│   ├── specialSchedule.ts    # 特別営業日の表示判定
│   └── validation.ts
│
└── __tests__/                # jest テスト (components / pages / utils)

public/                       # 静的ファイル (images, sitemap.xml, robots.txt, ads.txt)
scripts/                      # サイトマップ送信・画像圧縮・git-crypt 関連
```

## ルーティング (Next.js App Router)

```
app/
├── page.tsx                  → /
├── about/page.tsx            → /about
├── menu/ear-este/page.tsx    → /menu/ear-este
├── menu/mimitsubo/page.tsx   → /menu/mimitsubo
├── menu/oil-lymph/page.tsx   → /menu/oil-lymph
├── event/page.tsx            → /event
├── sns/page.tsx              → /sns
└── privacy/page.tsx          → /privacy
```

`trailingSlash: true` のため出力は `/about/` 形式。

## 設定管理

`src/config/appConfig.ts` — 店舗情報・SNS URL・Google Ads を一元管理。  
環境変数 (`NEXT_PUBLIC_*`) から計測 ID 等を取得。

## 計測・広告

- **Google Analytics (GA4)**: `analyticsService.trackPageView()` でページビュー送信
- **Google Ads**: コンバージョン (`trackLineClick`, `trackHotpepperClick` 等)
- AdSense は撤去済み

## デプロイ

- **ホスティング**: Firebase Hosting (`output: 'export'` で `out/` に静的出力)
- **CI/CD**: GitHub Actions → main push で `firebase deploy --only hosting,firestore:rules` → サイトマップ送信

## テスト

```bash
npm test              # jest
npm run test:coverage # カバレッジ付き
npm run typecheck     # tsc --noEmit
```
