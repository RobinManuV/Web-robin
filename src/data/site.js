// ============================================================
// Datos generales de la web: menú, contacto, equipo, testimonios.
// Cambia aquí un texto y se actualiza en todas las páginas.
// ============================================================

// ------------------------------------------------------------
// ESPAÑA (para estudiantes de fuera de España: Latinoamérica, Francia, Portugal…)
// ESPANA_PUBLICADA = true: sus páginas se publican y Google las indexa.
//   A quien entra DESDE ESPAÑA no se le enseña en el menú, la portada ni el
//   formulario (países en ESPANA_PAISES_OCULTA, src/lib/geo-espana.mjs), aunque
//   con un enlace directo sí puede ver sus páginas.
// ESPANA_PUBLICADA = false: no se publica para nadie (sus URLs redirigen a la home).
// ------------------------------------------------------------
export const ESPANA_PUBLICADA = true;
export { ESPANA_PAISES_OCULTA } from '../lib/geo-espana.mjs';

// URLs de la sección España (las usan astro.config.mjs y scripts/postbuild.mjs)
export const ESPANA_RUTAS = [
  '/estudiar-universidad-espana/',
  '/contacto-estudiar-en-espana/',
  '/universidades/esade/',
  '/universidades/ie-university/',
  '/universidades/universidad-alfonso-x-el-sabio-uax/',
  '/universidades/universidad-carlos-iii-de-madrid-uc3m/',
  '/universidades/universidad-complutense-de-madrid-ucm/',
  '/universidades/universidad-de-deusto/',
  '/universidades/universidad-de-navarra-unav/',
  '/universidades/universidad-politecnica-de-madrid-upm/',
  '/universidades/universidad-pontificia-comillas-icai-icade/',
  '/universidades/universitat-politecnica-de-catalunya-upc/',
];

export const SITE = {
  name: 'Project Robin',
  url: 'https://project-robin.com',
  slogan: 'The world is your campus',
  defaultDescription:
    'Te acompañamos para estudiar en Holanda: elección de universidad, admisión, alojamiento y trámites, con apoyo antes y durante tu llegada.',
  defaultImage: '/wp-content/uploads/2026/04/Robin-en-Bici.png',
  gtmId: 'GTM-WVLVH4GQ',
  logo: '/wp-content/uploads/2024/12/Estudia-en-holanda-project-robin-logo.png',
  logoLight: '/wp-content/uploads/2026/04/Copy-of-Logo-en-blanco-con-fondo-transparente.png',
  loginUrl: 'https://project-robin.com/login', // portal del alumno
};

// Recomendador de carreras (Robin Bachelor Matching Tool), servido en project-robin.com/rbmt/.
// Se incrusta en la home y en /destinos/, y los colegios entran a su panel desde /colegios/.
// Si cambia de URL, se cambia aquí y en las claves de src/i18n/*.json que la contienen.
export const RECOMENDADOR = {
  url: 'https://project-robin.com/rbmt/',
  adminUrl: 'https://project-robin.com/rbmt/admin/',
  // Solicitud de acceso para colegios (botón «Solicitar acceso» del carrusel de /colegios/)
  colegiosUrl: 'https://project-robin.com/rbmt/colegios/',
};

export const CONTACT = {
  email: 'hello@project-robin.com',
  phone: '+34 711 55 70 29',
  city: 'Madrid, España',
  linkedin: 'https://www.linkedin.com/company/project-robin/',
};

// Ciudades de Holanda (orden del menú y del listado /destinos/)
export const CIUDADES = [
  { slug: 'twente', name: 'Twente' },
  { slug: 'breda', name: 'Breda' },
  { slug: 'leiden', name: 'Leiden' },
  { slug: 'groningen', name: 'Groningen' },
  { slug: 'amsterdam', name: 'Ámsterdam' },
  { slug: 'la-haya', name: 'La Haya' },
  { slug: 'utrecht', name: 'Utrecht' },
  { slug: 'rotterdam', name: 'Róterdam' },
  { slug: 'delft', name: 'Delft' },
  { slug: 'maastricht', name: 'Maastricht' },
  { slug: 'eindhoven', name: 'Eindhoven' },
];

const NAV_COMPLETO = [
  {
    label: 'Holanda',
    href: '/destinos/',
    children: [
      { label: 'Eindhoven', href: '/destinos/eindhoven/' },
      { label: 'Ámsterdam', href: '/destinos/amsterdam/' },
      { label: 'Maastricht', href: '/destinos/maastricht/' },
      { label: 'Róterdam', href: '/destinos/rotterdam/' },
      { label: 'Groningen', href: '/destinos/groningen/' },
      { label: 'Leiden', href: '/destinos/leiden/' },
      { label: 'La Haya', href: '/destinos/la-haya/' },
      { label: 'Utrecht', href: '/destinos/utrecht/' },
      { label: 'Delft', href: '/destinos/delft/' },
      { label: 'Breda', href: '/destinos/breda/' },
      { label: 'Twente', href: '/destinos/twente/' },
    ],
  },
  {
    label: 'España',
    href: '/estudiar-universidad-espana/',
    geoHide: true, // no se muestra a quien entra desde España
    children: [
      { label: 'ESADE', href: '/universidades/esade/' },
      { label: 'IE University', href: '/universidades/ie-university/' },
      { label: 'Universidad Alfonso X el Sabio (UAX)', href: '/universidades/universidad-alfonso-x-el-sabio-uax/' },
      { label: 'Universidad Carlos III de Madrid (UC3M)', href: '/universidades/universidad-carlos-iii-de-madrid-uc3m/' },
      { label: 'Universidad Complutense de Madrid (UCM)', href: '/universidades/universidad-complutense-de-madrid-ucm/' },
      { label: 'Universidad de Deusto', href: '/universidades/universidad-de-deusto/' },
      { label: 'Universidad de Navarra (UNAV)', href: '/universidades/universidad-de-navarra-unav/' },
      { label: 'Universidad Politécnica de Madrid (UPM)', href: '/universidades/universidad-politecnica-de-madrid-upm/' },
      { label: 'Universidad Pontificia Comillas (ICAI / ICADE)', href: '/universidades/universidad-pontificia-comillas-icai-icade/' },
      { label: 'Universitat Politècnica de Catalunya (UPC)', href: '/universidades/universitat-politecnica-de-catalunya-upc/' },
    ],
  },
  {
    label: 'Multicampus',
    href: '/the-european-experience/',
    children: [
      { label: 'Albert School', href: '/universidades/albert-school/' },
      { label: 'Forward College', href: '/universidades/forward-college/' },
      { label: 'ESCP Business School', href: '/universidades/escp-business-school/' },
    ],
  },
  { label: 'Comunidad', href: '/comunidad/' },
  { label: 'Nosotros', href: '/sobre-nosotros/' },
  { label: 'Colegios', href: '/colegios/' },
];

export const NAV = NAV_COMPLETO.filter((item) => ESPANA_PUBLICADA || item.label !== 'España');

export const FOOTER = {
  tagline: 'Tu Futuro Empieza Aquí.',
  subtitle: 'Asesoramiento experto para estudiar, vivir y triunfar en el extranjero.',
  columns: [
    {
      title: 'Explorar',
      links: [
        { label: 'Sobre Nosotros', href: '/sobre-nosotros/' },
        { label: 'Blog', href: '/blog/' },
        { label: 'Destinos', href: '/destinos/' },
        { label: 'Servicios', href: '/servicios/' },
        { label: 'Contacto', href: '/contacto/' },
      ],
    },
    {
      title: 'Servicios',
      links: [
        { label: 'Asesoramiento Completo', href: '/servicios/asesoramiento-completo/' },
        { label: 'Aeroespaciales Delft', href: '/servicios/aeroespaciales-delft/' },
        { label: 'Pack Llegada', href: '/servicios/pack-llegada/' },
        { label: 'Mentoría', href: '/servicios/mentoria/' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Aviso legal', href: '/aviso-legal/' },
        { label: 'Política de Cookies', href: '/politica-de-cookies/' },
        { label: 'Política de Privacidad', href: '/politica-de-privacidad/' },
      ],
    },
  ],
};

export const EQUIPO = [
  {
    name: 'Noel Cortés',
    role: 'Co-fundador',
    bio: 'Graduado en Economía y Business en Maastricht University. Ex M&A en Deloitte.',
    linkedin: 'https://es.linkedin.com/in/noelcorteslink',
  },
  {
    name: 'María Gavira',
    role: 'Co-fundadora',
    bio: 'Graduada en International Business en Maastricht University. Ex AlphaSights.',
    linkedin: 'https://uk.linkedin.com/in/maria-gavira-martinez-170638259',
  },
  {
    name: 'Manuel Fernández',
    role: 'Co-fundador',
    bio: 'Graduado en Economía y Business en Maastricht. MIM @ ESCP. Ex Bloomberg.',
    linkedin: 'https://nl.linkedin.com/in/manuel-fernandez-prieto',
  },
];

export const TESTIMONIOS = [
  {
    name: 'Mónica (Tenerife)',
    program: 'European Law, Maastricht.',
    photo: '/wp-content/uploads/2024/12/Testimonios-de-estudiar-en-HOlanda-project-robin-4-300x300.jpg',
    text: 'Estudiar y vivir en Maastricht sin duda ha sido una de las experiencias más enriquecedoras de mi vida. La ciudad está llena de lugares fascinantes y gente increíble, ofreciendo una mezcla de oportunidades culturales y académicas. Personalmente, estoy cursando la carrera de Derecho Europeo, un programa altamente estimulante que ofrece una perspectiva comparativa de los sistemas legales y cómo funciona el sistema de Derecho Europeo. Aunque el trabajo del curso puede ser exigente, con dedicación se saca. Me encanta absolutamente todo sobre Maastricht: la gente, el ambiente y la ciudad en sí.',
  },
  {
    name: 'Lucía (Sevilla)',
    program: 'International Business Maastricht',
    photo: '/wp-content/uploads/2024/12/WhatsApp-Image-2024-12-21-at-14.50.47-1-283x300.jpeg',
    text: 'Lo que más me impresionó al venir a estudiar a Maastricht fue cómo aquí te impulsan a ser independiente y a superar tus límites. La diversidad internacional te enriquece, y estar rodeada de personas así te desafía y motiva constantemente. Mi mentor dijo que estudiar fuera es como hacer un doble grado, y ahora veo que es así. Me impactó darme cuenta de que, muchas veces, me sentía la más “tonta” de la clase, pero eso me hizo comprender que solo así, en cualquier situación, encuentras el mayor potencial de crecimiento. Además, ver lo rápido que avanzas es increíble, tanto a nivel personal como profesional.',
  },
  {
    name: 'Candela (Madrid)',
    program: 'Economics and Business Economics, Maastricht.',
    photo: '/wp-content/uploads/2024/12/Testimonios-de-estudiar-en-HOlanda-project-robin-2-300x300.jpg',
    text: 'Estudiar en Holanda está siendo una de las experiencias de mi vida. Holanda es como un parque de atracciones para estudiantes. Si bien es cierto que la universidad es exigente, todo el tiempo que no dediques a estudiar es para ti. Vivir en una residencia rodeado de tus amigos y del ambiente estudiantil es algo que recomiendo a todo el mundo. Gracias Project Robin por traerme aquí!',
  },
];

// Cifras de la home. Se escriben en el HTML (Google y las IAs las leen)
// y la animación solo cuenta hasta ellas.
export const CIFRAS = [
  { value: 150, suffix: '+', label: 'Alumnos acompañados' },
  { value: 30, suffix: '+', label: 'Universidades en Europa' },
  { value: 2000, suffix: '+', label: 'Programas disponibles' },
  { value: 99, suffix: '%', label: 'Alumnos admitidos', nota: true },
];
// Letra pequeña del asterisco de la cifra marcada con `nota`.
export const CIFRAS_NOTA = '*El porcentaje de admitidos no incluye el curso de preparación de Aerospace Engineering de TU Delft.';

// Partners de la sección "Nuestros partners" en /comunidad/ (cinturón de logos que se mueve solo).
// Para añadir uno: sube el logo a public/fotos/partners/ y añade aquí su nombre, logo y web.
// Si no tiene logo (logo: null), se muestra solo el nombre.
// Con `codigo`, antes de abrir su web sale un aviso con el código de descuento (texto en `aviso`).
export const PARTNERS = [
  { name: 'CJP', logo: '/fotos/partners/cjp.svg', url: 'https://www.cjp.nl/' },
  { name: 'Revolut', logo: '/fotos/partners/revolut.svg', url: 'https://www.revolut.com/' },
  { name: 'The Social Hub', logo: '/fotos/partners/tsh.svg', url: 'https://www.thesocialhub.co/' },
  { name: 'Linkmaas', logo: '/fotos/partners/linkmaas.webp', url: 'https://www.instagram.com/link.maas/' },
  { name: 'The Circo', logo: '/fotos/partners/circo.webp', url: 'https://www.thecirco.nl/' },
  { name: 'Student Experience', logo: '/fotos/partners/tse.svg', url: 'https://studentexperience.com/locations/4/amsterdam-ndsm' },
  { name: 'Scope Maastricht', logo: '/fotos/partners/scope.svg', url: 'https://www.scope-maastricht.nl/' },
  { name: 'Hispania Groningen', logo: '/fotos/partners/hispania.webp', url: 'https://www.hispaniagroningen.com/' },
  {
    name: 'Swapfiets',
    slug: 'swapfiets',
    logo: '/fotos/partners/swapfiets.webp',
    url: 'https://swapfiets.nl/en-NL/students',
    codigo: 'ROBIN',
    aviso: 'tienes 20 € adicionales de descuento.',
  },
  { name: 'Translayte', logo: '/fotos/partners/translayte.webp', url: 'https://translayte.com/certified-translations?ref=281516' },
  { name: 'British Council', logo: '/fotos/partners/british-council.svg', url: 'https://www.britishcouncil.es/' },
];

// Vídeos cortos (YouTube Shorts) de la sección "Sin guión, sin filtro" en /comunidad/.
// Para añadir uno nuevo, pega aquí su enlace de YouTube.
export const VIDEOS_TESTIMONIOS = [
  'https://youtube.com/shorts/9av6yvgeb3k',
  'https://youtube.com/shorts/prTC5wdVUh8',
  'https://youtube.com/shorts/fowj-Y7rTYM',
  'https://youtube.com/shorts/IXtgEwSdxm8',
  'https://youtube.com/shorts/zt4hiX4gX34',
  'https://youtube.com/shorts/Esc-pihe_04',
];
