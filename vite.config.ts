import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Served from https://rzadevv.github.io/portifolio/, so assets need the
  // repo name as a prefix. Drop this back to '/' if it ever moves to a root
  // domain, and update the canonical/OG URLs in index.html to match.
  base: '/portifolio/',
  plugins: [react(), tailwindcss()],
})
