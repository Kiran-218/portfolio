---
title: GPU kernel optimisation for speech recognition
summary: Wrote custom Triton GPU kernels for GLM-ASR inference — FlashAttention-style fused attention, kernel fusion, autotuning, and BF16 mixed precision — cutting end-to-end latency by 70.4% (110.7 → 32.8 ms/token) on an NVIDIA H200 with zero loss in transcription accuracy.
tags: [Triton, CUDA/GPU, FlashAttention, Systems]
category: Coursework
order: 2
repo: https://github.com/Kiran-218/edin-mls-26-spring
---

## The problem

GLM-ASR is an end-to-end speech recognition model: audio in, text out, via a
32-layer transformer audio encoder and a 28-layer autoregressive text decoder.
ASR gets deployed in real-time settings where latency matters, and generic
library kernels leave performance on the table. The task (Machine Learning
Systems, University of Edinburgh): reimplement the model's core operations as
custom Triton GPU kernels and make inference fast — without breaking accuracy.

## What was built

Custom Triton kernels across the pipeline: element-wise activations (SiLU,
GELU), row-wise reductions (RMSNorm, LayerNorm, softmax), tiled matrix
multiplication, rotary position embeddings, and a FlashAttention-style fused
attention kernel that streams K/V in tiles and never materialises the full
score matrix.

Four optimisations on top, each benchmarked in isolation and in combination:

- **FlashAttention-style fusion** — replaced the three-kernel attention
  implementation with one fused kernel, eliminating two HBM round-trips per
  attention call.
- **Kernel fusion** — fused SwiGLU projections, residual-add + RMSNorm, and
  softmax + weighted-sum to keep intermediates in registers at layer
  boundaries.
- **Autotuning** — `@triton.autotune` over tile configurations for the linear
  and attention kernels; the winning tile sizes differed between encoder and
  decoder, and between hardware.
- **BF16 mixed precision** — halved memory bandwidth for bandwidth-bound
  kernels, with FP32 accumulators for numerical stability.

## Results

All optimisations combined: **1,438.9 ms → 426.3 ms end-to-end (−70.4%)**,
110.69 → 32.79 ms/token, a 3.4× speedup — at **100% transcription accuracy**
across all configurations, benchmarked on an NVIDIA H200 (MIG slice) on
Edinburgh's MLP cluster.

## What I learned

The analysis mattered more than the code. Classifying each kernel as
memory-bound or compute-bound by arithmetic intensity dictated which
optimisation would work: element-wise kernels only benefit from narrower data
(BF16), while matmul and attention reward tile tuning and SRAM reuse. Two
findings I didn't expect: optimisations compound (BF16 freed enough memory to
unlock autotuning configs that previously OOM'd — together worth ~52%), and
Triton is not universally a win — the multi-modal projector got *slower*
under Triton because kernel-launch overhead dominates a small single-call
matmul. Knowing when to fall back to cuBLAS is part of the skill.