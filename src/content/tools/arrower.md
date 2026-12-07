---
title: "Arrower"
description: "Part of my <i class='taxon'>Acidobacteriota</i> work, used to draw arrow diagrams of gene clusters. I ported the abandoned Python 2 script to Python 3, gave it a proper command line and added arrow coloring by category."
role: contributor
stack: ["Python 3", "Biopython", "SVG"]
signals: []
links:
  - label: "GitHub"
    href: "https://github.com/pavlohrab/Arrower"
  - label: "My commits"
    href: "https://github.com/pavlohrab/Arrower/commits?author=pavlohrab"
year: "2026"
order: 9
tags: ["method:BGC mining", "method:visualization", "data:genomes"]
---

Arrower draws a biosynthetic gene cluster from a GenBank file as an SVG arrow diagram. The original script had not been updated since 2016 and still ran on Python 2.

I ported it to Python 3 and replaced the hand-written flag parsing with an `argparse` command line, which can also write straight to a file. I added coloring of arrows by category, such as Pfam domain or gene class, from an annotation file, with the legend drawn automatically. Single genes can also be given their own color. Without an annotation file the arrows stay grey. The repository now has documentation and a `requirements.txt`.
