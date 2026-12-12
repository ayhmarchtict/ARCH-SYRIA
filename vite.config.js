import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// base './' makes every asset path relative, so the same build works on
// https://USER.github.io/REPO/, on a custom domain, or when opened from any folder.
export default defineConfig({
  base: './',
  plugins: [svelte()],
});
