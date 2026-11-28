---
publish: true
title: Parking Lot Occupancy Detection — YOLOv11 vs. Faster R-CNN
shortTitle: Parking Occupancy CV
graphLabel: Parking Occupancy CV
group: project
order: 4
slug: parking-occupancy-cv
metric: 0.969 mAP50 • 44.4 FPS • 0 Class Swaps
role: Computer Vision • PyTorch • FastAPI
accent: "#06b6d4"
tags: [PyTorch, YOLOv11, Faster R-CNN, FastAPI, React, OpenCV, Docker]
githubUrl: https://github.com/heangdeniss/Computer_vision_parking_lot_Detection
demoUrl: https://github.com/heangdeniss/Computer_vision_parking_lot_Detection
images: [parking_detections.jpg, parking_comparison.png, parking_yolo_curves.png, parking_pr_curve.png]
related:
  - Profile
---

## Summary

End-to-end computer vision system classifying parking spaces as empty or occupied across images, sampled videos, and live webcam streams. Trained and benchmarked one-stage YOLOv11s against two-stage Faster R-CNN (ResNet50-FPN-v2) on 620 annotated images (4,723 boxes) using identical greedy-IoU COCO mAP scoring, then deployed both behind a FastAPI service and a React 18 UI with decoupled async streams (44.4 FPS vs. 12.6 FPS) via Docker.

## Architecture

- Shared YOLO Loader (620 Imgs, EXIF & xyxy Remap)
- Dual Fine-Tuning (YOLOv11s vs. Faster R-CNN, AMP FP16)
- Identical Greedy-IoU COCO mAP50-95 Benchmark
- FastAPI Thread-Locked Inference & OpenCV Stream (6 Endpoints)
- Decoupled React 18 Async Workers (44.4 vs. 12.6 FPS)
- Multi-Stage Docker CPU/GPU Compose Deployment

## Formula

**COCO Greedy-IoU Evaluation & Throughput Comparison (62 Test Images, 514 Spaces)**

```
YOLOv11s:     mAP50 = 0.969 | mAP50-95 = 0.705 | P/R = 0.911/0.950 | 17.2 ms (44.4 FPS) | 18.3 MB (9.4M)
Faster R-CNN: mAP50 = 0.962 | mAP50-95 = 0.677 | P/R = 0.947/0.927 | 71.7 ms (12.6 FPS) | 165.4 MB (43.3M)
Cross-Class Empty↔Occupied Swaps = 0 (Both Models) | Speedup = 4.2× | Size Reduction = 9.0×
```

## Details

Built a unified YOLO-label loader with EXIF orientation correction, normalized-to-xyxy conversion, and background class-ID remapping for Torchvision without duplicating datasets. Fine-tuned both models on a 4 GB RTX 3050 GPU using AMP FP16, gradient accumulation, cosine learning rate scheduling, and geometry-preserving augmentations. Exposed six thread-locked FastAPI REST endpoints (health, predict, compare, frame, video, preview) with a zero-PIL OpenCV streaming path, paired with a React 18 + Vite 5 interface supporting image, video-timeline, and independent per-model live streams, unit tests (unittest), and multi-stage CPU/GPU Docker Compose orchestration.
