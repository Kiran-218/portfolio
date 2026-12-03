---
title: Multimodal propaganda detection on Telegram — WARSHARE
summary: MSc dissertation carried out within WARSHARE, a five-year UKRI-funded University of Edinburgh project on digital participation in war. I built a pipeline testing whether image–caption mismatch can signal propaganda across ~100 Russian-language Telegram channels — M-CLIP mismatch scoring, perceptual hashing for image reuse, and channel-level behavioural clustering.
tags: [M-CLIP, Perceptual hashing, HDBSCAN, Python]
category: Research · WARSHARE
featured: true
order: 1
related:
  label: About WARSHARE
  url: https://warshare.ed.ac.uk/
---
## The project

[WARSHARE](https://warshare.ed.ac.uk/) is a five-year, UKRI-funded research
project at the University of Edinburgh, led by Prof. Andrew Hoskins, studying
how digital participation changes the way wars are fought, experienced and
remembered. One of its case studies is Telegram during the Russian war against
Ukraine.

My MSc dissertation was carried out within WARSHARE, supervised by
Prof. Andrew Hoskins and Dr Devanjan Bhattacharya, and focuses on the
computational side of that Telegram work.

## The question

Propaganda on Telegram is multimodal — images and captions travel together.
I asked whether **image–caption mismatch** is a viable proxy for propaganda in
Russian-language Telegram war media, working across roughly 100 channels.
Mismatch is treated throughout as a proxy under investigation, not as
propaganda itself.

## Approach

- **A gold-standard annotated dataset** of ~400 posts, labelled with a
  four-category protocol (frontline reporting, aid/support mobilisation,
  propaganda, plus rejection categories), with inter-annotator agreement
  measured on a second-annotator test set — using a Streamlit annotation app
  I built for the task.
- **Multimodal mismatch scoring** with M-CLIP, measuring how well each image
  and its caption agree.
- **Image-reuse detection** via perceptual hashing, to find the same images
  recirculating across channels.
- **Channel-level behavioural analysis** — HDBSCAN/UMAP clustering,
  Mann-Whitney U tests and Spearman correlation to compare posting behaviour
  across channel types.

## Finding

Image–caption mismatch turned out **not** to be a reliable post-level signal
of propaganda in this corpus. War propaganda here works through emotionally
coherent framing rather than through contradiction between image and text. That sets a boundary on mismatch-based methods,
which work well for out-of-context news misinformation but don't transfer
directly to wartime propaganda.
