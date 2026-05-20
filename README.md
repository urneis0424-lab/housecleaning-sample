# クリーンライフ金沢 LP

React 19 + TypeScript + Hono + Tailwind CSS + Vite 6 + Cloudflare Pages/Workers 構成です。

## 開発

```bash
npm run dev
```

通常のフロント確認は `http://127.0.0.1:5174/` です。

## ビルド

```bash
npm run build
```

## microCMS

ビフォーアフターは `/api/before-after` から取得します。Cloudflare Pages Functions 上では Hono が microCMS に接続します。

必要な環境変数:

```txt
MICROCMS_SERVICE_DOMAIN
MICROCMS_API_KEY
MICROCMS_BEFORE_AFTER_ENDPOINT
```

未設定時はプレースホルダー用のフォールバックデータを表示します。
