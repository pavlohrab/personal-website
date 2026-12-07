# Microbiome repositioning Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Present Pavlo as a microbiome scientist who builds tools, and bring the site and airpcr.bio up to date.

**Architecture:** Content edits in the existing Astro collections. Two schema enums gain a value
(`projects.category: 'side'`, `outreach.type: 'writing'`); the Projects and Outreach pages render them.

**Tech Stack:** Astro 5 content collections, Markdown.

**Spec:** `docs/superpowers/specs/2026-12-07-microbiome-repositioning-design.md`

## Global Constraints
- All prose in the plain voice (`writing-voice` skill): no em-dashes, no triads, no "not X but Y", no colon reveals, American spelling, no interpretive tail after a number, reuse Pavlo's CV/cover-letter wording.
- No StartHub, no Biocodex proposal, no links to private repos.
- AirPCR role: "Co-founder and CTO".
- "Test" for content work = `npm run build` succeeds (schema validation fails the build) plus a grep of `dist/` for the new strings.

## Review Focus
- Em-dashes left in touched copy: grep each touched file for `—` and remove in touched lines.
- Dedenne must appear on /projects/ but not on the homepage.
- Side-project cards must not appear on /projects/featured/ or the homepage.
- Outreach type `writing` needs a label and a color class, or it renders as raw text.
- airpcr.bio roadmap layout must not break on mobile with extra links under the photos.

---

### Task 1: Homepage and CV page positioning
**Files:** Modify `src/pages/index.astro` (Hero tagline, lede, "What I do" cards), `src/pages/cv.astro` (meta description, Profile, availability, PhD entry, Education PhD entry), `src/pages/projects.astro` (description), `public/pavlo-hrab-cv.pdf` (copy of `~/Downloads/Pavlo Hrab CV web-2.pdf`).
- [ ] Tagline and lede exactly as in the spec "Decided" section.
- [ ] Cards, in order: Marine microbiomes, Natural products & genome mining, Cultivation, Tools & pipelines.
- [ ] CV Profile from CV web-2 summary; "Available immediately."; add PhD education entry "Defended 12 Nov 2026".
- [ ] `npm run build`; expect success; `grep -l "Microbiome scientist" dist/index.html`.
- [ ] Commit.

### Task 2: Projects (statuses, Dedenne, side projects)
**Files:** Modify `src/content.config.ts` (category enum + `'side'`), `src/pages/projects.astro` (all research + "Side projects" section), project Markdown for acido / bacteria_cultivation / marine-acido-host; Create `src/content/projects/dedenne.md`, `airpcr.md`, `vuurtoren.md`.
- [ ] Acido: status complete, meta "2023 - 2026", paper link first, body Status updated.
- [ ] Geodia, host adaptation: meta "2022 - 2025" / "2024 - 2025", status "Publication in preparation".
- [ ] Dedenne: research, featured false, ongoing, link dedenne.bioinformatics.nl, credits DEDENNE method.
- [ ] AirPCR, Vuurtoren: category side, links per spec.
- [ ] Build; grep `dist/projects/index.html` for Dedenne, AirPCR, Vuurtoren; grep `dist/index.html` has none of them.
- [ ] Commit.

### Task 3: News, publication, outreach
**Files:** Create `src/content/news/2026-phd-defense.md`, `src/content/news/2026-acido-paper.md`, `src/content/publications/2026-hrab-acidobacteriota.md`, `src/content/outreach/2026-microbiologist-air-fryer-1.md`, `-2.md`, `public/assets/news/phd-defense.jpg`; Modify `src/content.config.ts` (outreach type + `'writing'`), `src/pages/outreach.astro` (label "Science Writing", color class).
- [ ] Build; grep dist for the new titles.
- [ ] Commit.

### Task 4: airpcr.bio article links
**Files:** Modify `~/WORK/airpcr-web/src/sections/Roadmap.astro`: optional `links` on a step, rendered as small links after the photos on step 1.
- [ ] Build airpcr-web; grep dist for both article URLs.
- [ ] Commit in that repo.
