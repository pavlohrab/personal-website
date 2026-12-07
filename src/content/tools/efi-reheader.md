---
title: "efi-reheader"
description: "Reheaders a protein FASTA into EFI-EST-style UniProt-like IDs, with a reversible mapping, and validates the sequences without deleting residues."
role: author
stack: ["Python", "Biopython", "EFI-EST"]
signals: []
links:
  - label: "GitHub"
    href: "https://github.com/pavlohrab/efi-reheader"
year: "2026"
order: 10
---

EFI-EST expects short, clean sequence identifiers. efi-reheader swaps every header for a compact UniProt-style ID and writes a mapping TSV, so results can be traced back to the original headers. Non-standard residues are replaced by X and reported, never deleted.
