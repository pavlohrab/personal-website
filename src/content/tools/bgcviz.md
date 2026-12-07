---
title: "BGCViz"
description: "Compares the BGC predictions of six tools, antiSMASH among them, and shows on a circular genome plot where they agree and where only one tool found a cluster."
role: author
stack: ["R", "Shiny", "BioCircos", "antiSMASH"]
signals: ["tests", "packaged", "docs", "released", "live demo"]
image: "/tools/bgcviz.png"
imageAlt: "BGCViz circular genome plot showing overlapping BGC predictions from multiple tools"
links:
  - label: "GitHub"
    href: "https://github.com/ostash-group/BGCViz"
  - label: "Live app"
    href: "https://ostash-group.shinyapps.io/BGCViz"
year: "2020"
order: 3
featured: true
tags: ["method:BGC mining", "method:visualization", "data:genomes"]
---

BGCViz compares BGC annotations from antiSMASH, PRISM, SEMPI, DeepBGC, RRE-Finder and ARTS by their genome coordinates and draws them on an interactive BioCircos plot. Regions found by several tools and regions found by only one tool are both visible.

It is an R package and also runs as a hosted Shiny app, so no installation is needed.
