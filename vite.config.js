// 
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Intercept all network traffic strings starting with /api
      '/api': {
        target: process.env.URL_BACKEND_SERVER || 'http://localhost:8080', // Fallback to localhost if env variable is not set
        changeOrigin: true,
        secure: false,
      }
    }
  }
});