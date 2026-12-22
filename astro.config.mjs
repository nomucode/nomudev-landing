// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// URLs indexadas de la versión anterior (servicios freelance, inglés en /en/). GitHub Pages no admite
// redirecciones de servidor: Astro genera una página meta-refresh con canónica en cada ruta.
const redirects = {
  '/en': '/',
  '/en/web-development-valencia': '/',
  '/en/web-app-development': '/',
  '/en/desktop-app-development': '/',
  '/en/custom-erp-development': '/',
  '/desarrollo-web-valencia': '/es/',
  '/desarrollo-aplicaciones-web-valencia': '/es/',
  '/aplicaciones-escritorio-a-medida': '/es/',
  '/erp-a-medida-valencia': '/es/',
};

// https://astro.build/config
export default defineConfig({
  site: 'https://nomudev.com',
  // Todas las URLs terminan en "/" (coincide con la salida en directorios de GitHub Pages y con las canónicas)
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  redirects,
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es-ES' } },
      filter: (page) => !page.includes('/privacy/') && !page.includes('/privacidad/') && !Object.keys(redirects).some((from) => page === `https://nomudev.com${from}/`),
    }),
  ],
  build: {
    // CSS en línea (≈10 KB con gzip): evita la petición que bloquea el primer pintado
    inlineStylesheets: 'always',
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
