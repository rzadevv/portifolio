---
title: Gomoku engine
summary: A residual CNN that predicts expert moves, built into a playable engine.
order: 5
year: 2025
links:
  - { label: Source, href: "https://github.com/rzadevv/GomokuSengine" }
---

My bachelor’s thesis. I trained a neural network to play Gomoku and built a playable engine around it, with a GUI.

<!--
## Why

TODO: what prompted this project, in a few honest sentences.
-->

<!--
## The problem

TODO: what is hard about it, and what existing approaches miss.
-->

## Approach

The network is a residual CNN with dilated convolutions, attention, and policy and value heads. I trained it on 5M positions from expert games. The engine combines the policy and value outputs. The code is in Python and PyTorch.

<!-- TODO: how the two outputs are combined at play time. -->

<!--
## What was difficult

TODO: the engineering challenges worth writing down.
-->

## Results

On unseen positions the network predicts the expert’s move 59% of the time. I also tested the engine in matches against MCTS and minimax engines.

<!-- TODO: add the match results if you have them. -->
