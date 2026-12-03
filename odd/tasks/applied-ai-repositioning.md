Objective: align `alvaldes.dev` and `github.com/alvaldes` with the "Applied AI Engineer" positioning already live on LinkedIn.
Branch: `feat/applied-ai-repositioning` (portfolio). Source plan: `Mi plan/05b-portfolio.md`.
Delivery: local commits only; push, PR and GitHub-side mutations stay user-owned.

## Specs

- S1: `<title>` becomes `Angel L. Valdés · Applied AI Engineer` in both languages (today it is the bare name, `src/components/BaseHead.astro:102`).
- S2: `site.description` (en): "Applied AI Engineer in Mexico. I automate business processes with LLMs, agents and evals, on a full-stack base: Python/FastAPI, TypeScript, Angular/React." (es): "Applied AI Engineer en México. Automatizo procesos de negocio con LLMs, agentes y evals, sobre una base full-stack: Python/FastAPI, TypeScript, Angular/React."
- S3: `site.jobTitle` becomes `Applied AI Engineer` in both languages, matching LinkedIn (feeds JSON-LD, the OG alt and the OG card role).
- S4: Hero banner (en) "Hello, I'm an Applied AI Engineer based in Mexico!" (es) "¡Hola, soy Applied AI Engineer y vivo en México!"; hero description (en) "Applied AI Engineer · LLMs, Agents & Evals" (es) "Applied AI Engineer · LLMs, agentes y evals".
- S5: Biography rewritten from the LinkedIn "Acerca de", in the order problem → what I build → GENTALIA → Storico, keeping the existing contract where `home.resume` ends with "…on " and `Home.astro` appends the localized `storico` link plus a period. Footer CTA: (en) "Looking for an AI engineer? Let's talk 🧑‍💻" (es) "¿Buscás un AI engineer? Escribime 🧑‍💻".
- S6: Works gains an `ai` category rendered first: Storico → LocalLLM-DataForge → launch-skills → csv2trello, then macOS (JUMP, Netty) and terminal (velo). Label (en) "AI Products" (es) "Productos de IA"; the `terminal` label loses the now-misplaced AI wording.
- S7: csv2trello copy states "55 tests" and "12,334+ real tasks" in both languages.
- S8: Timeline CUJAE becomes "Jan-2022 to Sep-2024" (es "Ene-2022 a Sep-2024") with the role marked as an internship, part-time (es "Pasantía, medio tiempo"), matching the CV and LinkedIn; GENTALIA gains "Madrid · remote from Havana" (es "Madrid · remoto desde La Habana") and keeps the ticket-office system (LurTicket).
- S9: `/cv` and `/es/cv` render with the site navbar and footer.
- S10: The CV page has its own EN/ES selector (defaulting to the site language), an embedded PDF preview with a fallback link, and a download button named `Angel-Valdes-CV-EN.pdf` / `Angel-Valdes-CV-ES.pdf` served from `public/cv/`.
- S11: The hero and footer CV buttons link to the CV page, not to Google Drive; `home.cv_url` no longer points at Drive.
- S12: `@astrojs/sitemap` is integrated so the build emits a sitemap listing `/` and `/es/` as alternates.
- S13: `public/robots.txt` allows everything and points at `https://www.alvaldes.dev/sitemap-index.xml`.
- S14: The `Person` JSON-LD gains `knowsAbout` (LLMs, RAG, AI agents, LLM evaluation, Python, FastAPI, TypeScript, Angular, React), `alumniOf` (Universidad Tecnológica de la Mixteca, Universidad de las Ciencias Informáticas) and `image`.
- S15: Blog posts emit `BlogPosting` JSON-LD (headline, datePublished, dateModified, author, image) plus `article:published_time`.
- S16: Work pages emit `CreativeWork`/`SoftwareApplication` JSON-LD and use the project thumbnail as `og:image` instead of the default card.
- S17: The works index has its own description: (en) "LLM tools, evals and developer tools by Angel L. Valdés" (es) "Herramientas LLM, evals y herramientas de desarrollo de Angel L. Valdés".
- S18: Work page titles carry the keyword: "Storico: LLM user stories to Kanban | Angel L. Valdés".
- S19: An `apple-touch-icon` (180×180 PNG) ships in `public/`.
- S20: The OG card is regenerated: role from `site.jobTitle`, stack line "LLMs · Agents · Evals", and the "Since 2016" badge removed.
- S21: Flowmodoro, Web Tools and aterm disappear from `projects.json` and `src/content/works/<id>/`, with no leftover links.
- S22: `public/llms.txt` summarises the site for AI search engines.
- S23: `alvaldes/alvaldes` README stops calling itself a full-stack/Angular frontend engineer and links the CV page instead of Google Drive; the GitHub profile bio change is prepared but not applied (remote).

## Tasks

- T1 S1-S5, S8 inline — i18n copy, timeline, OG badge. commit: 2e6d1c4
- T2 S6-S7, S21 inline — AI category, project order, csv2trello copy, removals. commit: 2e6d1c4
- T3 S9-S11 writer — CV page, PDFs, buttons. commit: -
- T4 S12-S19, S22 writer — sitemap, robots, JSON-LD, icons, llms.txt. commit: -
- T5 S20 inline — OG card regeneration. commit: -
- T6 S23 inline — GitHub profile README. commit: -

## Log

- L1 (2026-12-03): "Hay modificaciones y mejoras que hacer en el portfolio y en github.com/alvaldes dado a los acontecimientos de los cambios en linkedin. todo esta en /Users/alvaldes/Developer/local/Bootcamp con @noma2digitales/Mi plan/05b-portfolio.md"
- L2 (2026-12-03) decisions taken with the user: Works gets a new `ai` category shown first; the OG "Since 2016" badge is removed rather than replaced; optional items `llms.txt` and `apple-touch-icon` are both in scope; scope ends at local commits — no push, no remote mutation.
- L3 (2026-12-03): base branch `main` at 0890862 (merge `feat/velo-launch-post`); only untracked file is `biome.json`. LinkedIn source copy in `Mi plan/05-linkedin.md` sections "1. Titular", "2. Acerca de", "3. Experiencia", "4. Aptitudes".
