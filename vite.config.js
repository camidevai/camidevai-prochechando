import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/camidevai-prochechando/' : '/',
  plugins: [react(), {
    name: 'static-pages',
    async writeBundle({ dir }) {
      const fs = await import('node:fs/promises')
      for (const route of ['herramientas', 'noticias']) {
        await fs.mkdir(dir + '/' + route, { recursive: true })
        await fs.copyFile(dir + '/index.html', dir + '/' + route + '/index.html')
      }
    }
  }],
})
