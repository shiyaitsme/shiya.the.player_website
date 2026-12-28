import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { host: true, port: 5173 },
  build: {
    rollupOptions: {
      output: {
        // Stable vendor chunks: they keep their hash between deploys when only
        // site code/content changes, so returning visitors reuse the cache.
        manualChunks(id) {
          // Vite's lazy-import helper must not land in a 3D chunk, or the
          // main bundle would import (and preload) three.js on first paint.
          if (id.includes('vite/preload-helper')) return 'react'
          if (!id.includes('node_modules')) return
          if (/node_modules\/three\//.test(id)) return 'three'
          if (/@react-three|postprocessing|three-stdlib|maath/.test(id)) return 'r3f'
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react'
          if (/framer-motion|motion-dom|motion-utils/.test(id)) return 'motion'
          if (/node_modules\/gsap\//.test(id)) return 'gsap'
        },
      },
    },
    // three.js alone is ~650 kB minified and can't be split further. It is only
    // fetched by the lazy 3D scenes, never by the first paint.
    chunkSizeWarningLimit: 750,
  },
})
