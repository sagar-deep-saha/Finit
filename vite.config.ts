import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) {
            return 'vendor-three';
          }
          if (id.includes('node_modules/@react-three')) {
            return 'vendor-react-three';
          }
          if (id.includes('node_modules/zustand')) {
            return 'vendor-state';
          }
        }
      }
    }
  }
})
