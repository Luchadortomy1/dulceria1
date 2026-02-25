import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
	plugins: [
		react(),
		VitePWA({
			filename: 'dulceria-sw.js',
			registerType: 'autoUpdate',
			includeAssets: ['favicon.svg'],
			manifest: {
				name: 'Dulcería PWA',
				short_name: 'Dulcería',
				start_url: '/',
				scope: '/',
				display: 'standalone',
				background_color: '#fff6f4',
				theme_color: '#f36b7f',
				description: 'Dulcería offline con Vite + React',
				icons: [
					{ src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
					{ src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' }
				]
			},
			workbox: {
				globPatterns: ['**/*.{js,css,html,png,svg,ico}'],
				runtimeCaching: [
					{
						urlPattern: ({ request }) => request.destination === 'document',
						handler: 'NetworkFirst',
						options: { cacheName: 'pages-cache' }
					},
					{
						urlPattern: ({ request }) =>
							request.destination === 'script' || request.destination === 'style',
						handler: 'StaleWhileRevalidate',
						options: { cacheName: 'assets-cache' }
					},
					{
						urlPattern: ({ request }) => request.destination === 'image',
						handler: 'CacheFirst',
						options: { cacheName: 'images-cache' }
					}
				]
			}
		})
	]
})