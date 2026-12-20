import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// If deploying to GitHub Pages at https://<user>.github.io/<repo>/,
// change base to '/<repo>/' (e.g. '/swathi-portfolio/').
export default defineConfig({
  plugins: [react()],
  base: './',
})
