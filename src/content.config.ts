// src/content.config.ts — Colección de proyectos (CLAUDE.md, sección 2.2)
// Un archivo Markdown por proyecto e idioma: src/content/projects/{en,es}/<slug>.md
// El slug sale del nombre del archivo (igual en los dos idiomas); el id de la entrada es '<lang>/<slug>'.
import { defineCollection, z } from 'astro:content';
import { file, glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      lang: z.enum(['en', 'es']),
      type: z.enum(['architecture', 'cloud', 'webapp', 'ai', 'backend', 'erp', 'landing', 'desktop']),
      summary: z.string().max(140), // una línea de impacto para la card
      company: z.string(), // o "Confidential"
      companyUrl: z.string().url().optional(),
      engagement: z.string().optional(), // p. ej. "External consultant via Infinity Apps"
      year: z.number(),
      role: z.string(),
      stack: z.array(z.string()),
      highlights: z.array(z.string()).max(4).default([]), // resultados clave para la ficha
      metrics: z.array(z.object({ value: z.string(), label: z.string() })).max(3).default([]), // solo cifras validadas por Noel
      cover: image().optional(), // sin portada, la card usa una ilustración del DS
      // qué enseña la portada: 'product' (captura del producto) o 'website' (web pública de la empresa o del cliente)
      coverKind: z.enum(['product', 'website']).default('product'),
      // diagrama de arquitectura por capas (ArchDiagram): de izquierda a derecha en escritorio, de arriba abajo en móvil
      diagram: z
        .object({
          caption: z.string(),
          layers: z
            .array(
              z.object({
                label: z.string(),
                core: z.boolean().default(false), // capa central del dominio: borde discontinuo en el color del tipo
                nodes: z.array(z.object({ label: z.string(), sub: z.string().optional(), accent: z.boolean().default(false) })).min(1).max(4),
              })
            )
            .min(2)
            .max(6),
        })
        .optional(),
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      featured: z.boolean().default(false),
      order: z.number().default(100),
      draft: z.boolean().default(true), // un borrador no se publica hasta que Noel lo valida
      links: z.object({ live: z.string().url().optional(), repo: z.string().url().optional() }).optional(),
    }),
});

// Webs diseñadas y desarrolladas (trabajo anterior): card con captura y enlace externo, sin caso de estudio
const localized = z.object({ en: z.string(), es: z.string() });
const sites = defineCollection({
  loader: file('./src/content/sites.json'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      url: z.string().url(),
      cover: image(), // captura 1440×900 en src/assets/sites/
      stack: z.array(z.string()),
      order: z.number().default(100),
      project: z.string().optional(), // slug del caso de estudio relacionado, si existe
      kind: localized,
      summary: z.object({ en: z.string().max(160), es: z.string().max(160) }),
    }),
});

export const collections = { projects, sites };
