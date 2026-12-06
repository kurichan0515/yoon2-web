# トラブルシューティング

## 開発環境の問題

### 依存関係エラー

```bash
rm -rf node_modules package-lock.json
npm install
npm cache clean --force
```

### ポート競合 (4000番)

```bash
lsof -ti:4000 | xargs kill -9
npm run dev
```

### TypeScript エラー

```bash
npm run typecheck
# エラー内容を確認して修正
```

### ビルドエラー / 画面が真っ白 (`Cannot find module './xxx.js'`)

`npm run dev` 起動中に `npm run build` を実行すると、両者が `.next` を取り合って壊れる。dev を止めてから:

```bash
rm -rf .next
npm run dev
```

---

## デプロイ・ビルドの問題

### メモリ不足 (exit code 137)

```bash
# Node.jsのメモリを増やす
NODE_OPTIONS="--max-old-space-size=4096" npm run build
```

### GitHub Actions デプロイ失敗

1. リポジトリ Settings → Secrets の `FIREBASE_DEPLOY_SA_KEY` が有効か確認
2. `.github/workflows/` の workflow ファイルを確認
3. Actions タブでエラーログを確認

---

## Next.js App Router の注意点

### `useState`/`useEffect` でエラー

Server Component でクライアント側 API を使っているケース。
ファイル先頭に `'use client'` を追加する。

### ルーティング

- App Router のページは `app/` 以下に配置
- ビュー (UI) は `src/views/` に配置し `app/*/page.tsx` からインポート

---

## よくある質問

**Q: 年末年始のお知らせが表示されない**  
A: `src/data/specialSchedule.ts` の `showFrom`〜`showUntil` の期間外では表示されない (正常動作)。

**Q: GA4 / Google Ads の計測が送られない**  
A: プレビューチャネルでは計測 ID を渡していないため送られない (正常動作)。localhost では `.env.local` に ID を入れたときだけ送られる。
