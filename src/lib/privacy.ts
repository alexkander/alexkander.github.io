import { locales, type Lang } from './i18n';

/** Date of the last change to the privacy pages (src/pages/privacy.astro and src/pages/es/privacidad.astro). */
export const privacyLastUpdated = new Date('2026-11-22T00:00:00Z');

export const formatLongDate = (date: Date, lang: Lang) =>
  date.toLocaleDateString(locales[lang], { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
