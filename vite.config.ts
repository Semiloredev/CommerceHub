import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig as defineTestConfig } from 'vitest/config'

export default defineTestConfig({
  base: '/CommerceHub/',
  plugins: [react({ compiler: true }), tailwindcss()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
    coverage: { reporter: ['text', 'html'] },
  },
})