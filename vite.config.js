
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Uses '/' in dev so localhost:5173 works directly, and './' in build for GitHub Pages.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? './' : '/',
}))
