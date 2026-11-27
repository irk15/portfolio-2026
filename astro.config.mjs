import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://irk15.github.io',
  base: '/portfolio-2026/',
  integrations: [sitemap()],
  image: {
    responsiveStyles: true,
  },
});
