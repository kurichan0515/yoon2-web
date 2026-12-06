# 設定変更ガイド

店舗情報・料金・営業日などの変え方。どれもソースコードを直接編集し、PR → main マージで本番に反映される。

## どこを直すか

- **店舗情報**（住所・アクセス・駐車場・営業時間・設備・SNS URL）: `src/config/appConfig.ts`
- **メニュー・料金**: `src/data/menuData.ts`（ホットペッパーの URL もここ）
- **よくある質問**: `src/data/faqData.ts`
- **年末年始・GW などの特別営業日**: `src/data/specialSchedule.ts`
- **計測 ID（GA4・Google Ads）**: 環境変数。[ENVIRONMENT_SETUP.md](ENVIRONMENT_SETUP.md) 参照

メニューと FAQ のデータは画面表示と構造化データ（JSON-LD）の両方に使われるため、片方だけ直す必要はない。

## 特別営業日の追加

`src/data/specialSchedule.ts` の `SPECIAL_SCHEDULES` に1件追加する。

- `showFrom` 〜 `showUntil` の期間だけトップページに表示される
- `days` には臨時休業（`closed`）と、定休日（木曜）の臨時営業（`open`）だけを入れる。通常の木曜定休は入れない

## 確認

```bash
npm run dev        # http://localhost:4000 で表示を確認
npm test
npm run typecheck
```

PR を作るとプレビュー URL がコメントされるので、そこでも確認できる。
