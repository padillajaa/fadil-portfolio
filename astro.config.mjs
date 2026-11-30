// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  output: 'static',
  site: 'https://fadil-portfolio.workers.dev', // TODO: update when custom domain is confirmed

  integrations: [
    mdx(),
    sitemap(),
  ],

  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  // Image optimization
  image: {
    domains: [],
  },
});
