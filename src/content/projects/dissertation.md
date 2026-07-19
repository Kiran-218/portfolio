---
title: Multimodal propaganda detection in Telegram channels
summary: MSc dissertation building a pipeline to detect propagandistic content in ~100 Russian-language Telegram channels — M-CLIP mismatch scoring, perceptual hashing for image repurposing, and channel-level behavioural clustering.
tags: [M-CLIP, Perceptual hashing, HDBSCAN, Python]
category: Research
featured: true
order: 1
---
## The problem

Propaganda on Telegram is multimodal — the manipulation often lives in the
interaction between an image, the text embedded inside it, and the post around
it, not in any single channel. My MSc dissertation builds a pipeline for
detecting propagandistic content in Russian-language Telegram channels related
to the Ukraine conflict, working across roughly 100 channels.

## Approach

- **A gold-standard annotated dataset** built with a four-category annotation
  protocol (frontline reporting, aid/support mobilisation, propaganda, plus
  rejection categories), with inter-annotator agreement measured on a gold
  test set — including a custom Streamlit annotation app I built for the task.
- **Multimodal mismatch signals** using M-CLIP to score inconsistencies
  between text embedded within images and the surrounding visual content.
- **Image-repurposing detection** via perceptual hashing, to catch old images
  recirculated in new contexts.
- **Channel-level behavioural analysis** — HDBSCAN/UMAP clustering and
  Mann-Whitney U tests to compare posting behaviour across channel types.
- **LLM baselines** (Mistral 7B, LLaMA 3 8B zero-shot) for comparison.

## Status

In progress — submission August 2026. Results and the full write-up land here
after the dust settles.