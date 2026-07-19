---
title: Artist collaboration recommender
summary: Framed artist collaboration as link prediction on 9,161 Spotify tracks (group project) — I built the K-NN side, engineering artist profiles from mean + std audio features. It beat a flashier Node2Vec baseline on stability, hitting 0.821 AUC and 0.84 precision with full artist coverage.
tags: [Recommender systems, K-NN, scikit-learn]
category: Coursework
order: 6
---
## The problem

Group project (Applied Machine Learning): recommend novel artist
collaborations from a Spotify dataset of 9,161 unique tracks — framed as a
link-prediction problem: given two artists, how likely are they to
collaborate?

## What we built — and my slice

The team compared two contradicting approaches: a graph-based **Node2Vec**
model over the collaboration network, and a feature-based **K-NN** model over
audio features. **I designed and implemented the K-NN side**: engineering
artist profiles as the mean *and* standard deviation of each audio feature
across their tracks (capturing both typical sound and versatility), training
K-NN with cosine distance, validating the neighbour count, and building the
final recommendation interface.

## The punchline

Node2Vec looked better on paper (AUC 0.894) — but that number was
optimistically biased: it couldn't generate embeddings for ~30% of test
artists (the cold-start problem), so its score was computed only on the easy
cases. The K-NN model posted a lower but honest **0.821 AUC and 0.84
precision with 100% artist coverage**, and was selected as the primary model.

## What I learned

The headline metric is not the model. Interrogating *what a score was
computed over* mattered more than the score itself — the "worse" model was
the better system.