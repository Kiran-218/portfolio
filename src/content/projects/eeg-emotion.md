---
title: EEG-based emotion classification
summary: Peer-reviewed publication at IEEE ICBSII 2024. Led preprocessing, feature extraction and modelling for classifying emotional states from EEG signals.
tags: [EEG, Signal processing, Published]
category: Research
order: 3
---
## The problem

Emotion recognition from EEG signals — brain-computer interface work with
applications in affective computing, healthcare, and human-computer
interaction. Published at IEEE ICBSII 2024. The angle: rather than assume a
dataset, systematically compare two (DREAMER and GAMEEMO) to pick the better
one, then benchmark five classifiers on it.

## What we did

- **Preprocessing:** artifact removal (EOG, power-line noise) via bandpass
  filtering and Independent Component Analysis; sampling and cleaning across
  both datasets.
- **Feature extraction:** Power Spectral Density, normalised PSD, and time-
  domain features across delta/theta/alpha/beta/gamma bands.
- **Dataset comparison:** compared DREAMER and GAMEEMO on feature quality and
  noise characteristics — selected DREAMER for its wider frequency range and
  self-assessment validation.
- **Classification:** framed emotions as stress vs non-stress on the
  valence-arousal plane, with 10-fold cross-validation, comparing Naïve Bayes,
  Linear SVM, Decision Tree, Random Forest, and AdaBoost.

## Results

**AdaBoost won: 91.7% accuracy, 94.1% F1, AUC 0.88** — beating the prior
reported approach (90.8%). The boosting classifier's focus on
previously-misclassified cases handled the complex EEG feature dependencies
better than the single-model baselines.