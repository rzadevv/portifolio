---
title: Schem2net
summary: Recovering electrical netlists from vector schematic PDFs.
order: 1
year: 2026
links:
  - { label: Source, href: "https://github.com/rzadevv/schem2net" }
---

Hardware is often documented only as a PDF. Schem2net reads the lines and text in a schematic PDF and rebuilds the circuit: which parts are on the sheet, and which of their pins are wired together. The result can be searched, compared with a board or opened in KiCad.

It is open source and reads vector PDFs exported from KiCad, Altium, Eagle, EasyEDA and OrCAD. It runs locally, as a command line tool, a Python library or a desktop app.

<figure>
  <video data-loop controls muted loop playsinline preload="metadata" poster="/media/schem2net-report.jpg" width="1080" height="726" aria-label="Screen recording of the schem2net HTML report: a net is selected from the list and highlighted on the schematic.">
    <source src="/media/schem2net-report.mp4" type="video/mp4">
  </video>
  <figcaption>The HTML report on the nsumo controller by <a href="https://github.com/artfulbytes/nsumo_hardware">Artful Bytes</a> (MIT licence): 77 components, 57 nets and 13 issues to review. Selecting a net highlights it on the drawing.</figcaption>
</figure>

## Approach

Each editor has its own colours, drawing order and label rules, so the first step is to work out which one made the file. Schem2net then separates wires from symbols, finds the parts and their pins, and follows each net through junctions, labels, buses and sheets. Small trained classifiers decide where rules cannot, such as on sheets printed in black. Guesses and contradictions are listed as issues to review.

In the desktop app you can follow a net across the sheet, step through the issues and correct names, pins and connections before exporting.

<figure>
  <img src="/media/schem2net-app.webp" width="1400" height="860" loading="lazy" alt="The desktop app with the net SDA selected: its eight pins are marked on the schematic and listed beside it.">
  <figcaption>The desktop app on the same schematic, with the net SDA selected.</figcaption>
</figure>

## Results

The latest test used 93 schematics the tool had not been developed on, read once with the code frozen. A pin counts as right only when its part, number and net are all right.

| Drawn with | Schematics | Pins right | Nets exactly right |
|---|--:|--:|--:|
| KiCad | 35 | 88.7% | 84.7% |
| EasyEDA | 30 | 85.5% | 70.7% |
| Altium | 19 | 80.8% | 54.3% |
| Eagle | 9 | 67.7% | 49.5% |
| **All** | **93** | **85.7%** | **74.0%** |

About 1 pin in 150 is wrong with no warning, so the output still needs checking against the drawing. The test set also held nine PDFs that turned out to be board drawings; counting those as failures, the total is 83.4%. It had no OrCAD schematics. The [full report](https://github.com/rzadevv/schem2net/blob/main/docs/independent-evaluation-2026-12-27.md) has the details.
