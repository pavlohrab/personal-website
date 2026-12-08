---
title: "Global biosynthetic potential of <i class='taxon'>Acidobacteriota</i>"
status: complete
meta: "2023 - 2026"
description: "I collected 19,720 public <i class='taxon'>Acidobacteriota</i> genomes and looked for the genes that make natural products. Some families, such as <i class='taxon'>Acanthopleuribacteraceae</i>, are as rich in these genes as well-known producers. Soil <i class='taxon'>Acidobacteriota</i> carry the most clusters, and those living in sponges and corals carry more clusters for halogenated compounds."
seoDescription: "Genome mining of 19,720 Acidobacteriota genomes for natural product genes. Some families are as rich in biosynthetic gene clusters as well-known producers."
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
featured: false
category: archive
order: 0
scheme: acido
legend: "We collected public genomes of <i class='taxon'>Acidobacteriota</i> and looked for the genes that make natural products."
statusLabel: "Published in Microbial Genomics, 2026"
---


<i class='taxon'>Acidobacteriota</i> live in soil, sediments and marine sponges, but very few have been grown in the lab. Most of what we know about them comes from metagenome-assembled genomes (MAGs). Earlier studies pointed to a large biosynthetic potential, but each of them looked at one environment.


I collected 19,720 <i class='taxon'>Acidobacteriota</i> MAGs from public databases, together with their environmental metadata. To clean them I built a Nextflow pipeline that clusters strains with mash, filters on quality with CheckM2, removes chimeras with GUNC, dereplicates with dRep and classifies the genomes with GTDB-Tk. The pipeline is open source as [Mag_cleaning_pipeline](https://github.com/pavlohrab/Mag_cleaning_pipeline).

On the cleaned, species-level set I ran antiSMASH and BiG-SCAPE. BiG-SCAPE stores its results in a SQLite database that is hard to explore, so I wrote [bigscape-pfam-explorer](https://github.com/pavlohrab/bigscape_pfam_explorer) to see which Pfam domains occur together across BGC families.


Some lineages had a large biosynthetic potential. The families <i class='taxon'>Acanthopleuribacteraceae</i>, UBA5704 and UBA2199 stood out even next to known antibiotic producers. Across the phylum, the predicted biosynthetic potential was comparable to that of <i class='taxon'>Pseudomonadota</i>, although few <i class='taxon'>Acidobacteriota</i> have been grown in the lab. The environment mattered too. Soil <i class='taxon'>Acidobacteriota</i> carried more biosynthetic gene clusters on average, and those living with marine hosts had more clusters predicted to make halogenated compounds.


Published in *Microbial Genomics* in 2026: [Global biosynthetic potential of the phylum Acidobacteriota](https://doi.org/10.1099/mgen.0.001877). Both tools are released.
