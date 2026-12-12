---
title: MoLF decoding
summary: Studying expert specialization in a model that predicts gene expression from H&E slides.
order: 2
year: 2026
links:
  - { label: Source, href: "https://github.com/rzadevv/MoLFDecoding" }
---

At NCT Dresden I retrained MoLF, a flow-matching mixture-of-experts model that predicts gene expression from H&E slides, using CONCH vision–language features. The question was what the individual experts specialize in.

<!--
## Why

TODO: what prompted this project, in a few honest sentences.
-->

<!--
## The problem

TODO: what is hard about it, and what existing approaches miss.
-->

## Approach

To relate experts to pathology concepts, I assembled and audited a vocabulary of 2,450 pathology concepts from ontologies, PubMed and curated sources.

<!-- TODO: how expert–concept associations are computed. -->

<!--
## What was difficult

TODO: the engineering challenges worth writing down.
-->

## Results

I evaluated expert–concept associations across 23 held-out slides. The associations were weakly consistent from slide to slide, and routing differed strongly between the Visium and Xenium datasets.

<!-- TODO: add figures if you can share them. -->
