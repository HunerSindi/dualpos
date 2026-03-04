import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import Pages from 'vite-plugin-pages'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiBase = env.VITE_API_URL ?? 'http://127.0.0.1:8081'
  const proxyTarget = apiBase.replace(/\/$/, '')

  return {
    server: {
      port: 3838,
      proxy: {
        '/activeticket': {
          target: proxyTarget,
          changeOrigin: true,
        },
      },
    },
    plugins: [
    react(),
    tailwindcss(),
    Pages({
      dirs: ['src/pages'],
      resolver: 'react',
    }),
  ],
  }
})
