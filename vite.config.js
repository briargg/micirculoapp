import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'logo192.png', 'logo512.png'],
      manifest: {
        name: 'MiCirculo',
        short_name: 'MiCirculo',
        description: 'Turismo, campos, credencial digital y turnero',
        theme_color: '#0b1e3d',
        background_color: '#0b1e3d',
        display: 'standalone',
        orientation: 'portrait',
        start_url: '/',
        scope: '/',
        lang: 'es',
        icons: [
          { src: 'logo192.png', sizes: '192x192', type: 'image/png' },
          { src: 'logo512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'logo512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
        navigateFallbackDenylist: [/^\/apicspfa/],
      },
    }),
  ],
  server: {
    proxy: {
      '/apicspfa': {
        target: 'https://cspfa2020.dyndns.org',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  preview: {
    proxy: {
      '/apicspfa': {
        target: 'https://cspfa2020.dyndns.org',
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
