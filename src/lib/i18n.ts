// Languages of the site (docs/content.md → Languages). English is served at the root and Spanish under /es/.

export const languages = { en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

/** Locale used to format dates in each language. */
export const locales: Record<Lang, string> = { en: 'en-US', es: 'es-ES' };

/** The other language, for the language switch. */
export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'es' : 'en');

/**
 * The pages of the site and their path in each language. Each language has its own slugs.
 * A page without a path in a language has no version in it, and links to it use the English page.
 */
export const pages = {
  home: { en: '/', es: '/es/' },
  posts: { en: '/posts/', es: '/es/posts/' },
  whatIUse: { en: '/what-i-use/', es: '/es/lo-que-uso/' },
  about: { en: '/about/', es: '/es/sobre-mi/' },
  privacy: { en: '/privacy/', es: '/es/privacidad/' },
} satisfies Record<string, Partial<Record<Lang, string>> & { en: string }>;
export type Page = keyof typeof pages;

/** Path of a page in a language, or its English path when it has no version in that language. */
export function pagePath(page: Page, lang: Lang): string {
  const paths: Partial<Record<Lang, string>> & { en: string } = pages[page];
  return paths[lang] ?? paths.en;
}

/** RSS feed of the posts in each language. */
export const feeds: Record<Lang, string> = { en: '/rss.xml', es: '/es/rss.xml' };

/** The language of a path of this site. */
export function langFromPath(pathname: string): Lang {
  return pathname === '/es' || pathname.startsWith('/es/') ? 'es' : 'en';
}

/** The versions of the page at `pathname` in each language, if it is one of `pages`. */
export function pageVersions(pathname: string): Partial<Record<Lang, string>> | undefined {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return Object.values(pages).find((paths) => Object.values(paths).includes(path));
}

/** Texts of the interface in each language. */
export const ui = {
  en: {
    skipToContent: 'Skip to content',
    mainNav: 'Main',
    nav: { posts: 'Posts', whatIUse: 'Uses', about: 'About' },
    rssFeed: 'RSS feed',
    privacy: 'Privacy',
    commitTitle: 'Commit this version was built from',
    opensInNewTab: '(opens in a new tab)',
    latestPosts: 'Latest posts',
    allPosts: 'All posts →',
    noPosts: 'No posts yet.',
    draft: '(draft)',
    aboutTitle: 'About',
    aboutDescription: (name: string) => `More about ${name}.`,
    postsTitle: 'Posts',
    postsDescription: 'Notes on software development, AI, home labs, and self-hosting.',
    updated: 'updated',
    readTranslation: 'Leer en español',
    enlargedImage: 'Enlarged image',
    close: 'Close',
    license: {
      before: 'Unless noted otherwise, the text is licensed under',
      textTerms: '(share and adapt it with attribution, for non-commercial purposes), the code under',
      photos: ', and the photos under',
      other: '. For any other use,',
      ask: 'ask me',
    },
    feedCopyright: (text: string, code: string, photos: string) =>
      `Text licensed under ${text}, code under ${code}, and photos under ${photos}, unless noted otherwise`,
  },
  es: {
    skipToContent: 'Saltar al contenido',
    mainNav: 'Principal',
    nav: { posts: 'Posts', whatIUse: 'Lo que uso', about: 'Sobre mí' },
    rssFeed: 'Feed RSS',
    privacy: 'Privacidad',
    commitTitle: 'Commit del que se generó esta versión',
    opensInNewTab: '(se abre en una pestaña nueva)',
    latestPosts: 'Últimos posts',
    allPosts: 'Todos los posts →',
    noPosts: 'Aún no hay posts.',
    draft: '(borrador)',
    aboutTitle: 'Sobre mí',
    aboutDescription: (name: string) => `Más sobre ${name}.`,
    postsTitle: 'Posts',
    postsDescription: 'Notas sobre desarrollo de software, IA, home labs y self-hosting.',
    updated: 'actualizado el',
    readTranslation: 'Read in English',
    enlargedImage: 'Imagen ampliada',
    close: 'Cerrar',
    license: {
      before: 'Salvo que se indique lo contrario, el texto tiene licencia',
      textTerms: '(puedes compartirlo y adaptarlo citando la autoría, sin fines comerciales); el código,',
      photos: ', y las fotos,',
      other: '. Para cualquier otro uso,',
      ask: 'escríbeme',
    },
    feedCopyright: (text: string, code: string, photos: string) =>
      `Texto con licencia ${text}, código con licencia ${code} y fotos con licencia ${photos}, salvo que se indique lo contrario`,
  },
} satisfies Record<Lang, unknown>;
