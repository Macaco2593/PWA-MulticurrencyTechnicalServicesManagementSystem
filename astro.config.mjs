// @ts-check
import { defineConfig } from 'astro/config';
import AstroPWA from '@vite-pwa/astro'

export default defineConfig({
  integrations: [
    AstroPWA({
      /* your pwa options */
    })
  ]
})

// https://astro.build/config
