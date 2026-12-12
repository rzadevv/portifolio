---
title: Schem2net
summary: Recovering electrical netlists from vector schematic PDFs.
order: 1
year: 2026
links:
  - { label: Source, href: "https://github.com/rzadevv/schem2net" }
---

Schem2net is an open-source tool that recovers electrical netlists from schematics stored as vector PDFs. It works on PDFs exported from five EDA tools (KiCad, Altium, Eagle, EasyEDA and OrCAD), reports a confidence score for each net, and comes with automated tests and CI.

<figure>
  <video data-loop controls muted loop playsinline preload="metadata" poster="/media/schem2net-report.jpg" width="1080" height="726" aria-label="Screen recording of the schem2net HTML report: a net is selected from the list and highlighted on the schematic.">
    <source src="/media/schem2net-report.mp4" type="video/mp4">
  </video>
  <figcaption>The HTML report on the nsumo controller by <a href="https://github.com/artfulbytes/nsumo_hardware">Artful Bytes</a> (MIT licence): 77 components, 57 nets and 13 issues to review. Selecting a net highlights it on the drawing.</figcaption>
</figure>

<!--
## Why

TODO: what prompted this project, in a few honest sentences.
-->

<!--
## The problem

TODO: what is hard about it, and what existing approaches miss.
-->

<!--
## Approach

TODO: the technical approach. Diagrams, equations and code blocks go here.
-->

<!--
## What was difficult

TODO: the engineering challenges worth writing down.
-->

## Results

I evaluated it on 63 new, mostly KiCad designs with 16,341 connected pins. It reached 91.0% drawing-only pin accuracy, with 1.1% silent errors.

<!-- TODO: say in one sentence what counts as a silent error. -->
