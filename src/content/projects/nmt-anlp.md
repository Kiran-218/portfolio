---
title: German–English neural machine translation
summary: Trained an encoder–decoder Transformer from scratch and benchmarked it against a pre-trained model — human error analysis with a custom annotation taxonomy, BLEU/ChrF evaluation, and attention-coverage diagnostics for under-translation on longer sequences.
tags: [Transformers, NLP, Evaluation]
category: Coursework
order: 4
---
## The problem

Neural machine translation coursework (Accelerated Natural Language
Processing): build German–English translation with Transformers and — the
part that actually matters — figure out *where and why* it fails.

## What I built

- Trained an encoder–decoder Transformer **from scratch** on a small dataset
  and benchmarked it against a pre-trained model.
- Conducted **human error analysis with a custom annotation taxonomy** —
  categorising real translation failures rather than trusting a single score.
- Applied **BLEU and ChrF** evaluation metrics.
- Used **attention-coverage statistics** to diagnose a specific failure mode:
  under-translation on longer sequences, where the model quietly drops
  content.

## What I learned

Automatic metrics and human judgement disagree in instructive ways. BLEU can
stay flat while the error *types* shift completely — the annotation taxonomy
surfaced patterns (like systematic under-translation) that scores alone hid,
and attention-coverage statistics turned that hunch into a measurable
diagnosis.