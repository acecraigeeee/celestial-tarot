import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative asset URLs, so the build works at a domain root and from a
  // subpath (e.g. a GitHub Pages project site) without reconfiguring.
  base: './',
  server: { port: 5173, open: true },
  // `preview` inherits from `server` unless overridden. On a headless build
  // host that means it would try to launch a browser and bind to localhost
  // only; both are set explicitly here so container health checks can reach it.
  preview: {
    open: false,
    host: true,
    port: Number(process.env.PORT) || 4173,
  },
})
