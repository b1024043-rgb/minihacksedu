//Figmaメタ情報


export const colors = {
  // Figmaバリアブルコレクション
  white: '#ffffff',
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
  // ボタン押したときの反応色
  // TODO [M1-T1] アクセントカラーを purple から indigo に変えてみよう
  // 1. 下の purple の各カラーコードを indigo のものに書き換える
  //    indigoの参考値: 100:#e0e7ff  200:#c7d2fe  300:#a5b4fc
  //                   400:#818cf8  500:#6366f1  600:#4f46e5  700:#4338ca
  // 2. ファイルを保存してブラウザを確認 → ボタン・バッジが一斉に変わることを確認しよう
  // 3. なぜ1か所変えるだけで全体に反映されるのかを考えてみよう（tokens.js の役割）
  // 完成条件: フィルターボタンのアクティブ色・「ノートを投稿」ボタンが indigo になっている
  purple: {
    100: '#e0e7ff',
    200: '#c7d2fe',
    300: '#a5b4fc',
    400: '#818cf8',
    500: '#6366f1',
    600: '#4f46e5',
    700: '#4338ca',
  },
  black: '#000000',
}

export const typography = {
  fontFamilies: {
    sans: "'Noto Sans JP', system-ui, 'Segoe UI', Roboto, sans-serif",
    mono: "ui-monospace, 'Courier New', monospace",
  },
  fontSizes: {
    xs: '11px',
    sm: '13px',
    base: '16px',//基本サイズ
    md: '18px',
    lg: '20px',
    xl: '24px',
    '2xl': '32px',
  },
  fontWeights: {
    normal: 400,
    medium: 500,
    bold: 700,
  },
  lineHeights: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
  },
}

//空白ルール・4の倍数でpx指定
export const spacing = {
  0: '0px',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  12: '48px',
  16: '64px',
  20: '80px',
  24: '96px',
}
//ボーダーの角の丸みを定義
export const radii = {
  none: '0px',
  sm: '4px',//スモール
  md: '8px',//ミディアム
  lg: '12px',//ラージ
  full: '9999px', // フル？
}
//影の情報box-shadowの値を定義
export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
}
// Figmaコンポーネント構造（App.jsxからインラインstyleで参照する寸法のみ）
export const componentStructure = {
  sidebar: {//サイドバーの幅とアイテム
    width: '77px',
    items: ['Home', 'Year'],
  },
  noteCard: {//ノートカードのサムネイルの幅と高さ
    thumbnailWidth: '80px',
    thumbnailHeight: '56px',
  },
}
