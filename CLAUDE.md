# MiniHacks Edu App — Figma 連携ルール

**Project**: minihacksedu-app
**Last Updated**: 2026-05-26
**Stack**: React 19 + Vite + Tailwind CSS v3（Figma MCPの生出力をそのまま取り込める構成）

---

## 1. スタック概要

| 項目 | 値 |
|---|---|
| 言語 | JavaScript (JSX) |
| フレームワーク | React 19.2.6 |
| ビルダー | Vite 8.0.12 |
| スタイリング | Tailwind CSS v3 (+ PostCSS + autoprefixer) |
| デザイントークン | `src/tokens.js`（単一の真実） |
| Lint | ESLint v10 |
| 開発サーバ | http://localhost:5173 |

依存関係はFigma MCPの出力（React + Tailwind）と一致させてあり、生出力を `src/` 配下の任意の場所へ貼り付けてそのまま動かせる。

---

## 2. デザイントークン

### 2.1 単一の真実: `src/tokens.js`

すべての色・余白・タイポグラフィ・角丸・影は `src/tokens.js` にJSオブジェクトで定義される。`tailwind.config.js` がこのファイルをimportして `theme.extend` に流し込むため、Tailwindクラス（`bg-purple-500`, `p-4` 等）と完全に一致する。

```js
// src/tokens.js
export const colors = { white, black, gray: {50..900}, purple: {100..700} }
export const typography = { fontFamilies, fontSizes, fontWeights, lineHeights }
export const spacing = { 0:'0px', 1:'4px', 2:'8px', ... }
export const radii = { none, sm, md, lg, full }
export const shadows = { sm, md, lg }
export const componentStructure = { sidebar, searchBar, filterButton, ... }
```

### 2.2 トークン追加・変更フロー

1. `src/tokens.js` を更新
2. Tailwindクラスが自動で増減する（HMR）
3. componentStructure 等の構造値はインラインstyleで参照（`style={{ width: componentStructure.sidebar.width }}`）

---

## 3. スタイリング規約

### 3.1 第一選択: Tailwind ユーティリティクラス

```jsx
<button className="h-7 px-3 rounded-full bg-purple-500 text-white text-sm hover:bg-purple-600">
  学部1年
</button>
```

### 3.2 動的値・トークン直接参照: インラインstyle

componentStructure や計算値はインラインで:

```jsx
<aside style={{ width: componentStructure.sidebar.width }}>
```

### 3.3 グローバルCSS: `src/index.css`

`@tailwind base/components/utilities;` と、`#root` の最大幅(1126px)中央寄せだけが入っている。**Tailwindユーティリティで表現できないグローバル要素のみ**ここに書く。色やフォント等のトークンはすべて `src/tokens.js` から Tailwind 経由で適用する（CSS変数は使わない）。

### 3.4 やってはいけないこと

- Tailwindクラスでまかなえる要素にCSSモジュールを増やすこと
- `src/index.css` に CSS 変数（`--text` 等）を再導入すること（`tokens.js` と二重管理になる）

---

## 4. プロジェクト構造

```
minihacksedu-app/
├── public/                     /* 静的アセット */
├── src/
│   ├── assets/                 /* ビルド時バンドル対象の画像 */
│   ├── App.jsx                 /* ルートコンポーネント */
│   ├── main.jsx                /* エントリポイント（プロバイダなし） */
│   ├── index.css               /* @tailwind ディレクティブ + #root の最大幅のみ */
│   └── tokens.js               /* デザイントークン（単一の真実） */
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js          /* tokens.jsをimport */
├── vite.config.js
└── eslint.config.js
```

---

## 5. Figma MCP 連携

### 5.1 URL → 引数の取り出し方

`figma.com/design/:fileKey/:fileName?node-id=A-B` → fileKey=そのまま, nodeId=`A:B`（`-` を `:` に変換）

### 5.2 MCPツール

| ツール | 用途 | 備考 |
|---|---|---|
| `get_design_context` | ノードからReact+Tailwindコードを生成 | アセットURLは7日で失効 |
| `get_metadata` | XML構造メタ（位置/サイズ/階層） | デザイン全体の俯瞰に |
| `get_variable_defs` | Figma Variables → トークン値 | `src/tokens.js`への取り込み元 |
| `get_screenshot` | PNGプレビュー | 視覚的検証用 |

Starterプランはレート制限があるため、優先順位: `get_design_context` → `get_variable_defs` → `get_metadata` → `get_screenshot`。

### 5.3 取り込みフロー

1. `get_design_context` の生出力（React + Tailwind）を `src/` 配下の適切な場所に貼り付ける
2. 命名・分割を整え、ハードコード値は `src/tokens.js` のトークン参照に置き換える
3. Figmaアセットは7日で失効 → 残したい画像は `src/assets/` にダウンロードしてパスを差し替え
4. `get_variable_defs` で取れたトークンは `src/tokens.js` へ反映

### 5.4 トークンマッピング

Figma Variable は Tailwind の `colors` / `spacing` / `fontSize` 名前空間に揃える。

```
Figma Variable    → tokens.js               → Tailwind クラス
─────────────────────────────────────────────────────────────
color/accent/500  → colors.purple[500]      → bg-purple-500, text-purple-500
spacing/4         → spacing[4] = '16px'     → p-4, m-4, gap-4
radius/full       → radii.full = '9999px'   → rounded-full
```

---

## 6. 開発コマンド

```bash
npm install        # 依存インストール
npm run dev        # 開発サーバ（http://localhost:5173）
npm run build      # 本番ビルド
npm run preview    # ビルド結果のプレビュー
npm run lint       # ESLint
```

---

## 7. 主要ブレークポイント

`tailwind.config.js` の `screens` で定義（v3デフォルトを上書き）:

| プレフィックス | 幅 |
|---|---|
| `sm:` | 640px〜 |
| `md:` | 1024px〜（メインブレークポイント） |
| `lg:` | 1280px〜 |
