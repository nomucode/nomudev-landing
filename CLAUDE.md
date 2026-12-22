# CLAUDE.md — Plan maestro de nomudev.com

> Documento rector de **nomudev.com**, el **portfolio personal de Noel Muñoz** para conseguir empleo como ingeniero de software.
> Toda decisión de diseño, copy o código debe poder justificarse con este documento. Si algo no encaja, primero se actualiza este archivo y después se implementa.

---

## 0. Contexto operativo (leer siempre)

### Objetivo de la web (decidido con Noel, diciembre 2026)
- **Que contraten a Noel como empleado** en un puesto fijo bien pagado, en remoto o en Valencia.
- **Audiencia:** recruiters, hiring managers y CTOs. En 30 segundos tienen que saber qué rol hace, qué ha construido, con qué stack, si encaja y cómo contactarle.
- **Ya no es una web de servicios freelance.** Desaparecen las plazas por trimestre, los precios, la llamada de diagnóstico, la propuesta cerrada, el SEO local de servicios y el JSON-LD `ProfessionalService`.

### Estado (22 dic 2026)
La remodelación a portfolio de empleo está **implementada** (I1–I9): inglés en `/` y español en `/es/`, redirecciones de las URLs antiguas, home `Hero → Work → Skills → Websites → About → Contact`, casos de estudio en `/work/<slug>/`, `/work/`, privacidad en los dos idiomas, email protegido y **sin foto** (decisión de Noel: perfil más genérico; el Hero usa la tarjeta `ProfileCard`, un "archivo de configuración" con el perfil). Los 10 proyectos recopilados están publicados (`draft: false`) desde el 22 dic 2026. Lo que queda es **contenido**: más proyectos y elegir los destacados.

### Stack y despliegue
- **Stack:** Astro 5 (salida estática) + Tailwind CSS v4 (plugin de Vite, sin `tailwind.config.js`). Fuentes Inter y JetBrains Mono en versión variable (`@fontsource-variable/*`). Iconos con `lucide-astro`. No hay React ni islas: el JS de cliente son cuatro scripts pequeños incrustados (entradas `[data-reveal]`, spotlight de `BentoCell`, `EmailLink` y el cierre del menú móvil de la `Navbar`, que es un `<details>` y funciona sin JS).
- **Despliegue:** cada push a `master` se publica en GitHub Pages ([.github/workflows/astro.yml](.github/workflows/astro.yml), Node 24 según [.nvmrc](.nvmrc), que trae un npm más nuevo que el local). **Antes de hacer push de un cambio en `package-lock.json`, ejecuta `npx -y npm@latest ci --dry-run --ignore-scripts`**: el npm de CI es más estricto con las dependencias opcionales de otras plataformas (p. ej. `@emnapi/runtime`, dentro de los paquetes WebAssembly de Tailwind y sharp) y falla con "Missing: … from lock file" aunque en local funcione). El dominio está en [public/CNAME](public/CNAME) y existe [public/.nojekyll](public/.nojekyll). **No borres ninguno de los dos.** GitHub Pages no admite redirecciones de servidor: se usan los `redirects` de Astro, que generan páginas meta-refresh.
- **Arquitectura:** capas `src/domain` (tipos) → `src/application` (datos/servicios) → `src/infrastructure/ui` (atoms / molecules / organisms / templates) → `src/pages`. Respeta esta separación.
- **Fluidez:** transiciones entre páginas con View Transitions entre documentos (`@view-transition` en `theme.css`, sin JS; la cabecera queda fija y la portada de la card se transforma en la del caso con `view-transition-name: cover-<slug>`, solo si hay captura), prerender al dejar el cursor sobre un enlace interno (Speculation Rules en el Layout: JSON declarativo, no es JS) y respuesta táctil en cards (`hover:-translate-y-0.5`) y botones (`active:translate-y-px`). Con reduced-motion no hay transición. Navegadores sin soporte navegan como siempre.
- **Rendimiento:** CSS en línea (`inlineStylesheets: 'always'`), precarga del subconjunto latino de Inter y JetBrains Mono en el Layout y `priority` en la primera portada de `/work/` (LCP).
- **Layout:** [src/layouts/Layout.astro](src/layouts/Layout.astro) incluye la Navbar, el Footer, el skip-link, la textura de grano, el JSON-LD y el IntersectionObserver de las entradas. Las páginas solo aportan su `<main>`.

### Idiomas (i18n)
- **Inglés principal, sin prefijo (`/`), y español en `/es/`.** Rutas: `/` · `/work/` · `/work/<slug>/` · `/privacy/`, y en español `/es/` · `/es/work/` · `/es/work/<slug>/` · `/es/privacidad/`.
- `trailingSlash: 'always'`: **todas las rutas internas terminan en `/`**.
- Todo el copy vive en `src/i18n/en.ts` (define el tipo `Dict`) y `src/i18n/es.ts` (replica su forma). El contenido de los proyectos vive en la Content Collection (`src/content/projects/{en,es}/`).
- Los componentes obtienen el idioma con `getLang(Astro.currentLocale)` y el texto con `useTranslations(lang)`, y las rutas con `localizePath()` ([src/i18n/config.ts](src/i18n/config.ts)).
- **Nunca se escribe copy directamente en un componente.** `ProfileService` y `ProjectService` solo guardan datos estructurales (ids, fechas, cifras, URLs).

### Design system (Nomu DS v2)
- [src/styles/theme.css](src/styles/theme.css) es la **única fuente de verdad** de los tokens, organizados en tres capas: primitivos (`--zinc-*`, `--blue-400`… en `:root`, **prohibidos en componentes**), semánticos (`@theme inline`) y de componente.
- Clases semánticas: fondos `bg-canvas` / `bg-surface` / `bg-raised` / `bg-overlay`; texto `text-fg` / `text-fg-body` / `text-fg-muted` / `text-fg-subtle`; bordes `border-line` / `border-line-strong`; acción y estado `primary` / `primary-hover` / `success` / `danger`; categorías `cat-landing` / `cat-webapp` / `cat-desktop` / `cat-erp`, que se reutilizan como color del **tipo de proyecto**.
- Tipografía: `text-display`, `text-h2`, `text-title`, `text-h3`, `text-lead`, `text-ui`, `text-eyebrow`, `text-metric`. Movimiento: `--duration-fast|base|slow` y `--ease-out-soft|in-out`.
- Utilidades: `.container-page`, `.section-y`, `.bg-dots`, `.text-gradient`, `.bento-cell`, `.grid-guides`, `.beam`, `.wave-bar`, `.float-y` y la animación de entrada `[data-reveal]` (solo con la clase `.js` en `<html>`). Todo respeta reduced-motion mediante la regla global de `theme.css`.
- **Gobernanza:** `npm run check` ejecuta `lint:tokens` (falla con hex, rgb/hsl, paleta de Tailwind o valores arbitrarios de color/tamaño fuera de `theme.css`; una excepción justificada lleva `tokens-ignore` en la línea) y `check:contrast` (todos los pares texto/fondo deben cumplir AA). CI lo ejecuta antes del build, junto con `npm run check:types`. Un job aparte del workflow pasa **Lighthouse CI** ([lighthouserc.json](lighthouserc.json): home EN/ES, `/work/` y un caso; rendimiento ≥ 0,9 por el ruido del runner, el resto ≥ 0,95; en local todo da ≥ 95 y accesibilidad 100). No bloquea el despliegue, pero marca el push en rojo. La lista `LEGACY_FILES` de [scripts/check-tokens.mjs](scripts/check-tokens.mjs) solo puede encogerse.

### Componentes reutilizables existentes
- **Átomos:** `Button` (`primary | secondary | ghost`, `href`, `external`), `Badge` (`tone`), `Eyebrow` (`index`), `StatusDot`, `EmailLink` (email protegido; `reveal` muestra la dirección).
- **Moléculas:** `BentoCell` (contenedor con spotlight), `SectionHeader` (eyebrow + H2/H1 + lead), `StatBlock` (métrica), `ProjectCard`, `ProjectCover` (portada, o sin ella la versión mini del diagrama del proyecto en el color del tipo), `ArchDiagram` (diagrama de arquitectura por capas, animado al entrar en pantalla), `SiteCard`, `ProfileCard`, `SectionDivider`.
- **Plantillas:** `HomePage`, `WorkIndex`, `CaseStudy`, `PrivacyPage`.
- **Logo:** el diseño es el de `public/images/3d/nomudevLogoVector.svg` (archivo maestro, **no se referencia**). La web usa [src/assets/brand/nomudev-mark.png](src/assets/brand/nomudev-mark.png) a través de `<Image>`.
- **Sin foto** (decisión de Noel). No se añade ninguna imagen personal.

### SEO
- [Layout.astro](src/layouts/Layout.astro) exige `title`, `description` y `alternates` (ruta en cada idioma) y genera la canónica, el hreflang (`en`, `es-ES`, `x-default`→en) y Open Graph/Twitter.
- Los datos estructurales salen de [SeoService.ts](src/application/SeoService.ts) en un único `@graph`: la home lleva `WebSite` + `ProfilePage` con `mainEntity: Person` (`jobTitle`, `sameAs` LinkedIn + GitHub, `knowsAbout`, `alumniOf`); cada proyecto, `CreativeWork` + `BreadcrumbList`.
- También forman parte: `@astrojs/sitemap` (excluye `/privacy/`), [public/robots.txt](public/robots.txt) (crawlers de IA permitidos), [public/llms.txt](public/llms.txt) (resumen del perfil para LLMs: **actualizarlo si cambian el perfil, los proyectos o las rutas**), las imágenes OG por idioma y por caso de estudio (`public/og/work/`, [scripts/generate-og-cases.mjs](scripts/generate-og-cases.mjs); `CaseStudy` la usa si existe) y los favicons, que se regeneran con `npm run brand` ([scripts/generate-brand-assets.mjs](scripts/generate-brand-assets.mjs)). **Al añadir o cambiar un proyecto, ejecuta `npm run brand`.**
- **URLs antiguas redirigidas** (`redirects` en [astro.config.mjs](astro.config.mjs)): `/en/` → `/`; servicios en español (`/desarrollo-web-valencia/`, `/desarrollo-aplicaciones-web-valencia/`, `/aplicaciones-escritorio-a-medida/`, `/erp-a-medida-valencia/`) → `/es/`; servicios en inglés (`/en/web-development-valencia/`, `/en/web-app-development/`, `/en/desktop-app-development/`, `/en/custom-erp-development/`) → `/`. Si en el futuro cambia una ruta indexada, también se añade una redirección.

### Comandos
```sh
npm install        # CI usa npm ci
npm run dev        # localhost:4321
npm run check      # tokens + contraste AA
npm run check:types # astro check (TypeScript); @astrojs/language-server fijado a 2.16.16 en `overrides` (la 2.17 falla con astro2tsx)
npm run build      # build estático a ./dist; es la validación obligatoria antes de cada commit
npm run preview
npm run brand      # regenera OG general, OG de cada caso (public/og/work/<slug>-<lang>.png) y favicons
npx --yes @lhci/cli@0.14.0 autorun  # Lighthouse sobre dist (lighthouserc.json), tras npm run build
```
No hay tests. Un cambio se da por válido cuando `npm run check` y `npm run build` terminan sin errores y la página se revisa visualmente en móvil (375px) y en escritorio (1440px), en los dos idiomas. Las capturas con Chrome sin interfaz tienen un ancho mínimo de 500px: para revisar móvil, carga la página dentro de un `<iframe>` de 375px.

### Borradores
`draft: true` (por defecto) oculta un proyecto en el build de producción: no sale en la home, ni en `/work/`, ni en el Hero, ni tiene página. En `npm run dev`, o con `SHOW_DRAFTS=1 npm run build`, se ven con la etiqueta "Draft" y un aviso, y su página lleva `noindex`. **Antes de hacer push**, los proyectos validados por Noel pasan a `draft: false`; si no, la sección de proyectos sale vacía.

### Reglas de trabajo para Claude
1. Implementa **una iteración del plan (sección 4) cada vez** y no avances sin validación del usuario.
2. **No inventes métricas, clientes, empresas ni años de experiencia.** Los datos que faltan se marcan como `[[PENDIENTE: …]]` y se le preguntan a Noel. Nada se publica si no está en la tabla 1.0 o si Noel no lo ha aportado.
3. Todo color, radio, sombra o tamaño sale de los tokens de `theme.css`. Nada de valores hex sueltos en los componentes.
4. JavaScript en cliente solo donde aporte valor real. Por defecto, HTML estático.
5. **El copy del sitio se escribe en inglés (idioma principal) y en español (`/es/`)**, siempre los dos. La documentación interna va en español.

---

## 1. Perfil y posicionamiento

### 1.0 Perfil profesional (fuente de verdad: CV de Noel, octubre 2026)

Todo dato biográfico del sitio sale de esta tabla. Si no aparece aquí, no se publica.

| Campo | Dato |
|---|---|
| Nombre | Noel Muñoz |
| Ubicación | Valencia, España (abierto a remoto) |
| Titular del CV | Fullstack Developer |
| Resumen | Fullstack con visión de producto end-to-end. Une interfaces de alto rendimiento (Next.js, Tailwind CSS) con backends robustos (Java Spring Boot, Python). Aplica DDD y Clean Architecture para escalar aplicaciones complejas y modernizar sistemas legacy. Despliegue en Google Cloud y pipelines CI/CD. |
| Idiomas | Español y valenciano (nativos), inglés B2 |
| Formación | CFGS en Desarrollo de Aplicaciones Multiplataforma (DAM), I.E.S. Abastos · Bachillerato Humanístico-Social, C.E.E.D. La Misericordia |
| Stack del CV | React, Next.js, Spring Boot, Python, MongoDB, Git, Docker (+ GCP, Vertex AI, CI/CD) |
| Software creativo | Photoshop, Premiere, Ableton Live |
| Contacto público | LinkedIn `https://www.linkedin.com/in/nomudev/` · GitHub `https://github.com/nomucode` · Email personal de Gmail (**nunca en texto plano en el repo**: el repo es público; está codificado en `ProfileService.CONTACT.emailEncoded`, ver "Email" en la sección 3.2). No se publican ni teléfono ni CV descargable (decisión de Noel). |
| Disponibilidad | Incorporación inmediata; cualquier modalidad (remoto, híbrido o presencial); abierto a trasladarse a otro país (Noel, 22 dic 2026). |
| Foto | `src/assets/images/noel-munoz.jpg` (627×627). `[[PENDIENTE: versión de mayor resolución]]` |

**Experiencia**

| Periodo | Rol | Empresa / proyecto | Logros |
|---|---|---|---|
| 2025 | **CTO · Backend Engineer** | Proyecto UNNE | Dirigió perfiles técnicos y de producto con Scrum (Jira, Slack). Definió la arquitectura técnica integral, programó el core backend y desplegó la infraestructura en Google Cloud. `[[PENDIENTE: ¿sigue vigente en 2026?]]` |
| Ene 2025 – Dic 2025 | **Fullstack Developer · Cloud & DevOps Specialist** | Huming Music S.L. | Migró un ERP monolítico en JS a Next.js. Construyó con Spring Boot la orquestación de datos musicales masivos (Spotify, Soundcharts), conectada a Vertex AI para automatizar insights y consultoría estratégica. |
| Ene 2024 – Ene 2025 | **Backend Developer** | Infinity Apps | Diseñó y desarrolló el frontend de una app de gestión de catálogo musical. Integró varias APIs (Spotify) y colas asíncronas para la importación y el registro de singles y álbumes. |
| Abr 2021 – Dic 2023 | Otras experiencias | — | Hostelería, imagen y sonido. (No se publica en la web.) |
| 2026 | **CTO** | Infinity Apps | Plataforma de anotación para IA médica (confidencial) y central de compras de ECO-ONE (ver proyectos `medical-ai-annotation-platform` y `eco-one-central-compras`). `[[PENDIENTE: resto de 2026]]` |

**Lado humano** (para About, con moderación): técnico de sonido (FOH) e iluminación en proyectos solidarios de la Comunidad Valenciana; miembro de la junta directiva de la asociación Ribarock; músico en la banda Vanity Flair; fotografía, diseño gráfico y producción musical. Soft skills: comunicación, negociación, resolución de conflictos, aprendizaje rápido.

**La experiencia se cuenta a través de los proyectos.** Decisión de Noel: la lista de empresas por sí sola aporta poco. Cada empresa aparece como contexto de un proyecto concreto (qué problema había, qué hizo él, qué resultado tuvo), no en una timeline aparte. La tabla de arriba es la fuente de verdad para fechas y roles; los detalles de cada proyecto los irá aportando Noel.

"Dante Certified" queda descartado (decisión de Noel): no se publica.

**Datos validados:** todos los proyectos publicados y sus cifras están validados por Noel (22 dic 2026), incluido el −50 % de código del ERP de Huming. Las cifras antiguas `<50ms` y `3x` no se usan en ningún sitio.

### 1.1 Posicionamiento

**Titular: "Full-stack Engineer · Cloud & Applied AI"** (en español: "Ingeniero full-stack · Cloud e IA aplicada").

| Por qué | Respaldo real |
|---|---|
| *Full-stack* es el puesto con más ofertas y coincide con el CV | Next.js/React en el front; Spring Boot y Python en el back |
| *Cloud* es un diferencial bien pagado | Despliegue en GCP y CI/CD en Huming y en UNNE |
| *Applied AI* (integrar LLMs y modelos en productos reales) es el área más demandada | Pipelines de datos de Spotify y Soundcharts conectados a Vertex AI en Huming |

- **El rol de CTO en UNNE es una prueba, no el titular.** Demuestra autonomía, arquitectura y trato con producto, pero con unos 2 años de experiencia profesional "Tech Lead" o "Architect" como titular no sería creíble.
- **Sin la etiqueta "Senior".** La autoridad se transmite con lo construido: alcance (ERP, IA, cloud, equipo), problemas reales y calidad visible.
- **Nicho de dominio: la industria musical.** Los tres empleos de desarrollo son del sector (catálogos, distribución, datos de Spotify, IA aplicada). Se cuenta como prueba de que entiende el negocio, sin cerrarse a otros sectores.
- **DAM** respalda la base técnica (multiplataforma). El **perfil creativo** (diseño, foto, música) justifica el cuidado visual de la propia web.

**Mensaje en una frase:** *I build products end-to-end: fast Next.js interfaces, solid Spring Boot and Python backends, deployed on Google Cloud, with AI where it actually helps.*

### 1.2 Tono del copy

| Sí | No |
|---|---|
| Primera persona, directo, concreto ("I migrated…, I designed…") | "Nosotros" de agencia, tono comercial ("reserva una llamada", "plazas") |
| Logros con contexto: problema → qué hice → resultado | Listas de tecnologías sin contexto |
| Técnico cuando aporta credibilidad (una línea, no un párrafo) | Buzzwords ("rockstar", "ninja", "cutting-edge", "synergy") |
| Frases cortas y verbos de acción | Párrafos de más de 3 líneas |
| Honesto con la experiencia | Inflar años, cargos o cifras |

**Fórmula para proyectos y logros:** `Contexto/problema → Qué construí y mi rol → Resultado (medible si está validado) → Stack como prueba`.

**Microcopy técnico:** las etiquetas de sección van en mono (`// 01 — SELECTED WORK`). Como máximo un guiño por sección.

### 1.3 Identidad visual
Se mantiene **Nomu DS v2** tal y como está en `theme.css`: dark mode zinc, primario azul `--blue-400`, éxito verde `--green-400`, el gradiente de marca azul → verde **una sola vez por vista**, acentos como mucho en el 10% de la superficie, Inter para UI y texto y JetBrains Mono para etiquetas, métricas y código. Profundidad con luz y no con sombra (spotlight, dot-grid, aurora suave y grano). Movimiento: 150 / 250 / 500–700 ms con `--ease-out-soft`, y siempre se respeta `prefers-reduced-motion`.

---

## 2. Arquitectura objetivo

### 2.1 Estructura de carpetas
```
src/
├── content.config.ts               # colección `projects` (loader glob + esquema Zod)
├── content/projects/{en,es}/*.md   # un archivo por proyecto e idioma
├── assets/projects/<slug>/         # portada y galería de cada proyecto
├── domain/models.ts                # Project, ProjectType…
├── application/
│   ├── ProfileService.ts           # PROFILE, CONTACT, OPEN_TO, SKILLS (datos estructurales; las fechas y roles de la tabla 1.0 viven en cada proyecto)
│   ├── ProjectService.ts           # getFeatured(lang), getAll(lang), getBySlug(lang, slug), getNext()
│   └── SeoService.ts               # WebSite, ProfilePage/Person, CreativeWork, BreadcrumbList
├── i18n/{config,index,en,es}.ts
├── infrastructure/ui/
│   ├── atoms/                      # Button, Badge, Eyebrow, StatusDot
│   ├── molecules/                  # BentoCell, SectionHeader, StatBlock, ProjectCard, SectionDivider
│   ├── organisms/                  # Navbar, Hero, Work, Skills, About, ContactCTA, Footer
│   └── templates/                  # HomePage, CaseStudy, WorkIndex
├── layouts/Layout.astro
└── pages/
    ├── index.astro                 # home EN
    ├── work/index.astro            # todos los proyectos EN
    ├── work/[slug].astro           # caso de estudio EN
    ├── privacy.astro
    └── es/                         # réplica en español: index, work/index, work/[slug], privacidad
```

### 2.2 Modelo de proyecto ([src/content.config.ts](src/content.config.ts))
Un archivo **Markdown** (`.md`, sin dependencia de MDX) por proyecto e idioma en `src/content/projects/{en,es}/<slug>.md`, con las imágenes en `src/assets/projects/<slug>/`. El esquema Zod está en `content.config.ts` y es la fuente de verdad. Campos: `title`, `slug` (igual en los dos idiomas), `lang`, `type`, `summary` (≤140), `company`, `companyUrl?`, `engagement?` (p. ej. "External consultant via Infinity Apps"), `year`, `role`, `stack[]`, `highlights[]` (≤4, resultados clave para la ficha), `metrics[]` (≤3, **solo cifras validadas**), `cover?` (sin portada, la card usa una ilustración del DS), `coverKind` (`product` si la captura es del producto, `website` si es la web pública de la empresa o del cliente; la portada se pinta dentro de una ventana común con la etiqueta "Product" / "Company website" y, en el caso de estudio, completa y con `alt`), `diagram?` (diagrama de arquitectura por capas: `caption` + `layers[]` con `label`, `core` y `nodes[]` de `label`, `sub?` y `accent`; **solo con datos ya publicados en el caso**), `gallery[]`, `featured`, `order`, `draft` (por defecto `true`: **un proyecto no se publica hasta que Noel lo valida**) y `links { live?, repo? }`.

El cuerpo sigue esta plantilla: **Context → The challenge → The approach** (arquitectura, con diagrama si aplica) **→ The result** (en español: Contexto → El reto → Cómo lo abordé → El resultado).

**Proyectos recopilados**

| Slug | Empresa | Estado | Notas |
|---|---|---|---|
| `etech-yachting-ams` | E-Tech Yachting (vía Infinity Apps), 2024 | **Publicado** (22 dic 2026), datos validados | Validado para producción (portada: captura de BLUEWAVE) |
| `ticketing-platform-recovery` | **Confidencial** (ticketera de Valencia, vía Huming Music), 2025 | **Publicado** (22 dic 2026), datos validados | Validado para producción |
| `huming-match-booker` | Huming Music, 2025 | **Publicado** (22 dic 2026), datos validados | Validado para producción |
| `huming-erp` | Huming Music, 2025 | **Publicado** (22 dic 2026), datos validados (Tech Lead de 4, Next.js + Spring Boot/Vertex AI, GCP prod/pre/test; Martina no es suya; portada genérica de huming.pro) | Validado para producción (−50 % de código confirmado por Noel) |
| `huming-artists-marketplace` | Huming Music, 2025 (artists.huming.pro) | **Publicado** (22 dic 2026), datos validados (Tech Lead de 4; Laravel → Next.js, Firebase → MongoDB, SendGrid, GCP; +30 %/+40 % bolos; 24 artistas contados en la web el 22-12-2026) | Validado para producción ("top 50 startups españolas más innovadoras 2026", revista Emprendedores, confirmado por Noel) |
| `musicadders-workstation` | Musicadders (vía Huming Music), 2025 | **Publicado** (22 dic 2026), datos validados (Frontend Lead + infra frontend en Azure; Next.js; backend .NET de otro equipo; 3–7 días → 1 h; 50+ sellos, 500+ artistas) | Validado para producción (registrador de canciones: flujo guiado, 1 min por canción, encola, registra y distribuye en la fecha elegida) |
| `eco-one-central-compras` | ECO-ONE (vía Infinity Apps), 2026 | **Publicado** (22 dic 2026), datos validados (solo, de cero a producción; Shopify API + Supabase; 500+ hoteles; enlazado desde la web ECO-ONE) | Validado para producción (Next.js; 3 semanas de cero a producción) |
| `medical-ai-annotation-platform` | **Confidencial** (empresa de IA del sector salud, vía Infinity Apps como CTO), 2026 | **Publicado** (22 dic 2026), datos validados (+500 % eficiencia del ciclo; pipelines de golden datasets; **nunca mencionar "slides" ni "parches"**) | Validado para producción |
| `odoo-partner-implementations` | Oscar Mobility + 10+ empresas (partner Odoo vía Infinity Apps), 2026 | **Publicado** (22 dic 2026), datos validados (consultor funcional/técnico y jefe de proyecto, equipo de 3; 10+ empresas, hasta 500 empleados; Odoo 19/20, Community/Enterprise, Odoo.sh/on-premise) | Validado para producción. En Oscar: implantación y mantenimiento de Odoo (Noel, 22 dic 2026). Oscar se puede nombrar (cliente de Infinity Apps); portada: captura de oscar.nl |
| `comunitelia-telecom-portal` | Comunitelia (vía Infinity Apps como CTO), 2026 | **Publicado** (22 dic 2026), datos validados (solo, desde cero; Next.js + arquitectura hexagonal sobre la API SOAP de Aire Networks; 5.000+ líneas, 300 empresas; el "Acceso área clientes" de su web **no** es este portal, sin enlace live) | Validado para producción |

**Diagramas** (`diagram`): Comunitelia, plataforma de entradas, IA médica, ECO-ONE, Musicadders y ERP de Huming (22 dic 2026, pendientes del visto bueno de Noel). Sin diagrama: Match Booker, marketplace de artistas, Odoo y E-Tech.

**Destacados:** decisión de Noel (22 dic 2026): la home muestra 5 (`featured: true`), el primero en formato grande: ECO-ONE, Comunitelia, IA médica, Musicadders y Match Booker. El resto queda en `/work/`. Las 3 cifras del Hero se eligen a mano en `ProfileService.HERO_METRICS` (`ProjectService.getHeroMetrics`).

**Confidencialidad:** si Noel pide que un cliente no se nombre, su nombre no aparece en ningún archivo del repo (ni en el slug, ni en el texto, ni en esta tabla, ni en los commits). Se describe por sector y ciudad y `company` empieza por "Confidential".

**Webs** (colección `sites`, un único JSON con el copy en los dos idiomas; las capturas, 1440×900, están en `src/assets/sites/`): Ribarock, Eventos Skuby, Triz Jordán, Consultoría Quintaesencia, InfinityApps · Odoo, ECO-ONE y AMEV. Noel hizo el **diseño y el desarrollo completos** de las siete, así que la sección puede decir "designed and built end to end". **Sin año por web**: la sección no lleva fechas, porque odoo.infinityapps.es es de su etapa en Infinity Apps (2024) y las demás no tienen una fecha validada. En **ECO-ONE**, la card enlaza al caso `eco-one-central-compras` (campo `project`; el enlace solo aparece cuando el caso está publicado). En **Ribarock** se menciona que forma parte de la junta (validado). Las capturas se rehacen con Chrome sin interfaz, esperando a que terminen las animaciones y rechazando el banner de cookies.

Los 4 proyectos del sitio anterior (Music ERP, AI BI, Match-Booker, Musicadders) solo se migran si Noel los vuelve a contar con detalle.

---

## 3. Estructura de la web

### 3.1 Sitemap
```
/                      Home (EN)
├── #work              Proyectos destacados
├── #skills            Stack
├── #websites          Webs diseñadas y desarrolladas
├── #about             Sobre mí
└── #contact           Contacto
/work/                 Todos los proyectos
/work/<slug>/          Caso de estudio
/privacy/              Privacidad
/es/…                  Réplica en español
```

### 3.2 Home: `Hero → Selected work → Skills → Websites → About → Contact`
La prueba (los proyectos) va antes que la biografía. No hay sección de experiencia: la empresa, el rol y el año van en cada proyecto.

**Dos niveles de trabajo** (decisión de Noel): los **proyectos grandes** (aplicaciones, arquitectura, cloud; todos de 2025 en adelante, salvo E-Tech en 2024) tienen card y caso de estudio. Las **webs** que diseñó y desarrolló antes, en su etapa de webs, van en una sección aparte y más compacta: captura, nombre, tipo, una línea, stack y enlace externo, sin caso de estudio.

| Sección | Contenido |
|---|---|
| **Hero** | Nombre, titular "Full-stack Engineer · Cloud & Applied AI", la frase de valor (1.1), badge `● Open to full-time roles · Remote / Valencia` (según `OPEN_TO`), CTAs `View projects` (primario, ancla a `#work`) + `Email me` (secundario, `mailto:`), enlaces a LinkedIn y GitHub. A la derecha, una card de perfil con foto, ubicación, idiomas y el stack principal. Fondo con dot-grid y aurora; el gradiente va en una palabra del H1. |
| **Selected work** `#work` | `// 01 — SELECTED WORK`. Grid de proyectos `featured`: portada 16:10, badge de tipo, empresa, rol y año, línea de impacto, una métrica (si está validada) y hasta 4 tecnologías. Toda la card enlaza a `/work/<slug>/`. Debajo, CTA `All projects →` hacia `/work/`. |
| **Skills** `#skills` | `// 02 — SKILLS`. Primero una fila "Core stack" (`ProfileService.CORE_SKILLS`, en color primario) y después el stack agrupado: Frontend · Backend · Cloud & DevOps · Data & AI · Architecture & practices. Sin barras ni porcentajes de nivel. |
| **Websites** `#websites` | `// 03 — WEBSITES`. "Websites I've designed and built". Rejilla compacta (`SiteCard variant="compact"`, 2 columnas en móvil y 4 en escritorio) de la colección `sites` ([src/content/sites.json](src/content/sites.json)): miniatura 16:10, tipo, nombre, `Visit ↗` y, si existe, `Case study →`. El resumen y el stack solo salen en la variante `default`. Sin páginas de detalle. |
| **About** `#about` | `// 04 — ABOUT`. Bio corta en primera persona (3–4 frases), una caja con el lado humano (técnico de sonido: "things have to work on the night"), idiomas y formación (DAM). |
| **Contact** `#contact` | `// 05 — CONTACT`. "Looking for a full-stack engineer? Let's talk." Email (botón principal), LinkedIn y GitHub. Debajo, rejilla de disponibilidad (`contact.availability`): incorporación inmediata, modalidad, traslado y zona horaria (CET). |

**Email protegido contra spam.** La dirección **nunca aparece en texto plano**, ni en el HTML generado (ni en `mailto:`, ni en el JSON-LD, ni en `llms.txt`) ni en el código del repo, que es público. Se guarda codificada (base64 de la dirección invertida) en `ProfileService.CONTACT.emailEncoded`, y el átomo `EmailLink` reconstruye el `mailto:` en el cliente al hacer clic o al enfocar el enlace. La dirección visible se inserta con JS; sin JS se muestra la versión con `[at]` y `[dot]`. Se aplica igual en Contact, Footer y privacidad.

**Navbar:** logo · `Work · Skills · Websites · About` (en móvil, dentro de un menú `<details>`) · selector EN/ES · CTA `Contact`. **Hero:** línea de credibilidad (`hero.credibility`: CTO en Infinity Apps · antes en Huming Music) y fila "Worked with" (`ProfileService.WORKED_WITH`, sin clientes confidenciales); la tarjeta `ProfileCard` solo se ve en escritorio. **Cards:** muestran el rol. **Footer:** logo, titular, LinkedIn, GitHub, email, Privacy, selector de idioma y `© {year}`.

### 3.3 Caso de estudio (`/work/<slug>/`)
Breadcrumb → título + resumen → portada (se omite si no hay captura pero sí diagrama) → arquitectura (`ArchDiagram`, si el proyecto tiene `diagram`) → `highlights` → métricas (`StatBlock`) → cuerpo Markdown (context, challenge, approach, result) → ficha (rol, año, empresa, stack) → navegación al proyecto siguiente y CTA de contacto. En escritorio el diagrama va a todo el ancho bajo la portada, y la ficha y las métricas en una columna lateral fija. En móvil el orden es portada → `highlights` → métricas → diagrama → cuerpo → ficha (las métricas y el diagrama se pintan dos veces, una por breakpoint).

### 3.4 Qué se elimina de la versión de servicios
Páginas de servicio y su plantilla (`ServicePage`, `ServiceIllustration`, `services.{es,en}.ts`), `Services`, `ProductBento`, `CategoryNav`, `CategorySection`, `Faq`/`FaqList` y su JSON-LD, `AVAILABILITY` (plazas, trimestre, tiempo de respuesta), los pasos Mensaje → Diagnóstico → Propuesta, la geo-meta de Valencia y el JSON-LD `ProfessionalService`/`Service`/`FAQPage`.

---

## 4. Plan de ejecución

Cada iteración se cierra con `npm run check` y `npm run build` sin errores, revisión visual en 375px y 1440px en los dos idiomas, y la validación de Noel antes de pasar a la siguiente.

- [x] **I1 · CLAUDE.md.** Reescribir este documento con el nuevo objetivo, posicionamiento, estructura y plan.
- [x] **I2 · Invertir los idiomas y redirigir.** `defaultLocale: 'en'`, español en `/es/`, `config.ts` (`DEFAULT_LANG`, `getLang`, `localizePath`), mover las páginas, `x-default`→en, quitar la geo-meta y añadir los `redirects` de la sección 0.
- [x] **I3 · Eliminar la capa de servicios y el código muerto.** Lo de la sección 3.4, más `TVModal`, `ContactButton`, `CyberRainTransition`, los SVG sin usar, `@astrojs/react` y React. En `ProfileService`, `AVAILABILITY` se sustituye por `CONTACT` y `OPEN_TO`. `SeoService` pasa a `WebSite` + `ProfilePage`/`Person`. Encoger `LEGACY_FILES`.
- [x] **I4 · Content Collection de proyectos.** `content.config.ts` (`projects` + `sites`) y `ProjectService` sobre `getCollection`.
- [x] **I5 · Caso de estudio y `/work/`.** Plantillas `CaseStudy` y `WorkIndex`, rutas en los dos idiomas y JSON-LD `CreativeWork` + `BreadcrumbList`.
- [x] **I6 · Hero + Selected work + Websites.** Nuevo `Hero`, `Work` y `ProjectCard` con portada y enlace, y la sección `Websites` con `SiteCard`.
- [x] **I7 · Skills.** Nuevo organismo con el stack agrupado.
- [x] **I8 · About + Contact + Navbar + Footer.** Incluye el email protegido contra spam (sección 3.2).
- [x] **I9 · Copy, privacidad y metadatos.** Revisión final de `en.ts`/`es.ts`, `privacy` en los dos idiomas (sin cookies ni analítica, fecha fija), `llms.txt`, el filtro del sitemap, las imágenes OG (`npm run brand`) y el README.
- [ ] **Contenido.** A medida que Noel aporte cada proyecto (reto, solución, rol, stack, resultados, capturas, enlaces), se crea su `.md` en los dos idiomas como borrador y se marca en la tabla de la sección 2.2.

### Backlog (después del lanzamiento)
- Blog técnico (`/notes`) con artículos sobre DDD, migraciones de legado, GCP e IA aplicada.
- Recomendaciones de LinkedIn como testimonios.
