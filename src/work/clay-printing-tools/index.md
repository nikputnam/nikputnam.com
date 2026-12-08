---
title: "Software utils for 3D printing"
order: 60
year: 2026
categories: [software]
cover: cover.jpg
coverAlt: "A clay vessel being 3D printed: a wavy-textured cylinder with six flared, petal-like branches rising from its rim, and the printer nozzle laying clay on one of them."
images:
  - src: cover.jpg
    alt: "A clay vessel being 3D printed on a plaster slab: a cylinder built from fine wavy coils, with six flared, petal-like branches rising from its rim. The printer's white nozzle is laying clay on one of the branches."
---

Small utilities written to solve specific problems that come up when 3D printing in clay.

### lutum-rewind

Rescues a print after the clay feed runs dry. When that happens the printer keeps moving but nothing comes out, and a layer or two is lost. The tool restarts the print from the point where the clay actually stopped, for LUTUM printers and others running the same control firmware. [Source code](https://github.com/nikputnam/lutum-rewind)

### travel_slicer_web

A browser tool that reworks the printing instructions produced by PrusaSlicer so that a form with several branches is printed as continuous spirals, one branch at a time. [Source code](https://github.com/nikputnam/travel_slicer_web)
