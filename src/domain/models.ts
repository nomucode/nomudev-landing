// src/domain/models.ts

export type ProjectType = 'architecture' | 'cloud' | 'webapp' | 'ai' | 'backend' | 'erp' | 'landing' | 'desktop';

export interface ProjectMetric {
  value: string;
  label: string;
}

// Proyecto ya localizado, listo para la UI (fuente: colección `projects`)
export interface Project {
  slug: string;
  title: string;
  type: ProjectType;
  color: string; // token CSS del tipo, p. ej. 'var(--color-cat-webapp)'
  summary: string;
  company: string;
  companyUrl?: string;
  engagement?: string;
  year: number;
  role: string;
  stack: string[];
  highlights: string[];
  metrics: ProjectMetric[];
  coverKind: 'product' | 'website';
  featured: boolean;
  draft: boolean;
  href: string; // ruta localizada del caso de estudio
}

// Web diseñada y desarrollada (fuente: colección `sites`)
export interface Site {
  id: string;
  name: string;
  url: string;
  kind: string;
  summary: string;
  stack: string[];
  projectHref?: string; // caso de estudio relacionado, si existe
}

export interface SkillGroup {
  id: 'frontend' | 'backend' | 'cloud' | 'data' | 'practices';
  items: string[];
}
