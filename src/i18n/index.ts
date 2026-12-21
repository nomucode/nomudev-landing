// src/i18n/index.ts — Acceso al copy según el idioma
import { en } from './en';
import { es } from './es';
import type { Lang } from './config';

export * from './config';
export type { Dict } from './en';

const dictionaries = { en, es };

export function useTranslations(lang: Lang) {
  return dictionaries[lang];
}
