---
title: MoLF decoding
summary: Studying expert specialization in a model that predicts gene expression from H&E slides.
order: 2
year: 2026
links:
  - { label: Source, href: "https://github.com/rzadevv/MoLFDecoding" }
  - { label: Report, href: "https://github.com/rzadevv/MoLFDecoding/blob/main/paper/report.pdf" }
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

I evaluated expert–concept associations across 23 held-out slides. The associations were weakly consistent from slide to slide, and routing differed strongly between the Visium and Xenium datasets: Expert 2 takes 0.38 of the route weight on Xenium slides but 0.02 on Visium.

<figure>
  <img src="/media/molf-routing.webp" width="1600" height="988" loading="lazy" alt="Bar chart of the mean route weight of experts 0 to 5 on Visium (16 slides) and Xenium (7 slides). Expert 2 carries about 0.38 on Xenium and 0.02 on Visium, while experts 4 and 5 carry more on Visium.">
  <figcaption>Mean route weight per expert on the 23 held-out slides. Platform is confounded with tissue, study and specimen in this dataset, so this is a descriptive observation, not a causal one.</figcaption>
</figure>
