---
title: "bigscape-pfam-explorer"
description: "Takes a BiG-SCAPE database and a Pfam domain, and shows which other domains occur with it across BGC families."
role: author
stack: ["R", "Shiny", "SQLite", "BiG-SCAPE"]
signals: []
links:
  - label: "GitHub"
    href: "https://github.com/pavlohrab/bigscape_pfam_explorer"
project: acido_biosynhtetic_potential
year: "2026"
order: 5
tags: ["method:BGC mining", "method:comparative genomics", "data:genomes"]
---

This app joins the region, GenBank, connected-component, family and domain-hit tables. For a target Pfam domain it tries to answer which other domains co-occur with it, how often, and how this pattern is distributed across BiG-SCAPE families and connected components.
