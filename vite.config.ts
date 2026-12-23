import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base matches the GitHub Pages path: https://<user>.github.io/shehri-detailing/
export default defineConfig({
  base: '/shehri-detailing/',
  plugins: [react(), tailwindcss()],
})
