# NestJS 11 vs NestJS 12 (Alpha): CJS vs ESM Benchmarking

This repository contains a suite for conducting performance benchmarks between **NestJS 11** (CommonJS-based) and **NestJS 12 (Alpha)** (Native ESM migration).

The primary goal of this test is to quantify how the full migration from CommonJS to ECMAScript Modules (ESM) in NestJS 12 impacts application boot speed, operational resource allocation, and containerization efficiency.

---

## Benchmark Criteria & Scope

Performance evaluation is structured around four core pillars:

### 1. Real-World Metrics

- **Startup Time:** Assessment of cold start duration, comparing CommonJS module resolution and reflection overhead against native asynchronous ESM module loading.
- **RAM Usage:** Evaluation of memory consumption profiles, capturing baseline requirements at idle state and peak thresholds under concurrent request simulation.
- **CPU Utilization:** Monitoring of processing overhead during request routing, lifecycle handling, and cryptographic execution.
- **Docker Image Efficiency:** Evaluation of deployment size across two distinct containerization methodologies:
  - **Unoptimized:** Baseline execution utilizing the standard `node:latest` image.
  - **Optimized:** Production-focused deployments built via multi-stage pipelines using `debian:slim` targets.

---

## Tech Stack & Environment

- **Frameworks:** NestJS v11 (CommonJS) vs NestJS v12.x-alpha (Native ESM)
- **Runtime:** Node.js 26.3
- **Operating System:** Linux Ubuntu 24.04 LTS
- **Load Testing Engine:** `k6`

---

## Quick Preview Results (Teaser)

The following tables present initial data points gathered from the benchmark suites.

### Runtime Performance (Node.js 26.3)

| Metric              | NestJS 11 (CJS) | NestJS 12 (ESM Alpha) | Delta (%) |
| :------------------ | :-------------: | :-------------------: | :-------: |
| **Startup Time**    |                 |                       |           |
| **Idle RAM**        |                 |                       |           |
| **Peak RAM (Load)** |                 |                       |           |

### Docker Image Size Comparison

| Build Type                  | NestJS 11 (CJS) | NestJS 12 (ESM Alpha) | Delta (MB) |
| :-------------------------- | :-------------: | :-------------------: | :--------: |
| **Standard (Unoptimized)**  |                 |                       |            |
| **Multi-stage (Optimized)** |                 |                       |            |

---
