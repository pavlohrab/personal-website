# Two-ink redesign of pavlohrab.com

## Intent
The site is being repositioned for microbiome jobs (see `2026-12-07-microbiome-repositioning-design.md`,
already merged on branch `microbiome-repositioning`). The current look (cream ground, Fira Code
headings, gray accents, animated phylogram canvas) reads generic and does not show how the research
was built. Pavlo chose a new visual world through Impeccable's decision rounds: the site printed in
two spot inks, deep blue and orange, on light graph paper, with a drawn two-ink scheme for every
project. Approved mocks: `.impeccable/mocks/riso-home.html` and `.impeccable/mocks/riso-project.html`
(open with `#dark` for the dark theme). The direction contract lives in
`.impeccable/surfaces/src-pages-index-astro.md`. Product truth is in `PRODUCT.md`.

## Goals
- Every page uses the new world: tokens, type, nav, footer, dividers, buttons, links, focus, selection.
- Homepage rebuilt to match `riso-home.html`: overprinted name, round natural-color portrait with offset
  orange plate and blue ring, Research row of three schemes with panel letters and figure legends,
  Tools and Side projects, Publications as numbered references, News rows, colophon footer.
- Project detail pages rebuilt to match `riso-project.html`: title, summary, status, link buttons, scheme
  as Figure 1 with legend, prose column.
- Two-ink SVG schemes drawn for: Geodia cultivation, Acidobacteriota, host adaptation, DEDENNE-DB,
  AirPCR, Vuurtoren. Pavlo checks each for scientific accuracy before merge.
- Light and dark themes, both from the mocks. Dark uses `screen` blending where light uses `multiply`.
- Atkinson Hyperlegible self-hosted (regular, bold, italic, bold italic).

## Non-goals
- No content or copy changes beyond what the new layout needs. Copy rules from the repositioning spec
  still hold (plain voice, no em-dashes in new copy).
- No change to the search (Pagefind + Ask Worker) behavior; only its styling.
- No new pages, no CMS, no new dependencies beyond the font files.

## Anti-goals
- Template creep: equal icon cards, kicker labels above headings, gradient text, hard offset shadows.
- Busy screens: grid and grain stay faint; the photo stays natural color, not duotone (Pavlo rejected
  the duotone and the halftone portraits).
- Schemes that claim results the papers do not show. Schemes are diagrams of method, labeled plainly.

## Constraints
- Astro 5 static site, GitHub Pages, deploy on push to `master`. Content collections unchanged in shape,
  except an optional `scheme` field on projects.
- Existing theme mechanism: `ThemeToggle.astro` sets `.theme-dark` on `<html>` and stores the choice in
  `localStorage`. Keep it; the dark tokens hang off `.theme-dark`.
- Accessibility: WCAG AA contrast in both themes, visible focus, `prefers-reduced-motion` respected.
- Pagefind indexes `dist/`; nothing in the redesign may hide content from it.

## Approaches
1. **Root token swap, then hand-rebuild the key surfaces (chosen).** Replace the palette, type and
   spacing tokens in `global.css`, map the legacy `--gray-*` and `--accent-*` names onto the new palette
   so every page converts at once, then rebuild homepage, project cards, project pages, nav and footer
   by hand. Cost: some legacy names live on as aliases until a later cleanup.
2. Page-by-page restyle. Old and new looks would coexist until the last page; rejected.
3. New component library and full rewrite of every page. Most control, roughly three times the work,
   and no visible gain on pages whose structure already works; rejected.

## Decided
- Palette (light): paper `#f1f1ec`, paper-2 `#e8e8e1`, blue `#1f4fa3`, orange `#f06a2c`, ink `#1d2a35`,
  mute `#56616b`, rule `#cfd0c6`. Dark: paper `#12171f`, paper-2 `#1a212b`, blue `#6f9df2`,
  orange `#ff7b3f`, ink `#e7e6df`, mute `#a2acb6`, rule `#2c3541`.
- Ground: 40px and 8px graph grid in blue at 5.5% and 2.8% (7% and 3.5% dark), fine grain, registration
  marks in the four viewport corners. Section dividers are a blue ruler with 40px and 8px ticks.
- Type: Atkinson Hyperlegible everywhere; name at `clamp(4.5rem, 11vw, 9.4rem)`, section headings 44px,
  body 18px/1.6. Monospace only for code and repository names.
- Portrait: `~/Downloads/2025-12-17 Portraits Microbiology 40.jpg`, cropped to a circle in natural color.
- Status marks: filled blue dot = published, open circle = publication in preparation, orange dot =
  ongoing.
- The canvas backgrounds (`src/components/backgrounds/*`, `Background.astro`) are removed.
- Nav (Pavlo's choice): the name on the left links home; links Research (`/projects/`), Tools,
  Publications, Talks (`/outreach/`), News, Beyond, Contact; then a search icon button that opens the
  existing SearchPalette (Ctrl/Cmd+K keeps working), the theme toggle, and a filled CV button linking
  to `/cv/`. The mobile menu carries the same set.

## Calls made by Claude (check these)
- Schemes are Astro components in `src/components/schemes/`, chosen per project by a new optional
  `scheme` frontmatter field, so a project without one still renders.
- The colophon line in the footer ("Printed on screen in two inks, blue and orange. Set in Atkinson
  Hyperlegible.") ships, since it was in the approved mock.
- Tools, Publications, Talks, CV, News, Beyond, Contact and 404 keep their structure and get the new
  tokens plus spot fixes found in a screenshot pass; they are not redesigned.

- Status marks map from the existing four statuses, no schema change: `complete` and `released` =
  filled blue dot, `preparation` = open circle, `ongoing` = orange dot. The label text comes from `meta`
  or the status label as today.
- `/projects/` is rebuilt (Research and Side projects, cards with scheme thumbnails, the same card as the
  homepage Research row). The `featured/`, `software/`, `archive/` sub-indexes and
  `projects/masters-thesis.astro` are re-tokened only. Projects without a `scheme` use the new detail
  layout without Figure 1.
- One branch. Nothing is merged until Pavlo has approved all six schemes; a scheme he holds back is
  removed from its project's frontmatter, which falls back to no Figure 1.
- The build ends the Impeccable way: detector run, fresh finish review against the direction contract,
  `DESIGN.md` written by the documenter, and the portrait's origin recorded as provenance.

## Left to the builder
- Exact SVG geometry of the six schemes, within the mock's grammar.
- How the legacy token aliases are named and documented.
