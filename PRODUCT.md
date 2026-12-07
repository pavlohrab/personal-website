# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: hiring managers, PIs and team leads at microbiome groups in academia and industry
(for example WUR Food & Health), who open the site after reading Pavlo's CV or cover letter.
They want to check, in a few minutes, what he has done, how he thinks about a research
question, and whether the tools and papers are real. Secondary: collaborators and users of
his tools, who come for a specific repository, paper or talk.

## Product Purpose
The personal research website of Pavlo Hrab, PhD (Wageningen University & Research, defended
12 Nov 2026). It presents him as a microbiome scientist who also builds tools. His
specialization is marine host-associated microbiomes, mostly Acidobacteriota in sponges, and
their natural products. Success means a hiring manager leaves understanding his research,
his combination of computation and bench work, and how to contact him.

## Positioning
He connects what the data predict to experiments: metagenomic and metatranscriptomic
predictions used to design a year-long cultivation study, a released Nextflow pipeline used
on 19,720 genomes, and genome mining at the scale of a whole phylum. Few candidates show both
the computational and the wet-lab side with released tools behind them.

## Operating Context
Visitors arrive from a CV link, LinkedIn or GitHub, mostly on desktop, sometimes on a phone
between meetings. They skim the homepage, open one or two projects, and check publications or
the CV. The site has a Pagefind search with an "Ask" mode backed by a Cloudflare Worker.

## Capabilities and Constraints
- Astro static site, content collections in `src/content/` (projects, tools, publications,
  outreach, news, thoughts, adventures). GitHub Pages deploy on push to `master`.
- Light and dark themes. Canvas background variants set in `src/site.config.ts`.
- Project schemes are drawn for the site as SVG, in the site's own style, and checked by
  Pavlo for scientific accuracy.
- The HTML CV (`/cv/`) mirrors the PDF CV (`public/pavlo-hrab-cv.pdf`).

## Brand Commitments
- All copy in Pavlo's plain voice (`writing-voice` skill): no em-dashes, no triads, no "not X
  but Y", no slogans, American spelling, "I" on this personal site.
- Name: Pavlo Hrab. Domain pavlohrab.com. Photo `public/portrait.webp` (natural-color circle crop of the 2025 WUR portrait).

## Evidence on Hand
- Papers: Microbial Genomics 2026 (first author, Acidobacteriota), Microbial Genomics 2026
  (Inflatella), MIBiG 4.0 (NAR 2025), 3 Biotech 2021.
- Released tools on GitHub (MAG Cleaning Pipeline, BGCViz, ashelper, pfam_tools,
  bigscape-pfam-explorer, rRNADif). DEDENNE-DB live at dedenne.bioinformatics.nl.
- Talks and posters (Outreach collection), defense photos, workshop photos.
- Side projects: AirPCR (Co-founder and CTO, airpcr.bio, two articles in The Microbiologist),
  Vuurtoren (vuurtoren.app).
- No testimonials or endorsements exist; do not invent any. The Biocodex proposal and StartHub
  are not to appear.

## Product Principles
- Research first, tools second, side projects last.
- Show how the work was built: question, approach, result, with a scheme.
- Every claim is checkable: link the paper, the repo or the live tool.
- Plain and scientific. Nothing that reads like marketing.
