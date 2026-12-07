---
title: "efi-reheader"
description: "Gives the sequences in a protein FASTA short UniProt-style IDs for EFI-EST and writes a table to map them back."
role: author
stack: ["Python", "Biopython", "EFI-EST"]
signals: []
links:
  - label: "GitHub"
    href: "https://github.com/pavlohrab/efi-reheader"
year: "2026"
order: 10
---

EFI-EST expects short, clean sequence identifiers. efi-reheader replaces every header with a compact UniProt-style ID and writes a TSV that maps the IDs back to the original headers. Non-standard residues are replaced by X and reported, never deleted.
