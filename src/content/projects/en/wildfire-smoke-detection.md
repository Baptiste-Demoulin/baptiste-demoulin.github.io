---
title: 'Early Wildfire Smoke Detection with Deep Learning'
description: 'End-to-end PyTorch computer vision pipeline for early wildfire smoke detection on fixed surveillance cameras—covering leak-free multi-architecture benchmarking, out-of-domain evaluation across 84 cameras, and temporal false-alarm filtering.'
date: 'Fall 2026'
year: 2026
status: 'completed'
role: 'Academic Team Project (4-member team) — Université Laval'
tags:
  [
    'PyTorch',
    'Computer Vision',
    'EfficientNet-B0',
    'Transfer Learning',
    'Grad-CAM',
    'Domain Shift',
    'Python',
    'D-Fire / FIgLib',
  ]
category: 'robotics'
featured: true
order: 3
lang: 'en'
---

## 1. Context & Key Results

Mountaintop wildfire surveillance networks stream continuous imagery far beyond what human operators can monitor manually. Completed during my academic exchange at Université Laval, this project designed and stress-tested an end-to-end deep learning pipeline to detect smoke plumes within the **first minutes after ignition**, while controlling false-alarm rates and quantifying real-world generalization to unseen camera sites.

### Key Operational Takeaways

- **Accuracy vs. edge efficiency**: **EfficientNet-B0** (4.0M parameters, ~1.4 ms/frame on Apple MPS) achieves **AP = 0.978 ± 0.001** and **F1 = 0.942 ± 0.002** across 3 seeds on D-Fire—matching ResNet50 while being **6× smaller**.
- **Out-of-domain stress test**: Evaluated on **150 real wildfire sequences from FIgLib** (11,733 frames across **84 fixed cameras** on 30 sites), zero-shot transfer drops by **~37 AP points** across all pretrained models (AP ≈ 0.60–0.61).
- **Domain shift vs. camera memorization**: Light 4-epoch fine-tuning on 21 FIgLib sites lifts EfficientNet-B0 AP from **0.633 to 0.732**, performing **identically on seen sites (0.732) and 9 completely unseen sites (0.732)**.
- **False-alarm mitigation**: Across **98.6 hours** of fire-free footage, requiring **N consecutive positive frames** cuts false alarms by **5.5×** (15.5 → 2.8 FA/h at N = 5), and already halves them at N = 2 with negligible recall loss.

---

## 2. Pipeline Architecture & Leak-Free Data Protocol

Detection is modeled as binary frame classification ("smoke" vs. "no smoke") coupled with a lightweight temporal persistence filter over sequential camera frames:

```text
Camera Frame (224 × 224) ──► CNN (EfficientNet-B0) ──► Score p ──► Threshold (p ≥ 0.5) ──► N Consecutive Frames? ──► Alert
```

### Leak-Free Data Engineering

The **D-Fire** dataset (21,527 images from 3 sources, including sequential video clips) provides no camera identifiers. A naive random split would place near-duplicate consecutive video frames in both train and validation sets, inflating performance metrics.

To enforce strict evaluation integrity:
- **Official test set untouched**: 4,306 images (48.3% smoke).
- **Contiguous block validation**: 2,600 images sampled as contiguous 100-frame blocks per source.
- **Anti-leakage buffer zones**: **470 boundary frames removed** (10 frames discarded on each side of every validation block) to prevent temporal overlap between training (14,151 images) and validation.

### Reproducible Training Protocol

Four architectures were benchmarked on a Kaggle Tesla T4 GPU: a 4-block Simple CNN trained from scratch as a baseline, plus three ImageNet-pretrained backbones (**MobileNetV3-Large**, **ResNet50**, **EfficientNet-B0**) evaluated over **3 random seeds** (`42, 1, 2`). Pretrained models followed a two-stage schedule: 1-epoch frozen-backbone head warmup (`lr = 1e-3`), then full fine-tuning with a 10× smaller backbone learning rate (`1e-4`), AdamW optimizer, cosine decay, and checkpoint selection by validation **Average Precision (AP)**.

---

## 3. Multi-Architecture Benchmark & Explainability

![AP and F1 benchmark comparison of the four architectures on the official D-Fire test set](/images/projects/wildfire-smoke-detection/benchmark-en.png)

| Architecture | Parameters | Latency (MPS) | AP (D-Fire test) | F1 (thr. 0.5) | ROC-AUC |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Simple CNN (from scratch, 1 seed) | 0.39M | 1.60 ms | 0.880 | 0.826 | 0.900 |
| MobileNetV3-Large (3 seeds) | 4.20M | **0.95 ms** | 0.970 ± 0.008 | 0.924 ± 0.015 | 0.975 ± 0.009 |
| ResNet50 (3 seeds) | 23.51M | 2.64 ms | 0.976 ± 0.008 | 0.933 ± 0.017 | 0.979 ± 0.006 |
| **EfficientNet-B0 (3 seeds)** | **4.01M** | 1.41 ms | **0.978 ± 0.001** | **0.942 ± 0.002** | **0.981 ± 0.001** |

- **Transfer learning impact**: +9 to +10 AP points and +10 to +12 F1 points over training from scratch.
- **Why EfficientNet-B0**: Highest accuracy, tightest cross-seed stability (`± 0.002` F1), and a compact 4.0M-parameter footprint suited to edge deployment.
- **Error analysis & Grad-CAM**: Visual error inspection and **Grad-CAM** saliency maps exposed systematic failure modes (flames without smoke, low clouds, nighttime glare). Weighted hard-negative retraining slightly reduced false negatives without lowering false positives at a fixed 0.5 threshold (within inter-seed variance), showing that operational false-alarm control requires temporal reasoning rather than static frame reweighting.

---

## 4. Out-of-Domain Generalization & Temporal Filtering

### A. Domain Shift vs. Unseen Camera Generalization

When evaluated zero-shot on **11,733 FIgLib frames** (150 real wildfire sequences spanning 84 unseen mountain cameras), every pretrained model drops by ~37 AP points, while the from-scratch CNN collapses to random chance (AP = 0.498).

To isolate whether this gap stemmed from camera-background overfitting or visual domain shift (close-up D-Fire frames vs. wide-angle distant mountain panoramas in FIgLib), EfficientNet-B0 was fine-tuned for 4 epochs on **21 FIgLib sites** and evaluated separately on held-out sequences from seen sites and on **9 completely unseen sites** (3,328 images):

![Zero-shot transfer drop from D-Fire to FIgLib and generalization after 21-site fine-tuning on seen vs unseen sites](/images/projects/wildfire-smoke-detection/domain-shift-en.png)

Brief adaptation recovers **+9.8 AP points** (0.633 → 0.732) and **+16.4 F1 points** (0.487 → 0.652) on the 9 unseen sites, achieving **identical AP across seen and unseen sites (0.732)**. This demonstrates that the bottleneck is visual domain shift—not overfitting to specific camera backgrounds.

### B. Temporal Persistence Rule for False-Alarm Reduction

Across **98.6 hours** of fire-free footage (pre-ignition windows across all 150 FIgLib sequences at 1 frame/min), requiring **N consecutive positive frames** before raising an alert sharply reduces operator alert fatigue:

![False alarms per hour across consecutive frame requirements N=1 to N=5 on 98.6 hours of fire-free video](/images/projects/wildfire-smoke-detection/persistence-en.png)

- At **N = 2**, false alarms per hour are **cut in half** (15.5 → 7.4 FA/h for EfficientNet-B0 seed 2) while preserving **56.7%** sequence detection (vs. 57.3% at N = 1).
- At **N = 5**, false alarms drop to **2.8 FA/h (5.5× reduction)** at the cost of a few minutes of additional detection delay.
- Smoke-size analysis over 309 bounding-box-annotated FIgLib frames shows the smallest detected plumes cover just **0.020% to 0.028%** of total frame area (median detected plume ~0.4%).

---

## 5. Field Limitations & Engineering Next Steps

Condition-level auditing on FIgLib (EfficientNet-B0, fixed 0.5 threshold) highlights clear engineering priorities for production readiness:

| Field Condition (FIgLib) | Sequences | Recall (thr. 0.5) | Engineering Finding |
| :--- | ---: | ---: | :--- |
| Daytime (11:00–17:00) | 121 | 0.43 | Strongest operating regime (AP = 0.639) |
| Morning / haze (05:00–11:00) | 39 | 0.17 | Low-angle sun and haze reduce contrast (AP = 0.398) |
| Nighttime (21:00–05:00) | 5 | 0.09 | High AP (0.846), but scores stay under-calibrated below 0.5 |
| Monochrome cameras | 10 | 0.05 | Trained on RGB; decent AP (0.645), threshold miscalibrated |

### Priority Improvements

1. **Probability calibration** (*temperature scaling* and target-domain threshold tuning): solid AP paired with low recall at 0.5 on nighttime and monochrome feeds confirms the discriminative signal is present but poorly calibrated.
2. **Domain-matched training data**: include wide-angle surveillance panoramas, grayscale feeds, nighttime scenes, and morning haze from the outset.
3. **Spatio-temporal modeling**: leverage static camera geometry (background subtraction, frame differencing, or spatio-temporal models) to separate rising smoke plumes from stationary clouds or lens dome smudges.

---

*Public datasets used: **D-Fire** (de Venâncio et al., 2022) and **FIgLib** (Dewangan et al., 2022 — imagery provided by HPWREN, UC San Diego).*
