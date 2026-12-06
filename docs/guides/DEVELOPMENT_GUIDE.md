# 開発ガイド

## 技術スタック

- Next.js 15 (App Router, Static Export) + React 19 + TypeScript 5 (strict)
- Tailwind CSS 3 + コンポーネント単位の `.css`
- jest + ts-jest + Testing Library
- Firebase Hosting (配信のみ。Auth / Firestore は使わない)

詳細: [architecture/ARCHITECTURE.md](../architecture/ARCHITECTURE.md)

## 開発環境

```bash
npm run dev        # 開発サーバー (http://localhost:4000)
npm run build      # 本番ビルド (out/ に静的出力)
npm test           # jest テスト
npm run typecheck  # 型チェック
```

`npm run dev` 起動中に `npm run build` を実行すると `.next` が壊れる。build 前に dev を止める。壊れたら `rm -rf .next` して dev を再起動する。

## ブランチ戦略

```bash
git checkout -b feature/xxx   # 機能追加
git checkout -b fix/xxx       # バグ修正
git checkout -b chore/xxx     # 設定・依存関係
# main に merge → GitHub Actions が自動デプロイ
```

## コミット規約 (Conventional Commits)

```
feat:     新機能
fix:      バグ修正
refactor: リファクタリング
chore:    設定・依存関係・ビルド
docs:     ドキュメント
test:     テスト追加・修正
perf:     パフォーマンス改善
```

## 配置ルール

- 新しいページ: `app/<route>/page.tsx` (メタデータ + 呼び出しのみ) と `src/views/<Name>.tsx` (本体)
- ページ内セクション: `src/components/`
- 汎用UI: `src/components/common/`
- 店舗情報・SNS・計測設定: `src/config/appConfig.ts`
- メニュー・FAQ・特別営業日などの内容データ: `src/data/`

## コンポーネント設計規約

```typescript
// ✅ TypeScript + props 型定義
interface Props {
  title: string;
  onClick?: () => void;
}

const Component = ({ title, onClick }: Props) => {
  return <div onClick={onClick}>{title}</div>;
};

export default Component;
```

- `'use client'` は必要な場合のみ（hooks・イベントハンドラを使うとき）
- CSS は同名 `.css` ファイルをインポート
- 対応する CSS ファイルがある場合は必ず import する

## ファイル構成

[architecture/ARCHITECTURE.md](../architecture/ARCHITECTURE.md#ファイル構成) を参照。

## テスト

```bash
npm test                          # 全テスト実行
npm test -- --testPathPattern=Header  # 特定ファイル
npm run test:coverage             # カバレッジ
```

- テストファイル: `src/__tests__/` 以下に `*.test.ts(x)` で配置
- next/link / next/navigation は `__mocks__/` でモック済み
- グローバル設定: `src/setupTests.ts`

## 設定変更

店舗情報・SNS設定: `src/config/appConfig.ts`、メニュー・FAQ・特別営業日: `src/data/` を直接編集。  
環境変数: `.env.local` (本番は GitHub Secrets 経由)。

## VSCode 推奨拡張機能

- `esbenp.prettier-vscode`
- `dbaeumer.vscode-eslint`
- `bradlc.vscode-tailwindcss`
