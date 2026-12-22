import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hancl777.github.io',
  base: '/blog',
  server: {
    port: 4321,
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
