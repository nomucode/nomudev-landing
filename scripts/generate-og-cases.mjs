#!/usr/bin/env node
// Genera una imagen Open Graph (1200×630) por caso de estudio e idioma: public/og/work/<slug>-<lang>.png
// Es lo que se ve al compartir el enlace de un proyecto en LinkedIn, Slack o WhatsApp.
// Uso: npm run brand  (o node scripts/generate-og-cases.mjs). Requiere sharp y js-yaml, incluidos con Astro.
// Solo se generan los proyectos publicados (draft: false). CaseStudy usa la imagen si existe; si no, la OG general.
// Los colores replican los tokens primitivos de src/styles/theme.css (como generate-brand-assets.mjs).
import { mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import yaml from 'js-yaml';

const MARK = 'src/assets/brand/nomudev-mark.png';
const SRC = 'src/content/projects';
const OUT = 'public/og/work';
const C = { canvas: '#09090b', fg: '#fafafa', muted: '#a1a1aa', subtle: '#8a8a93', line: '#27272a' };
// Color de cada tipo de proyecto (ProjectService.TYPE_COLOR → tokens --color-cat-*)
const CAT = { blue: '#29b6f6', green: '#00e676', violet: '#a78bfa', amber: '#fbbf24' };
const TYPE_COLOR = { architecture: CAT.violet, cloud: CAT.amber, webapp: CAT.green, ai: CAT.violet, backend: CAT.blue, erp: CAT.amber, landing: CAT.blue, desktop: CAT.violet };
// Copia de projectTypes y de la etiqueta de caso de estudio (src/i18n/{en,es}.ts)
const COPY = {
  en: { eyebrow: 'CASE STUDY', types: { architecture: 'Architecture', cloud: 'Cloud & DevOps', webapp: 'Web app', ai: 'Applied AI', backend: 'Backend', erp: 'ERP', landing: 'Landing', desktop: 'Desktop' } },
  es: { eyebrow: 'CASO DE ESTUDIO', types: { architecture: 'Arquitectura', cloud: 'Cloud y DevOps', webapp: 'Aplicación web', ai: 'IA aplicada', backend: 'Backend', erp: 'ERP', landing: 'Landing', desktop: 'Escritorio' } },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Parte un texto en líneas de como mucho `max` caracteres (sin cortar palabras), con un límite de líneas
const wrap = (text, max, lines) => {
  const out = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    if ((line + ' ' + word).trim().length > max && line) {
      out.push(line);
      line = word;
    } else line = (line + ' ' + word).trim();
  }
  if (line) out.push(line);
  if (out.length > lines) {
    out.length = lines;
    out[lines - 1] = out[lines - 1].replace(/\s*\S*$/, '') + '…';
  }
  return out;
};

const frontmatter = (file) => yaml.load(readFileSync(file, 'utf8').split(/^---$/m)[1]);

mkdirSync(OUT, { recursive: true });
const mark = await sharp(MARK).resize(96, 96).toBuffer();

for (const lang of ['en', 'es']) {
  for (const name of readdirSync(join(SRC, lang)).filter((f) => f.endsWith('.md'))) {
    const d = frontmatter(join(SRC, lang, name));
    if (d.draft !== false) continue;
    const slug = name.replace(/\.md$/, '');
    const cat = TYPE_COLOR[d.type] ?? CAT.blue;
    const title = wrap(d.title, 30, 3);
    const metric = d.metrics?.[0];
    const long = title.length > 2;
    const titleY = long ? 220 : 232;
    const lineH = long ? 64 : 70;
    const metaY = titleY + title.length * lineH + 6;

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
      <defs>
        <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#ffffff" fill-opacity="0.07"/></pattern>
        <radialGradient id="glow" cx="88%" cy="8%" r="60%"><stop offset="0" stop-color="${cat}" stop-opacity="0.26"/><stop offset="1" stop-color="${cat}" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="1200" height="630" fill="${C.canvas}"/>
      <rect width="1200" height="630" fill="url(#dots)"/>
      <rect width="1200" height="630" fill="url(#glow)"/>
      <rect x="40" y="40" width="1120" height="550" rx="24" fill="none" stroke="${C.line}"/>
      <circle cx="102" cy="134" r="6" fill="${cat}"/>
      <text x="120" y="142" font-family="JetBrains Mono, Menlo, monospace" font-size="22" letter-spacing="3" fill="${cat}">${esc(`${COPY[lang].eyebrow} · ${COPY[lang].types[d.type] ?? d.type} · ${d.year}`.toUpperCase())}</text>
      ${title.map((l, i) => `<text x="96" y="${titleY + i * lineH}" font-family="Inter, Helvetica, Arial, sans-serif" font-size="${long ? 54 : 60}" font-weight="700" letter-spacing="-1.5" fill="${C.fg}">${esc(l)}</text>`).join('\n      ')}
      <text x="96" y="${metaY}" font-family="Inter, Helvetica, Arial, sans-serif" font-size="26" fill="${C.muted}">${esc(`${d.company} · ${d.role}`)}</text>
      ${metric ? `<text x="96" y="520" font-family="JetBrains Mono, Menlo, monospace" font-size="60" font-weight="700" fill="${cat}">${esc(metric.value)}</text>
      <text x="96" y="556" font-family="JetBrains Mono, Menlo, monospace" font-size="18" letter-spacing="2" fill="${C.subtle}">${esc(wrap(metric.label.toUpperCase(), 68, 1)[0])}</text>` : ''}
      <text x="1104" y="142" text-anchor="end" font-family="JetBrains Mono, Menlo, monospace" font-size="22" fill="${C.subtle}">nomudev.com · Noel Muñoz</text>
    </svg>`;

    const out = join(OUT, `${slug}-${lang}.png`);
    await sharp(Buffer.from(svg)).composite([{ input: mark, left: 1008, top: 462 }]).png({ compressionLevel: 9 }).toFile(out);
    console.log(`✔ ${out}`);
  }
}
