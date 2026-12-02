// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Mode statique obligatoire pour hébergement GitHub Pages
  output: 'static',

  // IMPORTANT : Remplacez par votre URL GitHub Pages finale
  // Exemples :
  // - Si le dépôt s'appelle <pseudo>.github.io : site: 'https://<pseudo>.github.io', base: '/'
  // - Si le dépôt est un projet comme 'Site_CV' : site: 'https://<pseudo>.github.io', base: '/Site_CV'
  // Par défaut, nous configurons ici une URL standard prête à être personnalisée :
  site: 'https://baptiste-demoulin.github.io',
  base: '/',

  // Internationalisation native Astro (FR / EN)
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },

  integrations: [
    sitemap({
      filter: (page) => page !== 'https://baptiste-demoulin.github.io/',
      i18n: {
        defaultLocale: 'fr',
        locales: {
          fr: 'fr-FR',
          en: 'en-US',
        },
      },
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
