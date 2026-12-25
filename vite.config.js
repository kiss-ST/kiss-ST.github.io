import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // Относительные пути к ресурсам: сборка работает и в корне сайта
  // (https://kiss-st.github.io/), и в любой подпапке GitHub Pages.
  base: './',
})
