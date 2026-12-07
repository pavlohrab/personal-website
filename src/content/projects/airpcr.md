---
title: "AirPCR"
status: ongoing
meta: "Co-founder and CTO · 2026 - Present"
description: "A side project in which we explored running PCR in a kitchen air fryer. It led to two popular science articles, and we are now writing a paper."
tags: ["Hardware", "PCR", "Simulation"]
links:
  - label: "airpcr.bio"
    href: "https://airpcr.bio"
featured: false
category: side
order: 1
scheme: airpcr
legend: "Hot air cycles the tubes through the three PCR temperatures."
---

AirPCR is a side project I run with Barış Erhan Özdinç, a PhD candidate in microbiology at Wageningen University & Research. I came up with the idea of running PCR in a kitchen air fryer. Our first prototype was an air fryer controlled through Home Assistant, and it amplified the expected 357 bp DNA fragment.

<figure class="panels free">
<div class="panel wide"><span class="pl">a</span><img src="/images/airpcr/setup.webp" alt="The first prototype: a smart air fryer, a thermometer probe at tube height and Home Assistant on a laptop" loading="lazy" /></div>
<div class="panel"><span class="pl">b</span><img src="/images/airpcr/tubes.webp" alt="PCR tubes on a foil rack over the air fryer" loading="lazy" /></div>
<div class="panel"><span class="pl">c</span><img src="/images/airpcr/cycles.webp" alt="Temperature cycles in Home Assistant" loading="lazy" /></div>
<figcaption><b>Figure 2.</b> (a) The first prototype. Home Assistant sends the set temperature to the air fryer over Wi-Fi, and a thermometer probe at tube height sends the measured temperature back. (b) PCR tubes on a foil rack over the air fryer. (c) The temperature cycles in Home Assistant.</figcaption>
</figure>

We then designed a dedicated machine in a physics model. It runs 16 tubes on hot air, and its parts cost about $250. At AirPCR I lead the simulation, the open-source software and the AI integration. More on [airpcr.bio](https://airpcr.bio).

## Writing

We wrote about the first steps in *The Microbiologist*:

- [A journey to run a polymerase chain reaction in the kitchen](https://www.the-microbiologist.com/features/a-journey-to-run-a-polymerase-chain-reaction-in-the-kitchen/7580.article) (March 2026)
- [Measuring and controlling an air fryer's internal temperature for polymerase chain reaction](https://www.the-microbiologist.com/measuring-and-controlling-an-air-fryers-internal-temperature-for-polymerase-chain-reaction/9030.article) (June 2026)
