import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { ESPANA_PUBLICADA, ESPANA_RUTAS } from './src/data/site.js';

// Web de Project Robin. Todas las URLs terminan en "/" igual que en WordPress
// para no perder nada de lo que Google ya tiene indexado.
export default defineConfig({
  site: 'https://project-robin.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/reserva-confirmada/') &&
        !page.includes('/gracias/') &&
        !page.includes('/yuselico-studios/') &&
        !page.includes('/estudiaenholanda/') &&
        !page.includes('/veteaholanda/') &&
        !page.includes('/telefonorojo/') &&
        !page.includes('/numerusfixus/') &&
        !page.includes('/vaparaaholanda/') &&
        !page.includes('/webinar19-12/') &&
        !page.includes('/destrozatusproblemas/') &&
        !page.includes('/webinar19-12c/') &&
        !page.includes('/estafa/') &&
        !page.includes('/retarwebinar21-11/') &&
        !page.includes('/robin-junior-retarwebinar21-11/') &&
        !page.includes('/unitourlisboa/') &&
        !page.includes('/unitourcanarias/') &&
        !page.includes('/canarias/') &&
        !page.includes('/parkschooltalk/') &&
        !page.includes('/charlascolegios/') &&
        !/\/the-european-experience\/.+-2\/$/.test(page) && // duplicados: canonical a /universidades/<slug>/ // landing de campaña, solo con enlace directo
        (ESPANA_PUBLICADA || !ESPANA_RUTAS.some((r) => page.endsWith(r))),
    }),
  ],
});
