export type Locale = "en" | "es";

const en = {
  languageNav: "Language",
  english: "English",
  spanish: "Español",
  englishHome: "English homepage",
  siteTitle: "Martín Palmieri | Frontend/Software Developer",
  siteDescription: "Martín Palmieri Frontend/Software Developer.",
  mainNav: "Main",
  tiles: {
    cv: "CV",
    blog: "Blog",
    games: "Games",
    music: "Music",
    art: "Art",
    contact: "Contact",
  },
  comingSoon: "Coming soon",
  emailMe: "Email me",
  opensInNewTab: "opens in a new tab",
  close: "Close",
  backTo: "Back to ",
  cv: {
    title: "Curriculum Vitae | Martín Palmieri",
    description: "Professional experience and background of Martín Palmieri.",
    heading: "Martín Palmieri: work experience",
    trackLabel: "Work experience",
    navLabel: "Experience navigation",
    previous: "Previous experience",
    next: "Next experience",
    statusOf: "of",
    present: "Present",
  },
  games: {
    description: "Play Tejo in your browser and download Impe for Windows and Mac.",
    tejo: "Throw your discs as close as you can to the tejín. Take on eight rivals on the beach or play a friend online.",
    impe: "Impe wants to go to the sun. The rocket costs 500 neons. He has none. Luckily, the fair is in town.",
    play: "Play on tejo.club",
    download: "Download on itch.io",
    trailer: "Watch trailer",
    open: "Open in a new tab",
  },
  blog: {
    title: "Blog | Martín Palmieri",
    description: "Things Martín Palmieri is making, and how it is going.",
    morePosts: "More posts",
    empty: "Nothing here yet.",
    draft: "Draft",
  },
  footer: {
    navLabel: "Social media and contact links",
    email: "Email",
  },
};

const es: typeof en = {
  languageNav: "Idioma",
  english: "English",
  spanish: "Español",
  englishHome: "Inicio en inglés",
  siteTitle: "Martín Palmieri | Desarrollador frontend/software",
  siteDescription: "Martín Palmieri, desarrollador frontend/software.",
  mainNav: "Navegación principal",
  tiles: {
    cv: "CV",
    blog: "Blog",
    games: "Juegos",
    music: "Música",
    art: "Arte",
    contact: "Contacto",
  },
  comingSoon: "Próximamente",
  emailMe: "Escríbeme",
  opensInNewTab: "se abre en una nueva pestaña",
  close: "Cerrar",
  backTo: "Volver a ",
  cv: {
    title: "Currículum | Martín Palmieri",
    description: "Experiencia profesional y trayectoria de Martín Palmieri.",
    heading: "Martín Palmieri: experiencia laboral",
    trackLabel: "Experiencia laboral",
    navLabel: "Navegación por la experiencia laboral",
    previous: "Experiencia anterior",
    next: "Experiencia siguiente",
    statusOf: "de",
    present: "Actualidad",
  },
  games: {
    description: "Jugá al Tejo en el navegador y descargá Impe para Windows y Mac.",
    tejo: "Tirá tus tejos lo más cerca posible del tejín. Enfrentate a ocho rivales en la playa o jugá online con un amigo.",
    impe: "Impe quiere ir al sol. El cohete cuesta 500 neones. Impe tiene 0. Por suerte, llegó la Feria.",
    play: "Jugá en tejo.club",
    download: "Descargá en itch.io",
    trailer: "Ver tráiler",
    open: "Abrir en otra pestaña",
  },
  blog: {
    title: "Blog | Martín Palmieri",
    description: "Las cosas que está haciendo Martín Palmieri y cómo le van saliendo.",
    morePosts: "Más entradas",
    empty: "Todavía no hay nada.",
    draft: "Borrador",
  },
  footer: {
    navLabel: "Redes sociales y contacto",
    email: "Email",
  },
};

export const ui = { en, es } as const;

export type UI = typeof en;

export function t(locale: Locale): UI {
  return ui[locale];
}
