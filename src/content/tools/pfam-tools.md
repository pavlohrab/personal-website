---
title: "pfam_tools"
description: "A collection of scripts to scan proteomes against Pfam-A and build quality-filtered matrices, parallelized over many genomes or metagenomes."
role: author
stack: ["Python", "pyhmmer", "Pfam-A", "GO / GO-Slim"]
signals: []
links:
  - label: "GitHub"
    href: "https://github.com/pavlohrab/pfam_tools"
project: marine-acido-host
year: "2026"
order: 4
tags: ["method:functional annotation", "method:comparative genomics", "data:genomes"]
---

The repository has four scripts. `run_hmmscan.py` scans protein FASTA files against a pressed Pfam-A database with pyhmmer, in parallel over genomes. `pfam_scan.py` filters hits by e-value and coverage, resolves overlapping domain hits and writes a presence/absence matrix. `pfam_mapping.py` annotates Pfam IDs with GO and GO-Slim terms. `pfam_neighbourhood_extractor.py` extracts the genomic neighborhood around a domain of interest as GenBank and FASTA.

The feature matrix for the marine <i class='taxon'>Acidobacteriota</i> host-adaptation work was built with these scripts.
