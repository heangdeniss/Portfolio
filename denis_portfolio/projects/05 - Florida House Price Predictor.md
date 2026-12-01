---
publish: true
title: Florida House Price Predictor — First-Principles Neural Network
shortTitle: Florida House Price NN
graphLabel: Florida House Price NN
group: project
order: 5
slug: florida-house-price-nn
metric: 77.92% Median Acc • 6,635 Redfin Listings
role: Deep Learning • PyTorch • GitHub Pages
accent: "#3b82f6"
tags: [PyTorch, Neural Network, Python, Streamlit, JavaScript, BeautifulSoup, Scikit-learn]
githubUrl: https://github.com/heangdeniss/housePridePredFloridaIn
demoUrl: https://heangdeniss.github.io/housePridePredFloridaIn/
images: [florida_live_demo.png, florida_correlation_heatmap.png, florida_price_vs_sqft.png, florida_price_distribution.png]
related:
  - Profile
---

## Summary

Scraped and IQR-cleaned 6,635 Florida Redfin residential listings to train a first-principles 3-layer ReLU neural network (3 → 5 → 5 → 1) with PyTorch tensors using z-score normalized bedrooms, bathrooms, and square footage. Exported the trained weights and training statistics to power both a Streamlit dashboard and a zero-dependency client-side GitHub Pages appraisal app with interactive SVG charts and what-if sensitivity analysis.

## Architecture

- Redfin Web Scraper (BeautifulSoup, Florida Markets)
- IQR Outlier Filtering (6,635 Clean Listings, 5,308 / 1,327 Split)
- Z-Score Feature & Target Standardization
- PyTorch 3-Layer ReLU MLP (3 → 5 → 5 → 1, Adam, 1,500 Epochs)
- Weight Export Pipeline (Joblib → Static JS Weights)
- Dual Deployment (Streamlit App & Client-Side GitHub Pages + SVG Charts)

## Formula

**3-Layer ReLU Forward Pass & Z-Score Denormalization (1,327 Test Samples)**

```
ŷ = [ ReLU(ReLU(x_norm W₁ + b₁) W₂ + b₂) W₃ + b₃ ] · σ_y + μ_y   |   Range = ŷ ± 0.5 · MAE
R² = 0.3815  |  MAE = $135,607  |  RMSE = $171,422  |  Median Threshold ($499,900) Acc = 77.92%
```

## Details

Built an end-to-end tabular deep learning workflow starting from raw Redfin HTML scraping across Florida markets (Orlando, Tampa, Broward County, Miami) and interquartile-range (IQR) outlier removal. Formulated the 3-layer ReLU multilayer perceptron directly with raw PyTorch `nn.Parameter` tensors trained via Adam (`lr = 0.01`, `weight_decay = 0.05`) on MSE loss for 1,500 epochs. Implemented `scripts/export_model.py` to serialize learned matrices and normalization stats into `docs/model-data.js`, enabling zero-backend inference in the browser with live price-tier classification, SVG comparison and market-segment charts, what-if scenario tables, and a JS-vs-Python parity test (`tests/test_frontend.js`).
