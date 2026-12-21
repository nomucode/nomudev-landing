# nomudev.com

Portfolio of Noel Muñoz — Full-stack Engineer · Cloud & Applied AI.

Built with Astro 5 (static output) and Tailwind CSS v4, with no client framework. English at `/`, Spanish at `/es/`. Deployed to GitHub Pages on every push to `master`.

```sh
npm install
npm run dev      # http://localhost:4321 (drafts visible)
npm run check    # design tokens + WCAG AA contrast
npm run build    # static build in ./dist (drafts hidden; SHOW_DRAFTS=1 to include them)
npm run preview
npm run brand    # regenerate Open Graph images and favicons
```

Content lives in `src/content/`: one Markdown file per case study and language in `projects/{en,es}/`, and the websites list in `sites.json`. UI copy lives in `src/i18n/`.

Project conventions, design system and roadmap live in [CLAUDE.md](CLAUDE.md).
