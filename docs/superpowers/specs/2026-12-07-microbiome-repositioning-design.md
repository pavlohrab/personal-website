# Repositioning the site as a microbiome scientist

## Intent
Pavlo defended his PhD on 12 Nov 2026 and is applying for microbiome jobs, such as the
Microbiome Bioinformatician post in WUR Food & Health. The site should say "microbiome
scientist who also builds tools", with marine microbiomes and natural products as the
specialization. It should also be brought up to date: the defense, the published
Acidobacteriota paper, and the new CV (`~/Downloads/Pavlo Hrab CV web-2.pdf`).

## Goals
- Homepage hero, tagline and "What I do" cards lead with microbiome work. Tools come last.
- Project statuses are current. Geodia cultivation and host adaptation: publication in preparation.
  Acidobacteriota: complete, linking the paper and its tools.
- New research project: Dedenne (ongoing, links dedenne.bioinformatics.nl, credits the DEDENNE method).
- New "Side projects" group: AirPCR (Co-founder and CTO, airpcr.bio, both The Microbiologist
  articles) and Vuurtoren (vuurtoren.app, GitHub).
- The Microbiologist articles also on Outreach, as science writing.
- News posts for the defense (with one photo) and the paper, written from the LinkedIn posts.
- Acidobacteriota paper in Publications. CV web-2 replaces `public/pavlo-hrab-cv.pdf`.
  The HTML CV page is brought in line with CV web-2.
- airpcr.bio (`~/WORK/airpcr-web`): two small article links under the first roadmap step.

## Non-goals
- The Biocodex bacterial vaginosis proposal is left out.
- StartHub is not mentioned anywhere.
- No layout redesign. Vuurtoren and AirPCR stay off the homepage.

## Anti-goals
- Copy that sounds AI-written. All prose is in the plain voice of the `writing-voice` skill,
  reusing Pavlo's own CV and cover-letter wording where it exists.
- Links to private repos (`hrab_global_acidobacteriota_paper`, `DEDENNE-DB` are private).

## Approaches
1. **Content edits in the existing collections (picked).** Add a `side` project category and a
   `writing` outreach type, then edit Markdown and the two pages that render them. Smallest change,
   and it keeps one source per fact.
2. A separate "Side projects" page. More navigation for two cards; rejected.
3. Putting AirPCR and Vuurtoren on the Tools page. Tools are research software; it would mix
   audiences; rejected.

## Decided
- Hero tagline: "Microbiome scientist, PhD | Marine microbiomes and natural products".
- Hero lede (approved draft, Pavlo may still reword): "Microbiome scientist with a PhD in
  bioinformatics and microbiology from Wageningen University & Research. In my PhD I studied
  bacteria living in marine sponges, mostly Acidobacteriota, and the natural products they could
  make. I build pipelines and open-source tools in Nextflow, Python and R, and connect what the
  data predict to experiments at the bench."
- Featured order: Geodia cultivation, host adaptation, Acidobacteriota.
- AirPCR title "Co-founder and CTO", matching airpcr.bio.

## Calls made by Claude (check these)
- The Projects page lists all research projects, not only featured ones, so Dedenne shows there
  without appearing on the homepage.
- HTML CV availability line becomes "Available immediately", as in the application CV and cover letter.
- The defense post uses `2026-11-12 Defence Pavlov 272.jpg`, resized for the web.
