import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: 'https://sweetpotato.github.io/kotodaman-word-finder/',
  build: {
    outDir: 'docs',
  },
  plugins: [react()],
})
