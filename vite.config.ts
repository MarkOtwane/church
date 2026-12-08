import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const API = 'http://localhost:3001'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // In development, forward API and uploaded-image requests to the Node server.
    proxy: {
      '/api': API,
      '/uploads': API,
    },
  },
})
