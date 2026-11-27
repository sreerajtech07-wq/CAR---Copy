import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { resolve } from 'node:path'
import { existsSync, mkdirSync, copyFileSync } from 'node:fs'
import { ViteImageOptimizer } from 'vite-plugin-image-optimizer'

function cleanRoutePlugin(): Plugin {
  return {
    name: 'clean-route-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url || ''
        if (url === '/home' || url === '/home.html' || url.startsWith('/home?') || url.startsWith('/home.html?')) {
          res.writeHead(301, { Location: '/3mcarcare' })
          res.end()
          return
        }
        next()
      })
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = req.url || ''
        if (url === '/home' || url === '/home.html' || url.startsWith('/home?') || url.startsWith('/home.html?')) {
          res.writeHead(301, { Location: '/3mcarcare' })
          res.end()
          return
        }
        next()
      })
    },
    closeBundle() {
      const distPath = resolve(import.meta.dirname, 'dist')
      const srcHtml = resolve(distPath, '3mcarcare.html')
      const targetDir = resolve(distPath, '3mcarcare')
      const targetHtml = resolve(targetDir, 'index.html')
      if (existsSync(srcHtml)) {
        if (!existsSync(targetDir)) {
          mkdirSync(targetDir, { recursive: true })
        }
        copyFileSync(srcHtml, targetHtml)
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    cleanRoutePlugin(),
    ViteImageOptimizer({
      png: {
        quality: 80,
      },
      jpeg: {
        quality: 80,
      },
      jpg: {
        quality: 80,
      },
      webp: {
        lossless: false,
        quality: 80,
      },
      logStats: true,
    }),
  ],
  server: {
    host: true,
    allowedHosts: true,
  },
  preview: {
    host: true,
    allowedHosts: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        '3mcarcare': resolve(import.meta.dirname, '3mcarcare.html'),
        ceramic: resolve(import.meta.dirname, 'ceramic-coating.html'),
        'graphene-coating': resolve(import.meta.dirname, 'graphene-coating.html'),
        ppf: resolve(import.meta.dirname, 'ppf.html'),
        'sun-film': resolve(import.meta.dirname, 'sun-film.html'),
        'anti-glare-film': resolve(import.meta.dirname, 'anti-glare-film.html'),
        detailing: resolve(import.meta.dirname, 'car-detailing.html'),
        'borophene-coating': resolve(import.meta.dirname, 'borophene-coating.html'),
        'anti-rust': resolve(import.meta.dirname, 'anti-rust.html'),
        gallery: resolve(import.meta.dirname, 'gallery.html'),
        'additional-services': resolve(import.meta.dirname, 'additional-services.html'),
        '404': resolve(import.meta.dirname, '404.html'),
      },
    },
  },
})
