---
title: "Global biosynthetic potential of <i class='taxon'>Acidobacteriota</i>"
status: complete
meta: "2023 - 2026"
description: "Built a Nextflow pipeline to clean and dereplicate 19,720 <i class='taxon'>Acidobacteriota</i> MAGs from public data, and mined the result for biosynthetic gene clusters across every biome the phylum occupies."
focus: "<i class='taxon'>Acidobacteriota</i> · 19,720 MAGs"
source: "public metagenomes, all biomes"
stack: "Nextflow · CheckM2 · GUNC · dRep · GTDB-Tk · antiSMASH · BiG-SCAPE"
output: "BGC catalogue, 2 released tools"
tags: ["method:BGC mining", "organism:Acidobacteriota", "data:metagenomes", "data:MAGs"]
links:
  - label: "Paper (Microbial Genomics)"
    href: "https://doi.org/10.1099/mgen.0.001877"
  - label: "MAG Cleaning Pipeline"
    href: "https://github.com/pavlohrab/Mag_cleaning_pipeline"
  - label: "bigscape-pfam-explorer"
    href: "https://github.com/pavlohrab/bigscape_pfam_explorer"
featured: true
category: research
order: 3
scheme: acido
legend: "Public genomes cleaned to species level, then mined for biosynthetic gene clusters (BGCs)."
statusLabel: "Published in Microbial Genomics, 2026"
---

## The problem

<i class='taxon'>Acidobacteriota</i> are everywhere (soil, sediment, marine sponges), but almost none have been isolated, so nearly everything we know about them comes from metagenome-assembled genomes. Individual studies had hinted at real biosynthetic potential, but nobody had looked across biomes at once, which is the comparison that tells you whether that potential is a soil story or a general one.

## What I did

I collected 19,720 <i class='taxon'>Acidobacteriota</i> MAGs from public databases together with their environmental metadata, then built a Nextflow pipeline to make them usable: mash-based strain clustering, CheckM2 quality filtering, GUNC chimerism removal, dRep dereplication and GTDB-Tk classification. That pipeline is open source as [Mag_cleaning_pipeline](https://github.com/pavlohrab/Mag_cleaning_pipeline).

On the cleaned, species-level set I run antiSMASH and BiG-SCAPE. BiG-SCAPE writes its results to a SQLite database that resists inspection, so I also wrote [bigscape-pfam-explorer](https://github.com/pavlohrab/bigscape_pfam_explorer) to interrogate Pfam domain co-occurrence across BGC families directly.

## What we found

A few lineages had remarkable biosynthetic potential. The families Acanthopleuribacteraceae, UBA5704 and UBA2199 stood out even when compared with known antibiotic producers. The phylum as a whole has a lot to offer, and its predicted biosynthetic potential was comparable to that of Pseudomonadota, even though relatively few Acidobacteriota have been grown in the lab. The environment matters too. Soil Acidobacteriota carried more biosynthetic gene clusters on average, while those living with marine hosts were especially rich in clusters predicted to make halogenated compounds.

## Status

Published in *Microbial Genomics* in 2026: [Global biosynthetic potential of the phylum Acidobacteriota](https://doi.org/10.1099/mgen.0.001877). Both tools are released.
