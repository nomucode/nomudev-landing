// src/i18n/config.ts
// Idiomas del sitio: inglés (principal, sin prefijo) y español (/es/).

export const LANGS = ['en', 'es'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

export const LOCALE_META: Record<Lang, { htmlLang: string; ogLocale: string; label: string }> = {
  en: { htmlLang: 'en', ogLocale: 'en_US', label: 'English' },
  es: { htmlLang: 'es-ES', ogLocale: 'es_ES', label: 'Español' },
};

export function getLang(currentLocale: string | undefined): Lang {
  return currentLocale === 'es' ? 'es' : 'en';
}

// Prefija una ruta interna según el idioma. Las rutas siempre terminan en "/" (trailingSlash: 'always').
export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === DEFAULT_LANG ? clean : `/es${clean}`;
}
