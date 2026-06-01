/// <reference types="vitest/config" />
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
  },
  // Configuracion de pruebas unitarias con Vitest.
  // environment jsdom: simula el DOM del navegador para probar componentes React.
  // coverage v8: mide la cobertura de lineas y exige un minimo del 60%.
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      include: ['src/**/*.{js,jsx}'],
      exclude: ['src/main.jsx', 'src/test/**'],
      thresholds: {
        lines: 60,
        functions: 60,
        statements: 60
      }
    }
  }
})
