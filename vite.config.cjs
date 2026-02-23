const { defineConfig } = require('vite')
const react = require('@vitejs/plugin-react')

// Cambia '/notas-universidad/' por el nombre de tu repositorio de GitHub
const base = process.env.NODE_ENV === 'production' ? '/notas-universidad/' : '/'

module.exports = defineConfig({
  plugins: [react()],
  base,
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true
  },
  server: {
    port: 5173
  }
})
