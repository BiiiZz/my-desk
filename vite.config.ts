import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 部署到 GitHub Pages 子路径时改 base，例如 '/my-desk/'。
// Vercel / Netlify 用根路径，保持 '/' 即可。
export default defineConfig({
  base: '/',
  plugins: [react()],
})
