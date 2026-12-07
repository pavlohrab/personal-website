# Two-ink redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Move pavlohrab.com from the cream/phylogram look to the approved two-ink world (blue and orange on graph paper) in light and dark, with drawn schemes for six projects.

**Architecture:** Swap the design tokens at the root (`src/styles/global.css`) and alias the legacy names so every page converts at once; then hand-rebuild nav, footer, homepage, project cards, `/projects/` and project detail pages to match the mocks. Schemes are Astro SVG components picked by an optional `scheme` frontmatter field.

**Tech Stack:** Astro 5, plain CSS, Pagefind, Impeccable CLI (`/home/pavlo/.claude/skills/impeccable/scripts/impeccable`).

**Spec:** `docs/superpowers/specs/2026-12-07-two-ink-redesign-design.md` (read it first; mocks in `.impeccable/mocks/riso-home.html`, `riso-project.html` and `riso-elements.html` (every other element), design direction in `DESIGN.md`, direction contract in `.impeccable/surfaces/src-pages-index-astro.md`).

## Global Constraints
- Palette, grid, type sizes and status-mark mapping exactly as in the spec's "Decided" section.
- Light theme blends with `multiply`, dark (`.theme-dark` on `<html>`) with `screen`, via `--blend`.
- Atkinson Hyperlegible self-hosted from `public/fonts/`; no Google Fonts request in `dist/`.
- WCAG AA contrast in both themes; visible focus; `prefers-reduced-motion` respected.
- New copy in Pavlo's plain voice (`writing-voice` skill): no em-dashes, no triads, no kicker labels.
- No new npm dependencies. Do not push or merge; Pavlo deploys.
- Work on branch `two-ink-redesign` off `microbiome-repositioning`.

## Review Focus
- Dark theme on every page, not only the homepage: legacy aliases must resolve to readable dark values.
- SearchPalette and the Ask mode must still open (button and Ctrl/Cmd+K) and be readable in both themes.
- Mobile nav at 390px: all links, search, theme and CV reachable.
- Projects without `scheme` (BGCViz, rRNADif, theses) render the new detail layout without an empty figure.
- Pagefind still indexes every page after the canvas and layout changes.

Each of these has an assertion in `scripts/check-redesign.mjs` or a named capture in Task 7.

---

### Task 1: Foundation (tokens, font, ground, checker)
**Files:** Create `scripts/check-redesign.mjs`, `public/fonts/atkinson-*.woff2`, `src/styles/fonts.css`. Modify `src/styles/global.css`, `src/components/MainHead.astro`, `src/layouts/BaseLayout.astro`, `src/site.config.ts`, `package.json` (add `"check": "node scripts/check-redesign.mjs"`). Delete `src/components/Background.astro`, `src/components/backgrounds/`.
**Produces:** CSS custom properties `--paper --paper-2 --blue --orange --ink --mute --rule --blend --grid-1 --grid-2 --on-blue`; utility classes `.ruler` (tick divider), `.reg` (registration marks, rendered once in BaseLayout); legacy `--gray-*`, `--accent-*`, `--font-body`, `--font-brand` aliased to the new values.
- [ ] Write `scripts/check-redesign.mjs`: reads `dist/`, exits 1 with a message per failed assertion. Assertions now: no `fonts.googleapis.com` in any HTML; `dist/fonts/atkinson-regular.woff2` exists; no `<canvas` in `dist/index.html`; `global.css` output contains `--blue:#1f4fa3` and a `.theme-dark` block with `--blue:#6f9df2`; `dist/pagefind/` exists.
- [ ] `npm run build && npm run check` → FAIL (fonts, canvas, tokens).
- [ ] Fetch the font: `impeccable font-fetch "Atkinson Hyperlegible"` into `public/fonts/`; write `fonts.css` with four `@font-face` rules, `font-display: swap`.
- [ ] Replace tokens in `global.css`; add ground (grid + grain from the mock), `::selection`, focus ring, scrollbar colors, `.ruler`, `.reg`; alias legacy names; `.theme-dark` overrides from the spec.
- [ ] Remove the Google Fonts links from `MainHead.astro`, the `<Background />` from `BaseLayout.astro`, the `BACKGROUND` export and its consumers.
- [ ] `npm run build && npm run check` → PASS. Commit "Two-ink foundation: tokens, self-hosted font, ground".

### Task 2: Nav, footer, theme toggle
**Files:** Modify `src/components/Nav.astro`, `src/components/Footer.astro`, `src/components/ThemeToggle.astro`, `src/components/SearchPalette.astro` (trigger styling only).
**Consumes:** Task 1 tokens. **Produces:** nav per the spec (name home link; Research, Tools, Publications, Talks, News, Beyond, Contact; search icon button with `data-search-open`; ThemeToggle; `.btn.fill` CV link to `/cv/`); footer with ruler, copyright, colophon, social links.
- [ ] Add assertions: `dist/index.html` nav has links to `/projects/ /tools/ /publications/ /outreach/ /news/ /beyond/ /contact/ /cv/` and an element with `data-search-open`; footer contains "Set in Atkinson Hyperlegible".
- [ ] Build + check → FAIL. Implement. Build + check → PASS.
- [ ] Capture `/` at 1440 and 390 in both themes with `impeccable shot`; mobile menu open state included. Commit.

### Task 3: Status mark, project card, schemes
**Files:** Modify `src/content.config.ts` (projects: `scheme: z.enum(['geodia','acido','host','dedenne','airpcr','vuurtoren']).optional()`), `src/components/cards/ProjectCard.astro`; Create `src/components/StatusMark.astro` (`status`, `label`), `src/components/schemes/{Geodia,Acido,Host,Dedenne,Airpcr,Vuurtoren}.astro`, `src/components/schemes/index.ts` (`schemes: Record<SchemeId, AstroComponent>`). Add `scheme:` to the six project Markdown files.
**Produces:** `<ProjectCard ... scheme? letter? legend?>` renders scheme, panel letter, title, legend, StatusMark; each scheme takes `letter?: string` and `size: 'card' | 'figure'`, uses `fill="var(--blue)"`/`var(--orange)` with `mix-blend-mode: var(--blend)`, has `role="img"` and an `aria-label` describing the method.
- [ ] Assertions: each of the six project pages contains `role="img"` inside `figure`; `/projects/bgcviz/` contains no `<figure`.
- [ ] Build + check → FAIL. Draw the six schemes, starting from the mock's three; AirPCR shows air loop and tubes, Vuurtoren a lighthouse and a flashcard, DEDENNE an NRPS/PKS enzyme with an unannotated gap scanned against Pfam. Build + check → PASS. Commit.

### Task 4: Homepage
**Files:** Modify `src/pages/index.astro` (and delete unused `Hero.astro` if nothing else imports it); Create `public/portrait.webp` (natural-color circle crop of `~/Downloads/2025-12-17 Portraits Microbiology 40.jpg`, 1200px, as in `.impeccable/mocks/portrait-circle.webp`).
**Consumes:** Task 3 `ProjectCard`, `StatusMark`, schemes.
- [ ] Assertions: `dist/index.html` has an `h1` containing "Pavlo" and "Hrab"; exactly three `Fig. 1a.`/`1b.`/`1c.` legends; `portrait.webp` referenced; sections Tools, Side projects, Publications, News present.
- [ ] Build + check → FAIL. Rebuild the page to match `riso-home.html` (featured research from the collection, tools from the `tools` collection, side projects from `category: side`, featured publications, latest three news). Build + check → PASS.
- [ ] `impeccable first-viewport http://localhost:4321/ --thesis .hero --action ".hero .btn.fill" --capture .impeccable/review` passes in both themes. Commit.

### Task 5: Projects index and project detail
**Files:** Modify `src/pages/projects.astro`, `src/pages/projects/[slug].astro`; re-token `src/pages/projects/{featured,software,archive}/index.astro`, `src/pages/projects/masters-thesis.astro`.
- [ ] Assertions: `/projects/` has sections "Research" and "Side projects" with cards carrying schemes; `/projects/acido_biosynhtetic_potential/` has `Figure 1.` legend, a "Read the paper" link to the DOI, and the prose sections.
- [ ] Build + check → FAIL. Implement per `riso-project.html`; the Figure 1 legend comes from a new optional `figureLegend` frontmatter string. Build + check → PASS. Commit.

### Task 6: Remaining pages (match `riso-elements.html`)
Concrete targets, each from the elements sheet and DESIGN.md "Components":
- `tools.astro`: tool cards (blue frame, screenshot with blue rule, title, one line, tags as blue outline labels).
- `outreach.astro` (Talks): vertical ruler timeline with nodes, big blue year with orange disc, a short tick from node to date; type badges in two inks (invited solid blue, conference blue outline, poster solid orange, workshop orange outline, course dashed blue, hackathon dashed orange, writing dotted blue, volunteering and PhD trip dotted orange); filter dropdown restyled.
- `cv.astro`: timeline on Work Experience, Education and Teaching (filled node for the current entry), organisation in blue, "Related" links; TOC sidebar in blue.
- `publications.astro`: numbered references, orange numbers, title as link.
- `news.astro` and `news/[slug].astro`: date rows; post title in page-title style, images as figures with "Figure." captions, quotes in an orange frame.
- `SearchPalette.astro`: blue frame, Search/Ask tabs, results with section and summary, keyboard hints.
- `404.astro`: "404" with the orange disc overprint and one button home.
- `contact.astro`, `beyond.astro`, `beyond/**`: re-token, frames and buttons per DESIGN.md.

**Files:** spot fixes in `src/pages/{tools,publications,outreach,cv,news,beyond,contact,404}.astro`, `src/pages/news/[slug].astro`, `src/pages/beyond/**`, `src/styles/components.css`.
- [ ] Capture every page at 1440 and 390 in both themes into `.impeccable/review/pages/`. List what breaks (contrast, stray gray accents, old card shells, Fira Code remnants).
- [ ] Add a check assertion per fixed defect class (for example: no `Fira Code` in built CSS; outreach badges meet 4.5:1 against their text color, computed in the checker). Build + check → FAIL, fix, PASS. Commit.

### Task 7: Scheme review and finish
- [ ] Send Pavlo the six schemes (one page, both themes) for scientific accuracy; apply his corrections. A scheme he holds back loses its `scheme:` field.
- [ ] `impeccable detect --json --changed`; fix mechanical findings.
- [ ] Spawn `impeccable-finish-reviewer` with the request, direction contract, `.impeccable/review/*.png`, the mocks as critique reference, craft-floor path, and "code-led, no image generation". Act on its disposition (one fix round).
- [ ] Spawn `impeccable-documenter` to write `DESIGN.md` and `.impeccable/design.json`; record the portrait origin with `impeccable embed-prompt --scan public`.
- [ ] Final `npm run build && npm run check` → PASS. Commit. Hand the branch to Pavlo; he merges and pushes.
