# 電卓アプリケーション (Calculator Application)

Vue 3 + TypeScript + Viteを使用したモダンな電卓アプリケーション

## 技術スタック

- **フレームワーク**: Vue 3 (Composition API)
- **言語**: TypeScript
- **ビルドツール**: Vite
- **状態管理**: Pinia
- **ルーティング**: Vue Router
- **ユーティリティ**: VueUse
- **テスト**: Vitest
- **リンター/フォーマッター**: Biome v2
- **高精度計算**: decimal.js, fraction.js, BigInt

## プロジェクト構造

```
src/
├── components/          # Vue コンポーネント
├── stores/              # Pinia ストア
├── composables/         # カスタムコンポーザブル
├── types/               # TypeScript 型定義
├── utils/               # ユーティリティ関数
├── router/              # Vue Router 設定
├── App.vue              # ルートコンポーネント
└── main.ts              # エントリーポイント
```

## セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev

# ビルド
npm run build

# プレビュー
npm run preview
```

## テスト

```bash
# テストの実行
npm run test

# テストのウォッチモード
npm run test:watch

# テストUI
npm run test:ui
```

## コード品質

```bash
# リント
npm run lint

# リント修正
npm run lint:fix

# フォーマット
npm run format
```
