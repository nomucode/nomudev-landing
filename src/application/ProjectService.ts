// src/application/ProjectService.ts
// Lee las colecciones `projects` y `sites` y las devuelve localizadas para la UI.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Project, ProjectType, Site } from '../domain/models';
import { localizePath, type Lang } from '../i18n';
import { HERO_METRICS } from './ProfileService';

// Color de cada tipo de proyecto (tokens de categoría de theme.css)
const TYPE_COLOR: Record<ProjectType, string> = {
  architecture: 'var(--color-cat-desktop)',
  cloud: 'var(--color-cat-erp)',
  webapp: 'var(--color-cat-webapp)',
  ai: 'var(--color-cat-desktop)',
  backend: 'var(--color-cat-landing)',
  erp: 'var(--color-cat-erp)',
  landing: 'var(--color-cat-landing)',
  desktop: 'var(--color-cat-desktop)',
};

// Los borradores (draft: true) solo se ven en desarrollo o con SHOW_DRAFTS=1 (revisión del build)
const SHOW_DRAFTS = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

export type ProjectEntry = CollectionEntry<'projects'>;

// 'en/etech-yachting-ams' → 'etech-yachting-ams'
const slugOf = (entry: ProjectEntry) => entry.id.split('/').pop()!;

const toProject = (entry: ProjectEntry): Project => {
  const d = entry.data;
  const slug = slugOf(entry);
  return {
    slug,
    title: d.title,
    type: d.type,
    color: TYPE_COLOR[d.type],
    summary: d.summary,
    company: d.company,
    companyUrl: d.companyUrl,
    engagement: d.engagement,
    year: d.year,
    role: d.role,
    stack: d.stack,
    highlights: d.highlights,
    metrics: d.metrics,
    coverKind: d.coverKind,
    diagram: d.diagram,
    featured: d.featured,
    draft: d.draft,
    href: localizePath(`/work/${slug}/`, d.lang),
  };
};

export class ProjectService {
  // Entradas de un idioma, de la más reciente/relevante a la menos (order, luego año)
  static async getEntries(lang: Lang): Promise<ProjectEntry[]> {
    const entries = await getCollection('projects', ({ data }) => data.lang === lang && (SHOW_DRAFTS || !data.draft));
    return entries.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
  }

  static async getAll(lang: Lang): Promise<Project[]> {
    return (await this.getEntries(lang)).map(toProject);
  }

  static async getFeatured(lang: Lang): Promise<Project[]> {
    return (await this.getAll(lang)).filter((project) => project.featured);
  }

  static toProject = toProject;
  static slugOf = slugOf;

  // Proyecto siguiente en el orden (circular), para la navegación del caso de estudio
  static async getNext(lang: Lang, slug: string): Promise<Project | undefined> {
    const all = await this.getAll(lang);
    if (all.length < 2) return undefined;
    const i = all.findIndex((project) => project.slug === slug);
    return all[(i + 1) % all.length];
  }

  // Cifras destacadas para el Hero: la primera métrica de cada proyecto destacado
  static async getHighlightMetrics(lang: Lang) {
    return (await this.getFeatured(lang))
      .filter((project) => project.metrics.length > 0)
      .map((project) => ({ ...project.metrics[0], href: project.href, project: project.title }));
  }

  // Cifras del Hero: las elegidas en HERO_METRICS; si alguna no existe, se completa con getHighlightMetrics
  static async getHeroMetrics(lang: Lang, count = 3) {
    const all = await this.getAll(lang);
    const picked = HERO_METRICS.flatMap(({ slug, metric }) => {
      const project = all.find((p) => p.slug === slug);
      const m = project?.metrics[metric];
      return project && m ? [{ ...m, href: project.href, project: project.title }] : [];
    });
    if (picked.length >= count) return picked.slice(0, count);
    const rest = (await this.getHighlightMetrics(lang)).filter((m) => !picked.some((p) => p.href === m.href));
    return [...picked, ...rest].slice(0, count);
  }

  static async getSites(lang: Lang): Promise<{ site: Site; cover: CollectionEntry<'sites'>['data']['cover'] }[]> {
    const [sites, projects] = await Promise.all([getCollection('sites'), this.getAll(lang)]);
    return sites
      .sort((a, b) => a.data.order - b.data.order)
      .map(({ id, data }) => ({
        site: {
          id,
          name: data.name,
          url: data.url,
          kind: data.kind[lang],
          summary: data.summary[lang],
          stack: data.stack,
          projectHref: projects.find((project) => project.slug === data.project)?.href,
        },
        cover: data.cover,
      }));
  }
}
