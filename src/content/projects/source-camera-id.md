---
title: Source camera identification from digital images
summary: Undergraduate thesis (Anna University, 2024) on telling which camera took a photo from the traces its sensor leaves behind. Compared transfer-learned CNNs with classical classifiers on the Dresden image-forensics dataset — VGG-19 reached 97.23% accuracy — and deployed the best model in a Flask + React web app.
tags: [Image forensics, VGG-19, SVM, Python]
category: Undergraduate thesis
order: 7
---
## The problem

Every digital camera leaves a faint fingerprint in its images — sensor noise
and other artefacts introduced in manufacturing. Source camera
identification uses those traces to work out which camera took a photo,
which matters for digital forensics, media verification and copyright
disputes.

This was my undergraduate thesis at the Madras Institute of Technology,
Anna University, completed in May 2024 as a three-person team with
Manishaa K and M Tharun Ganesh Roy, supervised by Dr C. Sridevi.

## Data

The Dresden Image Database (Gloe & Böhme, 2010), a benchmark built for camera forensics: over 14,000 images of indoor and
outdoor scenes from 73 cameras across 25 models.

## Approach

- **Noise extraction**: a median filter smooths each image, and the
  difference between the original and the filtered version isolates the
  noise residual — the part that carries the camera's fingerprint.
- **Hand-crafted features** for the classical models: local binary pattern
  histograms for texture, plus mean and variance of Haar wavelet
  coefficients, z-score normalised into a 159-feature vector.
- **Deep models** on augmented images: VGG-19 and DenseNet201 via transfer
  learning with custom classification heads, plus a ResNet.
- **Classical models** on the extracted features: SVM (tuned with grid
  search; best was an RBF kernel with C = 100), multinomial logistic
  regression, K-nearest neighbours, a multilayer perceptron, and a
  majority-vote ensemble of the MLP and logistic regression.

## Results

| Model | Accuracy |
|---|---|
| VGG-19 (transfer learning) | **97.23%** |
| DenseNet201 | 94% |
| SVM | 93.82% |
| ResNet | 92.4% |
| MLP / logistic regression / ensemble | 92% |
| K-nearest neighbours | 71% |

Transfer learning made the difference: VGG-19's ImageNet pre-training gave
it features that carried over to camera fingerprints, while models fed only
hand-crafted features plateaued around 92–93%. The ensemble kept the same
accuracy but improved macro-averaged recall and F1 — a sign it handled the
smaller camera classes better. KNN struggled in the high-dimensional feature
space.

## Deployment

The VGG-19 model was served through a Flask backend with a React frontend:
upload an image and the app predicts which camera took it. The app was
built and tested locally.
