import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

// Relative base so the build works both at the domain root (user site) and under a sub-path
// such as https://shourya13.github.io/Portfolio/ (project site). An absolute '/' base breaks the latter.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
})
