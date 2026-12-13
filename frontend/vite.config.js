import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    // Polling is needed for hot reload on Docker bind mounts from Windows/macOS
    watch: { usePolling: process.env.CHOKIDAR_USEPOLLING === 'true' },
  },
})
