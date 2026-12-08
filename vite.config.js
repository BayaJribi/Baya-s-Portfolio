import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const devRootEntry = {
  name: 'dev-root-entry',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url) {
        const [pathname, query] = req.url.split('?')
        if (pathname === '/' || pathname === '/index.html') {
          req.url = '/app.html' + (query ? `?${query}` : '')
        }
      }
      next()
    })
  },
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), devRootEntry],
  base: mode === 'production' ? '/Baya-s-Portfolio/' : '/',
  build: {
    rollupOptions: {
      input: resolve(process.cwd(), 'app.html'),
    },
  },
}))
