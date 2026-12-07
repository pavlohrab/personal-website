# Consistency round implementation plan

> For agentic workers: executed inline (superpowers:executing-plans). Steps use checkbox syntax.

**Goal:** Make the same kind of object look the same on every page, and close the UX gaps found by the 2026-12-07 critique (design review + detector).

**Architecture:** CSS and markup edits in existing Astro pages and components. No new dependencies. Each task adds assertions to `scripts/check-redesign.mjs` first (RED), then fixes (GREEN).

**Spec:** the critique report of 2026-12-07 (in chat), DESIGN.md, PRODUCT.md.

## Global constraints
- Two inks only (blue, orange) on paper; Atkinson Hyperlegible; ruler and graph paper stay.
- Copy in Pavlo's plain voice: no em-dashes, American spelling. His wording wins; fix only outright errors.
- His request stands: his name and the year are the most important things in a reference.
- Do not delete content he wrote. Legacy routes get redirects, not deletion of content files.
- Test: `npm run build && npm run check` (all assertions pass).

## Review focus
- Phone width (390px): footer gutter, CV jump control, Talks dates.
- Dark theme: tool screenshots, tint marker.
- Deep links `/tools/#<id>` from the CV keep working.
- Old URLs `/projects/bgcviz/` etc. still land somewhere useful.
- Search index must not surface redirect stubs.

### Task 1: One page header
Files: `src/pages/{tools,beyond,contact,cv,projects}.astro`.
- [ ] Check: built `/tools/ /beyond/ /contact/ /cv/ /projects/` contain `class="page-header` and `page-title`, and none contains `stack gap-20`.
- [ ] Remove the `stack gap-*` scaffolds; convert `/projects/` `.head/.sub` to `.page-header/.page-title/.page-subtitle`.

### Task 2: Legacy routes
Files: `src/pages/projects/{software,featured,archive}/index.astro` (delete), `src/pages/projects/[slug].astro`, `astro.config.mjs`.
- [ ] Check: `/projects/bgcviz/`, `/projects/rrnadif/`, `/projects/software/` built HTML is a redirect to `/tools/...`; `/projects/featured/` and `/projects/archive/` redirect to `/projects/`.
- [ ] Stop generating software-category project pages; add `redirects` in astro config.

### Task 3: Tools as a ruled list
Files: `src/pages/tools.astro`.
- [ ] Check: `/tools/` has no `project-card`, no `class="tag"`, has a year column like Publications, and every tool keeps its `id`.
- [ ] Rows: year column | title, description, stack, "Built for" link, inline text links. Screenshots small and two-ink treated (grayscale + multiply, screen in dark).

### Task 4: Dates and the author marker
Files: `src/pages/outreach.astro`, `src/pages/index.astro`, `src/pages/cv.astro`, `src/styles/global.css`.
- [ ] Check: one global author-marker rule; CV date ranges use an en dash; Talks date column does not wrap.
- [ ] Move the tinted marker to a global `.authors strong` rule and use `.authors` on Home, Publications, Talks.

### Task 5: Links, footer, 404
Files: `src/pages/publications.astro`, `src/components/Footer.astro`, `src/pages/cv.astro`, `src/pages/404.astro`.
- [ ] Check: footer uses the wrap gutter; footer socials keep the sweep; 404 links to search sections.
- [ ] Publication titles get a quiet underline at rest; "Available immediately." in ink; footer width matches `.wrapper`.

### Task 6: CV mobile jump control
- [ ] Check: no `▼`, no `--accent-regular`/`--gray-999`/`--radius-tag` in the CV page.
- [ ] Outline button with the Icon chevron, like the Talks filter.

### Task 7: Spacing and tokens on Beyond and Contact
- [ ] Check: no `--gray-` token use in `beyond.astro`/`contact.astro` built CSS; last section has bottom space before the footer.

### Task 8: Copy and semantics
- [ ] Check: no em-dash in built project/tool copy; Talks has an h2 before event h3s; `text-wrap: pretty` on subtitles and descriptions.
- [ ] Fix em-dashes, typos ("Lauched", "pesonal", "hackaton"), "Ph.D." to "PhD".

## Left to Pavlo (not in this plan)
Beyond in the nav; orphaned Trips/Thoughts pages; news post layout; panel letters on /projects/; heading case; italic taxa in titles; Talks length on phone.
