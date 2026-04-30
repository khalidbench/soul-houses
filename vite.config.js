import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Replace YOUR-GITHUB-USERNAME with your actual GitHub username
  base: '/soul-houses/',
  plugins: [react()],
})
