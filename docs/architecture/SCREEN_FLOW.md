# yoon² 画面フロー設計書

## ルート一覧

```
/                  → ホーム (Home.tsx)
/about             → サロン紹介 (AboutDetail.tsx)
/menu/ear-este     → イヤーエステ詳細 (EarEsteDetail.tsx)
/menu/mimitsubo    → 耳つぼ詳細 (MimitsuboDetail.tsx)
/menu/oil-lymph    → オイルリンパ詳細 (OilLymphDetail.tsx)
/event             → 出張イベント募集 (Event.tsx)
/sns               → SNS導線ページ (HomeSns.tsx)
/privacy           → プライバシーポリシー (PrivacyPolicy.tsx)
```

## ユーザーフロー

```
/ (ホーム)
├── LINEで予約 → 外部 LINE
├── メニューを見る → #menu スクロール
├── メニュー詳細 → /menu/ear-este, /menu/mimitsubo, /menu/oil-lymph
├── /about → サロン紹介
├── /event → 出張イベント募集
├── /sns → SNS導線・LINEへの誘導
└── /privacy → プライバシーポリシー
```

## ページ詳細

### / (ホーム) — `src/views/Home.tsx`
- Hero (LINE予約CTA + 耳つぼジュエリー価格バナー + 口コミバッジ)
- SpecialScheduleSection — 年末年始など特別営業日 (期間外は非表示)
- ConcernSection — お悩みリスト
- MenuDiagnosis — メニュー診断
- FlowSection — 施術の流れ
- ReviewsSection — 口コミ (ホットペッパービューティー)
- MenuSection — メニュー・料金 (カテゴリタブ切り替え)
- FAQ — よくある質問
- SocialFeed — Instagram誘導
- 店舗情報 + Googleマップ embed + 駐車場写真
- 営業時間 + 予約CTA

### /about — `src/views/AboutDetail.tsx`
- サロン紹介 (耳かき・イヤーエステ中心)

### /menu/* — メニュー詳細
- `/menu/ear-este` — `EarEsteDetail.tsx`
- `/menu/mimitsubo` — `MimitsuboDetail.tsx`
- `/menu/oil-lymph` — `OilLymphDetail.tsx`
- 施術の流れ・料金・予約CTA

### /event — `src/views/Event.tsx`
- 出張イヤーエステのイベント出店先募集・相談CTA

### /sns — `src/views/HomeSns.tsx`
- SNS流入向けダークテーマデザイン
- Navbar / Hero / 口コミ / メニュー・料金 (FAQ含む) / 店舗情報 / 予約CTA (LINE + Instagram)

### /privacy — `src/views/PrivacyPolicy.tsx`
- プライバシーポリシー文書

## レイアウト

```
全ページ: PublicLayout → PublicHeader + {children} + PublicFooter
```
