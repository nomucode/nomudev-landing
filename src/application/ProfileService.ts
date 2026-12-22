// src/application/ProfileService.ts
// Datos estructurales del perfil de Noel (fuente: CV, sección 1.0 de CLAUDE.md). El copy localizado vive en src/i18n.
import type { SkillGroup } from '../domain/models';

export const SITE = {
  url: 'https://nomudev.com',
  brand: 'nomudev',
};

// Canales de contacto públicos. El email NUNCA va en texto plano (ni en el HTML ni en este repo, que es público):
// base64 de la dirección invertida; lo decodifica EmailLink.astro en el cliente.
export const CONTACT = {
  linkedin: 'https://www.linkedin.com/in/nomudev/',
  github: 'https://github.com/nomucode',
  githubHandle: 'nomucode',
  emailEncoded: 'bW9jLmxpYW1nQGlyZG9ybWxlb24=',
};

export const PROFILE = {
  name: 'Noel Muñoz',
  locality: 'Valencia',
  country: 'ES',
  timezone: 'CET (UTC+1)',
  languages: ['es', 'ca', 'en'],
  knowsAbout: ['Full-stack development', 'Next.js', 'Vue.js', 'FastAPI', 'Spring Boot', 'Google Cloud', 'Terraform', 'Vertex AI', 'LangChain', 'Domain-Driven Design', 'Hexagonal architecture', 'Legacy migration'],
  alumniOf: 'I.E.S. Abastos',
  heroStack: ['Next.js', 'Vue', 'FastAPI', 'Spring Boot', 'GCP'], // tarjeta del Hero
};

// Stack agrupado (los nombres de las tecnologías no se traducen; las etiquetas de grupo, en i18n)
// Empresas y clientes con los que ha trabajado (fila "Worked with" del Hero). Sin clientes confidenciales.
export const WORKED_WITH = ['Huming Music', 'Musicadders', 'ECO-ONE', 'Oscar Mobility', 'Comunitelia', 'E-Tech Yachting'];

// Cifras del Hero, elegidas a mano (deben existir como métricas validadas en el proyecto).
// `metric` es el índice dentro de `metrics` del proyecto.
export const HERO_METRICS: { slug: string; metric: number }[] = [
  { slug: 'eco-one-central-compras', metric: 1 }, // 3 semanas de cero a producción
  { slug: 'musicadders-workstation', metric: 0 }, // 1 h (antes 3–7 días)
  { slug: 'comunitelia-telecom-portal', metric: 0 }, // 5.000+ líneas
];

// Núcleo del perfil: se muestra primero en Skills, destacado. Una entrada por tecnología o práctica clave.
export const CORE_SKILLS = ['Next.js', 'Spring Boot', 'FastAPI', 'Google Cloud', 'Hexagonal architecture · DDD', 'Vertex AI · LLMs'];

export const SKILLS: SkillGroup[] = [
  { id: 'frontend', items: ['Next.js', 'React', 'Vue.js', 'TypeScript', 'Tailwind CSS'] },
  { id: 'backend', items: ['Python', 'FastAPI', 'Java', 'Spring Boot', 'REST APIs', 'Async queues'] },
  { id: 'cloud', items: ['Google Cloud', 'Cloud Run', 'GKE', 'Compute Engine', 'Cloud Build', 'Terraform', 'Docker', 'CI/CD', 'Azure'] },
  { id: 'data', items: ['MongoDB', 'Vertex AI', 'LangChain', 'LLM integration', 'Spotify & Soundcharts APIs'] },
  { id: 'practices', items: ['Domain-Driven Design', 'Hexagonal architecture', 'Clean Architecture', 'Legacy migration', 'Scrum', 'Jira'] },
];
