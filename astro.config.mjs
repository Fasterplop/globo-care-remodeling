// astro.config.mjs
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://signaturehomeinnovations.com',
  integrations: [sitemap()],

  vite: {
    plugins: [tailwindcss()],
  },

  i18n: {
    defaultLocale: "en",
    locales: ["en", "es"],
    routing: {
      prefixDefaultLocale: false
    }
  },

  // Old URLs (Services is now "Demos", the gallery was split into the service pages).
  redirects: {
    '/services': '/demos',
    '/services/renovation': '/demos/residential-renovations',
    '/services/installation': '/demos/installation',
    '/services/demolition': '/demos/demolition',
    '/services/baseboards': '/demos/baseboards',
    '/services/doors': '/demos/doors',
    '/gallery': '/demos',
    '/es/servicios': '/es/demos',
    '/es/servicios/renovacion': '/es/demos/renovaciones-residenciales',
    '/es/servicios/instalacion': '/es/demos/instalacion',
    '/es/servicios/demolicion': '/es/demos/demolicion',
    '/es/servicios/zocalos': '/es/demos/zocalos',
    '/es/servicios/puertas': '/es/demos/puertas',
    '/es/galeria': '/es/demos',
  },

  adapter: cloudflare()
});
