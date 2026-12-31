/**
 * Project-level settings. Everything that is not copy lives here.
 */
export const site = {
  name: 'Sumadia',
  wordmark: 'sumadia.',
  founder: 'Carlos Fuentes',
  /**
   * Public contact for pilot enquiries, confirmed by the founder.
   * PUBLIC_CONTACT_EMAIL overrides it.
   */
  contactEmail: (import.meta.env.PUBLIC_CONTACT_EMAIL || 'davfuentes6@gmail.com').trim(),
} as const;

export type Lang = 'en' | 'es';

export const langs: Lang[] = ['en', 'es'];
export const paths: Record<Lang, string> = { en: '/', es: '/es/' };
export const ogLocale: Record<Lang, string> = { en: 'en_US', es: 'es_HN' };

/** Section anchors are the same in both languages, so the switcher is simple. */
export const anchors = {
  how: 'how-it-works',
  impact: 'impact',
  about: 'about',
  pilot: 'pilot',
} as const;
