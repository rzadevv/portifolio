---
title: Schem2net
summary: Recovering electrical netlists from vector schematic PDFs.
order: 1
year: 2026
links:
  - { label: Source, href: "https://github.com/rzadevv/schem2net" }
---

Schem2net is an open-source tool that recovers electrical netlists from schematics stored as vector PDFs. It works on PDFs exported from five EDA tools (KiCad, Altium, Eagle, EasyEDA and OrCAD), reports a confidence score for each net, and comes with automated tests and CI.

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
