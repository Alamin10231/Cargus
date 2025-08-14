
import { defineConfig } from 'vite'
import path from "path"
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
    server: {
    host: '127.0.0.1', // IPv4 ব্যবহার করো
    port: 5174         // চাইলে অন্য পোর্টও দিতে পারো
  },
  plugins: [react(),
      tailwindcss()
  ],
   resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
