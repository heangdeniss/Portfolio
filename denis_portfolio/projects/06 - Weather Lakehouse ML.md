---
publish: true
title: Real-Time Weather Lakehouse & Automated Condition Classifier
shortTitle: Weather Lakehouse ML
graphLabel: Weather Lakehouse ML
group: project
order: 6
slug: weather-lakehouse-ml
metric: 96.88% Accuracy • 8 Docker Services • Medallion ETL
role: Data Engineering • Kafka / Spark • Auto-ML
accent: "#0ea5e9"
tags: [Kafka, PySpark, PostgreSQL, Scikit-learn, Streamlit, Docker, APScheduler, Altair, SQLAlchemy, Pandas, Joblib]
githubUrl: https://github.com/heangdeniss/Weather_Prediction
demoUrl: https://github.com/heangdeniss/Weather_Prediction
images: [weather_dashboard_gold.png, weather_dashboard_prediction.png, weather_test_confusion_matrix.png, weather_feature_correlation_results.png, weather_dashboard_ml.png, weather_dashboard_bronze.png]
related:
  - Profile
  - Motion System
---

## Summary

Engineered an 8-service containerized weather lakehouse and automated ML platform with Docker Compose. Live telemetry from WeatherAPI is buffered through Apache Kafka, transformed by PySpark 3.5.1 Structured Streaming into a three-tier PostgreSQL 16 Medallion warehouse (Bronze, Silver, Gold star schema), retrained every 15 minutes via APScheduler and a 200-tree Scikit-learn Random Forest classifier (96.88% test accuracy, macro F1 = 0.98 across 9 classes), and served with zero-restart hot reloads on an interactive Streamlit + Altair dashboard.

## Architecture

- WeatherAPI Polling (requests + kafka-python Producer)
- Apache Kafka Event Buffer (weather_raw + Zookeeper)
- PySpark 3.5.1 Structured Streaming (30s Micro-Batches)
- PostgreSQL 16 Medallion (Bronze → Silver → Gold Star Schema)
- 15-Min Auto-Retrain (SQLAlchemy + Pandas + Scikit-learn RF)
- Zero-Restart Serving (Shared ml_models Volume → Streamlit + Altair)

## Formula

**Random Forest Gini Split Criterion & Empirical Evaluation (n = 316 Deduplicated, 64 Test Rows)**

```
G(S) = 1 - Σ_{k=1}^9 p_k²   |   ŷ = mode{ h_b(x) }_{b=1}^{200}   |   Test Accuracy = 96.88% (Macro F1 = 0.98)
Top Gini Predictors: cloud (0.2529) + visibility_km (0.1883) + precip_mm (0.1449) + humidity (0.1375) = 72.36%
```

## Details

Libraries & tools powering the 8-container pipeline:

- **requests** — Polls live JSON weather telemetry from WeatherAPI over HTTP with timeout & status checks.
- **kafka-python** — Auto-creates the `weather_raw` topic and streams city-keyed JSON events into Kafka.
- **Apache Kafka & Zookeeper** — Decouples API polling from database writes with durable event buffering.
- **PySpark & PostgreSQL JDBC** — Runs 30s checkpointed micro-batches (plus batch backfill) parsing 31 typed columns into Bronze & Silver tables.
- **psycopg2-binary** — Executes idempotent `ON CONFLICT` upserts into the Gold star schema and serves dashboard SQL queries.
- **PostgreSQL 16 & pgAdmin 4** — Stores indexed Bronze, Silver, and Gold tables alongside a browser SQL inspection UI.
- **SQLAlchemy (QueuePool)** — Manages pooled, pre-pinged PostgreSQL connections for reliable Silver-layer ML extraction.
- **pandas & NumPy** — Deduplicates timestamps/feature vectors (336 → 316 rows), fills nulls, and sorts prediction probabilities.
- **scikit-learn** — Trains a 200-tree `RandomForestClassifier` with `LabelEncoder` and stratified 80/20 evaluation (96.88% accuracy).
- **joblib** — Serializes and loads trained model and encoder artifacts across the shared Docker volume.
- **APScheduler** — Triggers automated data refresh and model retraining every 15 minutes.
- **Streamlit & Altair** — Powers the 5-tab Lakehouse UI, interactive Vega-Lite charts, live forecasts, and zero-restart model reloads.
- **Docker Compose** — Orchestrates all 8 isolated containers, healthchecks, and 5 persistent named volumes.
