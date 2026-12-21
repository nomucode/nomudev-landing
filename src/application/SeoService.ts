// src/application/SeoService.ts
// Datos estructurados (schema.org JSON-LD): perfil profesional y casos de estudio.
import type { Project } from '../domain/models';
import type { Lang } from '../i18n';
import { LOCALE_META, localizePath, useTranslations } from '../i18n';
import { CONTACT, PROFILE, SITE } from './ProfileService';

type JsonLd = Record<string, unknown>;

const absolute = (path: string) => new URL(path, SITE.url).href;

const ids = {
  person: `${SITE.url}/#person`,
  website: `${SITE.url}/#website`,
};

export class SeoService {
  static website(lang: Lang): JsonLd {
    return {
      '@type': 'WebSite',
      '@id': ids.website,
      url: absolute('/'),
      name: SITE.brand,
      inLanguage: LOCALE_META[lang].htmlLang,
      publisher: { '@id': ids.person },
    };
  }

  static person(lang: Lang): JsonLd {
    const t = useTranslations(lang);
    return {
      '@type': 'Person',
      '@id': ids.person,
      name: PROFILE.name,
      jobTitle: t.profile.jobTitle,
      description: t.meta.homeDescription,
      url: absolute(localizePath('/', lang)),
      address: { '@type': 'PostalAddress', addressLocality: PROFILE.locality, addressCountry: PROFILE.country },
      sameAs: [CONTACT.linkedin, CONTACT.github],
      knowsAbout: PROFILE.knowsAbout,
      knowsLanguage: PROFILE.languages,
      alumniOf: { '@type': 'EducationalOrganization', name: PROFILE.alumniOf },
    };
  }

  // La home es la página de perfil de Noel
  static profilePage(lang: Lang): JsonLd {
    return {
      '@type': 'ProfilePage',
      url: absolute(localizePath('/', lang)),
      inLanguage: LOCALE_META[lang].htmlLang,
      isPartOf: { '@id': ids.website },
      mainEntity: { '@id': ids.person },
    };
  }

  static caseStudy(lang: Lang, project: Project): JsonLd {
    return {
      '@type': 'CreativeWork',
      '@id': `${absolute(project.href)}#work`,
      name: project.title,
      description: project.summary,
      url: absolute(project.href),
      inLanguage: LOCALE_META[lang].htmlLang,
      dateCreated: String(project.year),
      keywords: project.stack.join(', '),
      creator: { '@id': ids.person },
    };
  }

  static breadcrumb(items: { name: string; path: string }[]): JsonLd {
    return {
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: absolute(item.path) })),
    };
  }

  // Un único bloque JSON-LD con @graph para toda la página
  static graph(nodes: JsonLd[]): string {
    return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes });
  }
}
