---
title: "DEDENNE-DB: domains hidden in NRPS/PKS enzymes"
status: ongoing
meta: "2026 - Present"
description: "A database of the Pfam domains found in the unannotated parts of NRPS and PKS enzymes across antiSMASH-DB, with a web application to explore it."
tags: ["Genome mining", "NRPS/PKS", "Web app"]
links:
  - label: "DEDENNE-DB"
    href: "https://dedenne.bioinformatics.nl"
featured: false
category: research
order: 4
scheme: dedenne
legend: "Pfam domains found in the unannotated gaps of NRPS and PKS enzymes, searched across antiSMASH-DB."
---

antiSMASH annotates the assembly-line domains of NRPS and PKS enzymes and leaves the rest of the sequence unannotated. Those stretches can still hold known protein domains.

We took every unannotated stretch of at least 100 amino acids in antiSMASH-DB and scanned it against the Pfam database, using the DEDENNE method. To ease data exploration, I built a web application, [DEDENNE-DB](https://dedenne.bioinformatics.nl), where every panel acts as a filter on the whole dataset.

In progress. The database can be browsed at [dedenne.bioinformatics.nl](https://dedenne.bioinformatics.nl).

![DEDENNE-DB, with the Pfam domains found in the gaps grouped by category](/images/projects/dedenne-db.webp)
