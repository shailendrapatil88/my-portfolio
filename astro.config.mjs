import { defineConfig } from 'astro/config';

// Served by GitHub Pages at https://shailendrapatil88.github.io/my-portfolio/
// For a custom domain, change `site` and set `base` to '/'.
export default defineConfig({
  site: 'https://shailendrapatil88.github.io',
  base: '/my-portfolio',
  vite: {
    // This package's imports have no file extensions, so Node can't load it unbundled.
    environments: { prerender: { resolve: { noExternal: ['@material/material-color-utilities'] } } },
  },
});
