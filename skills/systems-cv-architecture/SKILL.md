---
name: systems-cv-architecture
description: Design systems and computer vision architectures with benchmarking, ADRs, 3NF data, licensing, and LGPD-compliant edge or on-device pipelines. Use for backend, native C/C++/C#, Python, or vision work.
---

# Systems and CV Architecture

## Decision Order
1. Benchmark comparable real products, with sources.
2. Define constraints: latency, throughput, offline use, cost, privacy, hardware.
3. Choose the smallest viable tier: static, serverless, single service, distributed. Justify each step up.
4. Record the decision in `docs/adr/ADR-NNN.md`.

## Language Fit
- C or C++: tight latency, embedded, native inference
- C#: Windows desktop, .NET services
- TypeScript: web and serverless
- Python: prototyping, ML, tooling

## CV Pipeline
Capture, preprocess, infer, postprocess, act, discard.
- Prefer on-device runtimes (ONNX Runtime, TensorFlow Lite, WebGPU or WASM) after verifying current support.
- Set a per-stage latency budget and measure on target hardware.
- Define confidence thresholds, fallbacks, and failure behavior.
- Evaluate on representative data and report bias limits.
- Verify model and dataset licenses.

## LGPD
- Keep raw frames in memory only and discard after inference by default.
- Biometrics are sensitive data (art. 11): require a valid legal basis.
- Assess the need for a RIPD (impact report).
- Offer notice, access, correction, and deletion. Support review of automated decisions.
- Flag legal uncertainty for professional review.

## Licensing
Verify Gumroad licenses server-side, keep secrets in server environment variables, cache entitlements with expiry, and define behavior for outages and revocations.
