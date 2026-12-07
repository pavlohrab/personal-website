---
title: "hrmR"
description: "A Shiny app for high resolution melting analysis from raw RFU data, used in my lab for qPCR experiments."
role: author
stack: ["R", "Shiny", "MBmca", "mclust"]
signals: ["DOI", "released", "live demo"]
links:
  - label: "GitHub"
    href: "https://github.com/pavlohrab/hrmR"
  - label: "Live app"
    href: "https://pavloh.shinyapps.io/hrmR/"
  - label: "Zenodo"
    href: "https://doi.org/10.5281/zenodo.4491296"
year: "2021"
order: 7
tags: ["method:statistics", "data:qPCR"]
---

hrmR takes RFU melting data exported from a Bio-Rad CFX machine (tested on the CFX96) and draws melting and derivative curves. Genotypes can be clustered with k-means, model-based clustering (mclust) or DBSCAN.

I wrote it because I needed it at the bench. It runs in the browser with no installation, or locally from the same source.
