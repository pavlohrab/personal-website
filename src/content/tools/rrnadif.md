---
title: "rRNADif"
description: "Genomes usually have multiple copies of the 16S rRNA gene, and they can differ. This tool measures how much they differ, which is important for diversity estimates."
role: author
stack: ["Python", "R", "Bash", "Maximum likelihood phylogenetics"]
signals: ["DOI", "docs", "released"]
image: "/tools/rrnadif.png"
imageAlt: "rRNADif analysis pipeline diagram"
links:
  - label: "GitHub"
    href: "https://github.com/ostash-group/rRNADif"
  - label: "Documentation"
    href: "https://ostash-group.github.io/rRNADif/"
  - label: "Zenodo"
    href: "https://doi.org/10.5281/zenodo.4390532"
year: "2020"
order: 6
featured: true
tags: ["method:phylogenetics", "data:genomes", "data:16S rRNA"]
---

rRNADif extracts the 16S rRNA copies from a genome, builds a maximum likelihood tree from them and uses branch length statistics as a measure of variability. It compares the result with a precomputed reference database of more than 21,000 fully sequenced bacterial genomes. Custom reference databases can be built from any set of genomes.

I wrote it from scratch. It has a hosted documentation site and an archived Zenodo release.
