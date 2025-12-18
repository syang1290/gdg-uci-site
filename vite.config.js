import path from "path" // 1. Add this import
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      // 2. This maps "@" to your "src" folder
      "@": path.resolve(__dirname, "./src"),
    },
  },
})