---
title: Line segment detection
summary: Combining local edge scoring with global graph-based grouping.
order: 4
year: 2026
---

This is my master’s research project. It detects line segments in images by clustering local line candidates, which turns the grouping into a clique partition problem.

<!--
## Why

TODO: what prompted this project, in a few honest sentences.
-->

<!--
## The problem

TODO: what is hard about it, and what existing approaches miss.
-->

## Approach

I compared two heuristic solvers, a greedy one and Kernighan–Lin, with an exact branch-and-cut solver (Gurobi), run on the ZIH HPC cluster. The code is in Python and MATLAB.

<!-- TODO: how the local line candidates are scored and how the graph is built. -->

<!--
## What was difficult

TODO: the engineering challenges worth writing down.
-->

## Results

On held-out Wireframe images, using the evaluation protocol from a 2024 TPAMI review, it reached an F1 of 0.43. The best of four untuned OpenCV baselines reached 0.27.
