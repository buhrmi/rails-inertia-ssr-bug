import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'
import ruby from 'vite-plugin-ruby'
import inertia from '@inertiajs/vite'

export default defineConfig({
  plugins: [
    svelte(),
    ruby(),
    inertia({
      ssr: {
        entry: 'entrypoints/inertia.js',        
      },
    }),
  ],
})
