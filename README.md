# 本検索システム

書籍のタイトルや著者名をキーワード検索し、結果を一覧・詳細表示できるWebアプリです。

## システム概要

- **フロントエンド**: Vue 3 + TypeScript + Vite によるSPA
- **書籍データ取得**: [openBD API](https://openbd.jp/) を使用してISBNや書名から書籍情報を取得
- **ルーティング**: Vue Router によるページ遷移（ホーム / 一覧 / 詳細 / About）

### 画面構成

| パス | 画面 | 概要 |
|---|---|---|
| `/` | ホーム | キーワード入力・検索実行 |
| `/list` | 一覧 | 検索結果の書籍リスト |
| `/details` | 詳細 | 選択した書籍の詳細情報 |
| `/about` | About | アプリ説明 |

## セットアップ

```bash
npm install
```

## 起動

```bash
npm run dev
```

ビルドしてからプレビューする場合:

```bash
npm run build && npm run preview
```

## TypeScriptファイルの単体実行

```bash
npm run ts:esm -- src/path/to/file.ts
```

## 推奨開発環境

- [VS Code](https://code.visualstudio.com/)
- [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar)（Veturは無効化すること）
- [TypeScript Vue Plugin (Volar)](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin)
