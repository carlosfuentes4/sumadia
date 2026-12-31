// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Public URL used for canonicals, hreflang, Open Graph and the sitemap.
// Override with SITE_URL when the final domain is known.
const site = process.env.SITE_URL || 'https://sumadia.pages.dev';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } } }),
  ],
  vite: { plugins: [tailwindcss()] },
});
