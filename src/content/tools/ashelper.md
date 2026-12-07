---
title: "ashelper"
description: "Makes it easier to visualize antiSMASH and BiG-SCAPE output in iTOL. Used in my <i class='taxon'>Acidobacteriota</i> work."
role: author
stack: ["Python", "antiSMASH", "BiG-SCAPE", "iTOL"]
signals: ["tests", "packaged", "released"]
links:
  - label: "GitHub"
    href: "https://github.com/pavlohrab/ashelper"
project: acido_biosynhtetic_potential
year: "2026"
order: 1
tags: ["method:BGC mining", "method:visualization", "data:genomes"]
---

Mapping biosynthetic gene clusters onto a tree is a common step in genome mining, and it is usually done by hand. `ashelper` takes an antiSMASH output directory, a BiG-SCAPE output directory and a Newick tree, and writes the iTOL dataset files that show BGC classes, counts and family membership on the tree.

It installs with `pip install .` and has a command line entry point, tests and a tagged release.
