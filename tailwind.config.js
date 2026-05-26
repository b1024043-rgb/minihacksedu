/**
  * Tailwind CSSの設定ファイル、src/tokens.jsの設計デザインをTailwindに変換する役割
 */
import { colors, typography, spacing, radii, shadows } from './src/tokens.js'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        white: colors.white,
        black: colors.black,
        gray: colors.gray,
        purple: colors.purple,
      },
      fontFamily: {
        sans: typography.fontFamilies.sans.split(',').map((s) => s.trim().replace(/^['"]|['"]$/g, '')),
        mono: typography.fontFamilies.mono.split(',').map((s) => s.trim().replace(/^['"]|['"]$/g, '')),
      },
      fontSize: typography.fontSizes,
      fontWeight: typography.fontWeights,
      lineHeight: typography.lineHeights,
      spacing,
      borderRadius: radii,
      boxShadow: shadows,
      screens: {
        sm: '640px',
        md: '1024px',
        lg: '1280px',
      },
    },
  },
  plugins: [],
}
