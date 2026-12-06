# クイックスタート

## 前提条件

- Node.js 22 (CI と同じ)
- npm
- Git

## セットアップ

```bash
git clone <repository-url>
cd yoon2-web
npm install
```

## 環境変数

```bash
cp env.example .env.local
# .env.local を編集
```

環境変数は SNS URL と計測 ID (GA4 / Google Ads) のみ。未設定でも開発サーバーは動く。詳細は `env.example` 参照。

## 開発サーバー起動

```bash
npm run dev
# http://localhost:4000
```

## ビルド・テスト

```bash
npm run build     # 本番ビルド (静的エクスポート)
npm test          # テスト実行 (jest)
npm run typecheck # 型チェック
```

## デプロイ

main ブランチに push → GitHub Actions が自動デプロイ。  
詳細: [deployment/DEPLOYMENT.md](../deployment/DEPLOYMENT.md)
