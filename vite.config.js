import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite: bundler moderno para React (reemplaza Create React App)
// proxy: redirige las llamadas /api/bff al BFF en puerto 8080
// Evita problemas de CORS durante el desarrollo
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
})
