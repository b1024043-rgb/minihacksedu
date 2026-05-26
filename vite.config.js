import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
//Vite初期テンプレ－トから変更なし
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
