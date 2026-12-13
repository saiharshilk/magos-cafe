import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { seoPlugin } from './seo'

// base must match the GitHub repo name exactly for GitHub Pages.
export default defineConfig({
  base: '/magos-cafe/',
  plugins: [react(), tailwindcss(), seoPlugin()],
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 1200,
  },
})
