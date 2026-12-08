---
title: "Host adaptations of marine <i class='taxon'>Acidobacteriota</i>"
status: preparation
meta: "2024 - 2025"
description: "I compared 488 marine <i class='taxon'>Acidobacteriota</i> genomes from 16 families. Host association evolved several times, and each family got there with different genes. A small set of genes, for defense and repair, nitrogen and energy metabolism and sensing, is shared by host-associated genomes across families."
seoDescription: "I compared 488 marine Acidobacteriota genomes from 16 families. Host association evolved several times, each time with different genes."
focus: "marine <i class='taxon'>Acidobacteriota</i> · 488 genomes, 16 families"
source: "host-associated and free-living marine genomes"
stack: "pyhmmer · Pfam-A · phylogenomics · random forest"
output: "domain matrix, enrichment results, pfam_tools"
tags: ["method:machine learning", "method:phylogenomics", "method:comparative genomics", "organism:Acidobacteriota", "data:genomes"]
links:
  - label: "pfam_tools"
    href: "https://github.com/pavlohrab/pfam_tools"
featured: true
category: research
order: 2
scheme: host
legend: "We found that bacteria in sponges and corals carry genes that adapt them to the host."
---


Marine sponges and corals host many <i class='taxon'>Acidobacteriota</i>. We asked if life in a host leaves a common mark in their genomes, or if these bacteria simply inherited their genes from a shared ancestor. To tell the two apart, the comparison has to account for phylogeny.


I collected 488 marine <i class='taxon'>Acidobacteriota</i> genomes from 16 families, annotated them with Pfam and built a quality-filtered table of which domains each genome has. The code for this step is open source as [pfam_tools](https://github.com/pavlohrab/pfam_tools). It has a pyhmmer-based scanner, a matrix builder that resolves overlapping hits, and GO annotation.

I then tested which domains are enriched in host-associated lineages after accounting for phylogeny, and whether a random forest model can tell host-associated from free-living genomes by their domains alone.


Publication in preparation. The annotation tooling is released.
