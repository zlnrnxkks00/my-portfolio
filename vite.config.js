import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    // Разрешаем доступ к видеофайлам
    fs: {
      strict: false,
      allow: ['..']
    }
  },
  // Указываем, что видеофайлы - это статические ресурсы
  assetsInclude: ['**/*.mp4', '**/*.webm', '**/*.ogg']
})