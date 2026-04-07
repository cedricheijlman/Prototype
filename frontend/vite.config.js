import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  optimizeDeps: {
    // Heroicons (`hi`) is a separate entry from `react-icons/fa` etc. — pin prebundle.
    include: ['react-icons/hi', 'react-icons/io'],
  },
})
