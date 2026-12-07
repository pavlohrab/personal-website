---
title: "MAG Cleaning Pipeline"
description: "A Nextflow pipeline that turns a folder of metagenome-assembled genomes into a clean, dereplicated set with GTDB-Tk taxonomy."
role: author
stack: ["Nextflow", "CheckM2", "GUNC", "dRep"]
signals: []
links:
  - label: "GitHub"
    href: "https://github.com/pavlohrab/Mag_cleaning_pipeline"
project: acido_biosynhtetic_potential
year: "2026"
order: 2
featured: true
scheme: acido
tags: ["method:genome QC", "method:dereplication", "data:MAGs", "data:metagenomes"]
---

The steps are `seqkit` statistics, strain clustering by mash distance with the best genome per cluster chosen by N50, CheckM2 filtering on completeness and contamination, GUNC removal of chimeric genomes, optional rRNA and tRNA filtering with Barrnap and tRNAscan-SE, dRep dereplication by ANI, and GTDB-Tk classification.
