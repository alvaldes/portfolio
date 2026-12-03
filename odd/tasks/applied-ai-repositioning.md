Objective: align `alvaldes.dev` and `github.com/alvaldes` with the "Applied AI Engineer" positioning already live on LinkedIn.
Branch: slice 1 `feat/applied-ai-repositioning` (copy, works), slice 2 `feat/applied-ai-repositioning-cv-seo` on top of it (CV, SEO, OG).
Source plan: `Mi plan/05b-portfolio.md`.
Delivery: local commits only; push, PR and GitHub-side mutations stay user-owned.

## Specs

- S1: `<title>` becomes `Angel L. Valdés · Applied AI Engineer` in both languages (today it is the bare name, `src/components/BaseHead.astro:102`).
- S2: `site.description` (en): "Applied AI Engineer in Mexico. I automate business processes with LLMs, agents and evals, on a full-stack base: Python/FastAPI, TypeScript, Angular/React." (es): "Applied AI Engineer en México. Automatizo procesos de negocio con LLMs, agentes y evals, sobre una base full-stack: Python/FastAPI, TypeScript, Angular/React."
- S3: `site.jobTitle` becomes `Applied AI Engineer` in both languages, matching LinkedIn (feeds JSON-LD, the OG alt and the OG card role).
- S4: Hero banner (en) "Hello, I'm an Applied AI Engineer based in Mexico!" (es) "¡Hola, soy Applied AI Engineer y vivo en México!"; hero description (en) "Applied AI Engineer · LLMs, Agents & Evals" (es) "Applied AI Engineer · LLMs, agentes y evals".
- S5: Biography rewritten from the LinkedIn "Acerca de", in the order problem → what I build → GENTALIA → Storico, keeping the existing contract where `home.resume` ends with "…on " and `Home.astro` appends the localized `storico` link plus a period. It reads as prose the author would write: plain declaratives of varied length, no em dashes, no staged run-ups, no sales vocabulary. Footer CTA: (en) "Looking for an AI engineer? Let's talk 🧑‍💻" (es) "¿Buscas un AI engineer? Escríbeme 🧑‍💻".
- S6: Works gains an `ai` category rendered first: Storico → LocalLLM-DataForge → launch-skills, then macOS (JUMP, Netty) and terminal (velo, csv2trello). csv2trello is a terminal product that moves CSV into Trello boards, not an LLM product, so it stays out of the AI section. Label (en) "AI Products" (es) "Productos de IA"; the `terminal` label loses the now-misplaced AI wording.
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
- S24: The home section that carries the biography paragraph is titled "About" (es "Sobre mí"). It opens with a problem statement rather than a life story, it ends in a link to the Works page, and the chronology already lives in the timeline below, so "Biografía" promised a genre the section does not deliver.

## Tasks

- T1 S1-S5, S8 inline — i18n copy, timeline, footer CTA. commit: 1f3a6e5
- T2 S6-S7, S18 (schema), S21 inline — AI category, project order, csv2trello copy, removals. commit: 9ab0884
- T3 S9-S11 writer — CV page, PDFs, buttons. commit: f6bfa93
- T4 S12-S19, S22 writer — sitemap, robots, JSON-LD, icons, llms.txt. commit: f220d4d
- T5 S20 inline — OG card regeneration. commit: e7910f5
- T6 S23 inline — GitHub profile README, `alvaldes/alvaldes` branch `feat/applied-ai-positioning`. commit: 18dbae7
- T7 review follow-ups inline — hero badge removal (2eea17f) and the three real advisories: llms.txt derived from the collections, the apple-touch-icon shape guard, the wider retired-reference sweep (1e7c78a).
- T8 follow-ups inline — csv2trello back to terminal, biography humanized, README of the profile aligned.
- T9 S24 inline — the home section heading becomes "About" / "Sobre mí" and its key moves from `home.bio` to `home.about`, which nothing else read.

## Slices

Review slices of about 400 authored lines; the branch was split at the boundary
reported by the slice counter (715 authored lines across both).

- Slice 1, `feat/applied-ai-repositioning`, 306 authored lines, closes the copy and
  the Works restructure: 1f3a6e5, 9ab0884.
- Slice 2, `feat/applied-ai-repositioning-cv-seo`, based on slice 1: f6bfa93, f220d4d,
  e7910f5, 50e149e, 42942ca, plus T7 (2eea17f, 1e7c78a) and the document updates.
  Slice 2 is the larger of the two; if the reviewer wants the ~400-line ceiling
  honoured, T7 splits cleanly into its own third slice.

Delivery shape when publishing (user-owned): two chained PRs, slice 2 based on
slice 1, or one PR if the reviewer prefers to read it whole.

## Log

- L1 (2026-12-03): "Hay modificaciones y mejoras que hacer en el portfolio y en github.com/alvaldes dado a los acontecimientos de los cambios en linkedin. todo esta en /Users/alvaldes/Developer/local/Bootcamp con @noma2digitales/Mi plan/05b-portfolio.md"
- L2 (2026-12-03) decisions taken with the user: Works gets a new `ai` category shown first; the OG "Since 2016" badge is removed rather than replaced; optional items `llms.txt` and `apple-touch-icon` are both in scope; scope ends at local commits — no push, no remote mutation.
- L3 (2026-12-03): base branch `main` at 0890862 (merge `feat/velo-launch-post`); only untracked file is `biome.json`. LinkedIn source copy in `Mi plan/05-linkedin.md` sections "1. Titular", "2. Acerca de", "3. Experiencia", "4. Aptitudes".
- L4 (2026-12-03): verified against the production build (34 sitemap URLs, 2 JSON-LD blocks on work pages and posts, 1 elsewhere, JPEG `og:image` per work). Work-page `og:image` was first emitted as WebP; corrected to JPEG through `getImage`, the same rule `src/lib/rss.ts` already states for feeds, because the networks this change targets do not accept WebP previews.
- L5 (2026-12-03): the hero still shows the "Since 2016" badge (`home.experience`). Only the OG card was in scope for that decision, so the hero badge was left untouched and is reported as an open question.
- L6 (2026-12-03): native review `review-679bb80cddfe3e6f` closed approved (authority burned, lenses risk/readability/reliability, 3 reviewer runs). Eight advisory findings, none blocking. R2-001/R3-001 (the CV embed title always announced the last button) was a real defect and is fixed in 42942ca. Left open on purpose: `llms.txt` is hand-written and can drift from `projects.json` (R2-004) - it should be generated from the collection; the retired-reference test only walks `src` and `public` (R3-004).
- L7 (2026-12-03): not done, user-owned: push of both repositories, the GitHub profile bio (`gh api users/alvaldes` still reads "Software Engineer"), the repo descriptions/topics, Search Console verification and the LinkedIn Post Inspector refresh.
- L8 (2026-12-03): the four advisories left open were triaged after the user asked for them to be closed. Fixed: R2-004 (`llms.txt` is now generated from the collections by `src/lib/llms.ts` and served by `src/pages/llms.txt.ts`; `public/llms.txt` deleted so it cannot shadow the route), R3-003 (`scripts/apple-touch-icon.mjs` fails on any non-`<path>` shape), R3-004 (the retired-project sweep now covers `src`, `public`, `scripts`, `tests` and the root config files), R2-002 (the impossible `?? "en"` default is gone). R3-002 was not a defect: `EN`/`ES` are language codes and read the same in both locales. The hero badge was removed and `home.experience` deleted from both locales, since nothing else read it.
- L9 (2026-12-03) corrections from the author: "csv2trello no es un producto de IA es un producto de la terminal eso hay que corregirlo" - it moves back to terminal, and the AI section keeps Storico, LocalLLM-DataForge and launch-skills; "en la bibliografia se usa '—' que es commun en textos escritos con IA usa la skill humanizer para hacer el texto mas humano y que se vea escrito por mi" - the biography is rewritten with `prose-humanizer` and the same voice goes to the profile README; the LinkedIn "Acerca de" still carries the em dashes and is pending. Open question raised by the author: whether "Biografía"/"Biography" is still the right heading for a section that now opens with a problem statement rather than a life story.
- L10 (2026-12-03) decision: the heading is renamed to "About" / "Sobre mí" (S24). The paragraph opens with a problem statement, ends in a link to the Works page, and the chronology already sits in the timeline, so "Biografía" promised a genre the section does not deliver. The locale key moves from `home.bio` to `home.about`, and the section anchor from `#bio` to `#about`; nothing linked either.
- L11 (2026-12-03) LinkedIn, done with `ego-browser`: both "Acerca de" blocks were rewritten in the same voice as the site and saved. English (`/in/alvaldes/edit/forms/summary/new`, 1,211 characters) and the Spanish secondary profile (`?language=es&country=ES`, 1,303 characters), verified in both profile views after saving. The pairs of em dashes, the "tres cosas" staging and "base full-stack sólida" are gone; the facts, the bullet structure and the contact block stay. The About editor (`div[aria-label="About"][contenteditable="true"]`) lost every line break under `fill()`, so the text was typed block by block: Enter for a paragraph, Shift+Enter for a soft break between bullets.

## Slice 3 — CV page redesign (S25-S31)

Source: the Claude artifact "CV page redesign · /cv/" (handoff written for the
implementing agent). Branch `feat/cv-page-redesign`.

- S25: `/cv` and `/es/cv` keep the site navbar and footer and become a focused download page: a "CURRICULUM VITAE" eyebrow, a heading naming the role and the stack, and meta chips for pages/format/size, the update date and the two languages.
- S26: two columns on `lg` (actions card about 340px on the left, paper preview on the right); one column below `lg`, in the order the mobile artboard shows: heading, meta, version, preview, at-a-glance, next steps, and a bottom action bar.
- S27: exactly the two actions of the selected language are visible (Download PDF, Open in a new tab) plus a Copy link control. The other language's pair must not render visibly. This is the real bug the audit found: `inline-flex` beat `hidden` in Tailwind v4, so four actions showed.
- S28: the preview is the first page rendered as an image at build time, linked to the PDF, in a white sheet capped at 760px. There is no embedded viewer at any width: the browser plugin drew its own toolbar and a dark letterbox inside the sheet and no CSS reaches it. The image keeps its real width and height so nothing jumps, and it is lazy.
- S29: an "At a glance" card (role, location, experience, focus) and two next steps ("Hiring? Let's talk", "See the projects behind this CV"), with every claim taken from the CV itself.
- S30: the file size is read from the PDF, not written in copy. The page count and the update date are i18n keys the author bumps when the PDFs are replaced, and the component says so.
- S31: nothing that already worked regresses: no framework island, the language toggle stays real buttons with `aria-pressed`, both PDFs stay reachable with JavaScript off, and the embed title follows the selected CV.
- L12 (2026-12-03): the independent verifier found one real defect in the redesign, and it was mine to catch: the size chip was bound to the page language instead of the selected version, so on `/cv` switching to Español kept saying 81 KB next to actions pointing at the 80 KB file. The chip now renders once per CV language with `data-cv-lang`, so the same toggle that swaps the actions swaps it. Two smaller findings went in with it: the page-1 images declared `height=1211` for a 1210px file, and the desktop iframe had no `loading="lazy"`, so a hidden frame still pulled the PDF on mobile. `tests/cv-page-built.test.mjs` now reads the emitted HTML and fails if the chip loses its `data-cv-lang`, if both language pairs become visible, or if the paper frame disappears. Verified live: the chip goes 81 KB to 80 KB with the switch.
- L13 (2026-12-03) author feedback: "no se ve como el disenno, sobre todo la parte del preview y el btn de ver los proyectos porque se corta y se divide en 2 lineas". Two real defects. (1) The preview cut the CV in half: `#view=FitH` fits the width, so a letter page overflowed the frame. It is `#view=Fit&zoom=page-fit` now, and the whole page rides in the sheet. The sheet still runs past the fold on a short screen, exactly as the design artboard does, because a legible letter page taller than the fold cannot also fit above it. (2) The next-step links wrapped to two lines and clipped: they carry `whitespace-nowrap`, `text-sm`, `px-4` and a `shrink-0` arrow, so "See the projects behind this CV" measures 216px inside a 292px button. A viewport-capped sheet was tried and reverted: it shrank the paper to 446px, further from the design than the fold does.
- L14 (2026-12-03) author decision: "si con eso no funciona mejor en vez de poner el pdf poner una imagen o algo asi y eso se logra el objetivo". S28 is revised: the preview is the page-1 image at every width, linked to the PDF, and the iframe plus the `previewFallback`/`tapOpen` keys are gone. The browser's PDF viewer drew its own toolbar and a dark letterbox inside the sheet and no CSS reaches it, so the only way to get the sheet the design shows is to render the page ourselves. The image stays `loading="lazy"` and keeps its real `width`/`height` so the layout does not jump.
- L15 (2026-12-03) decision: the navbar gains a `CV` link (S32), between Blog and Contact me. "CV" reads the same in both languages and matches the hero and footer button, so it needs no translation; it sits last among the pages because it is a document rather than a section, and immediately before the contact action, which is the step the CV page itself ends on. `LinkItem` localizes it to `/es/cv/` and hides it on its own page, like every other section.
- S32: the navbar lists `CV` between Blog and Contact me, localized through `LinkItem` and hidden on its own page like every other section.

## Delivery (2026-12-03)

- `portfolio`: the three slices were linear, so `main` fast-forwarded from `0890862` to `ff3dfb7` (21 commits) with no merge commit, and the three work branches were deleted. `assess` over the committed range returned medium with `reviewDue: false`, so RDD did not gate the push.
- `alvaldes/alvaldes`: `main` fast-forwarded, then the push was rejected because the daily `readme-feeds` action had already committed twice on the remote. The two local commits were rebased onto `a791d19`. That rebase exposed a defect of mine: the rewrite had dropped the opening paragraph, so the profile started at "I came to it from full-stack work" with nothing for "it" to point at. Restored in `c072ef0` before publishing.
- Verified live on `https://www.alvaldes.dev` 10s after the push: `/cv/` 200 with the new title, zero `data-cv-embed`, the page-1 image and the `CV` nav link marked `aria-current="page"`; `/es/cv/` 200 in Spanish; `/works/` in the order AI Products, macOS Apps, Terminal; `sitemap-index.xml`, `robots.txt` and `llms.txt` all serving; home title, hero and the `About` heading as specified; no `drive.google` link left anywhere.
