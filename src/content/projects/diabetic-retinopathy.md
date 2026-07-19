---
title: Diabetic retinopathy cross-dataset generalisation
summary: Investigated how retinopathy classifiers generalise across datasets, comparing ResNet-50 and Swin V2 on Edinburgh's GPU cluster.
tags: [Computer vision, ResNet-50, Swin V2]
category: Coursework
order: 5
repo: https://github.com/Kiran-218/Diabetic-Retinopathy-Classification
---
## The problem

Diabetic retinopathy classifiers achieve strong in-domain accuracy but often
fail when deployed on images from different cameras and clinics — a domain-shift
problem. This project (Machine Learning Practical, Edinburgh) trains
*exclusively* on APTOS-2019 and evaluates on IDRiD with **no fine-tuning**, to
expose what we termed the "Granularity Gap": the disproportionate collapse of
recall at the clinically critical disease-transition stages (Mild and Severe
DR) under domain shift.

## What we did

Compared a **ResNet-50** CNN baseline against three transformers
(**Swin-V1, Swin-V2, DeiT**) across eight configurations, with stage-wise
recall — not aggregate accuracy — as the primary metric, since a model that
misses Severe DR is clinically dangerous even at high overall accuracy. Tested
a domain-robustness pipeline (fundus cropping, Focal Loss, Mixup) and used
Grad-CAM to explain *why* models failed.

## The findings

- **The Accuracy Paradox:** the highest-accuracy model (Swin-V1 baseline,
  54.7%) had the *worst* Severe-DR recall (9.7%) — its accuracy was propped up
  by the dominant "no DR" class, not genuine severity discrimination.
- **A preprocessing–architecture interaction:** the *same* pipeline that
  raised Swin-V1's Severe-DR recall from 9.7% to 51.6% *worsened* ResNet-50's
  (31.2% → 15.1%). Convolutional kernels couldn't exploit the lesion content
  that border-removal exposed without a global receptive field — confirmed by
  Grad-CAM attention maps.
- **DeiT was the most clinically reliable:** best cross-domain QWK (0.745) with
  the most balanced per-stage profile, thanks to CNN distillation plus global
  attention.

## What I learned

Aggregate accuracy is an unreliable proxy for cross-domain diagnostic safety,
and preprocessing and architecture can't be optimised in isolation — they
interact. Also: standard held-out validation loss decoupled from cross-domain
performance, so it's not a safe model-selection criterion when augmentation
shifts the training distribution.