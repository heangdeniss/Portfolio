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

Library & Infrastructure Roles Across the 8-Container Stack:

- **requests (2.32.3):** Polls WeatherAPI's live REST endpoint (`current.json`) with timeout control and `raise_for_status()` error handling in `weather_producer.py` and `weather_batch_job.py`, enriching payloads with UTC ingestion `_metadata`.
- **kafka-python (2.0.2):** `KafkaAdminClient` verifies broker readiness and auto-provisions the `weather_raw` topic (`NewTopic`), while `KafkaProducer` serializes UTF-8 city keys and JSON events with batching (`linger_ms=100`) and `retries=5`.
- **Apache Kafka & Zookeeper (Confluent 7.6.1):** Zookeeper coordinates broker metadata on port `2181`, while Kafka decouples API polling from database writes as a durable event buffer across internal (`9092`) and host (`29092`) listeners.
- **PySpark (3.5.1) + spark-sql-kafka + PostgreSQL JDBC (42.7.3):** Consumes Kafka `weather_raw` from `earliest` offsets in 30-second micro-batches with persistent checkpoints, enforces a 31-field nested `StructType` schema via `from_json`, bulk-appends `bronze.weather_raw` and `silver.weather_current_clean` over JDBC, and supports multi-city backfill via `weather_batch_job.py`.
- **psycopg2-binary (2.9.9 / 2.9.10):** Drives idempotent `INSERT ... ON CONFLICT ... DO UPDATE ... RETURNING` upserts inside Spark's `foreachBatch` (`upsert_gold`) to maintain `gold.dim_location`, `gold.dim_condition`, and `gold.fact_weather_current` without duplicate rows, and runs parameterized SQL queries in the Streamlit dashboard.
- **PostgreSQL 16 & pgAdmin 4 (8.12):** Hosts the three-schema Medallion warehouse (`bronze`, `silver`, `gold` star schema with unique constraints and descending time indexes) alongside a browser SQL inspection UI on port `5050`.
- **SQLAlchemy (2.0.36, QueuePool):** Manages pooled, pre-pinged PostgreSQL connections (`pool_size=5`, `max_overflow=10`, `pool_recycle=3600`) with exponential-backoff retries to extract labeled Silver records in `prepare_training_data.py` and `live_retrain.py`.
- **pandas (2.2.3) & NumPy:** Executes SQL dataframe extraction (`pd.read_sql`), two-stage deduplication on `last_updated` and identical feature vectors (`336` raw rows → `316` unique samples), missing-value fallback (`windchill_c`, `heatindex_c`, `dewpoint_c` → `temp_c`), CSV export, and probability array sorting (`argsort`) during inference.
- **scikit-learn (1.8.0):** Encodes weather condition labels (`LabelEncoder`), runs stratified 80/20 splitting (`train_test_split`, `random_state=42`), fits a 200-tree `RandomForestClassifier` (`max_depth=15`, `min_samples_leaf=2`) on 15 meteorological predictors, and generates `accuracy_score` and per-class `classification_report` metrics.
- **joblib (1.4.2):** Persists and loads binary model artifacts (`weather_condition_model.pkl`, `label_encoder.pkl`) across the shared Docker `ml_models` volume mounted read-only into the dashboard container.
- **APScheduler (3.10.4, BlockingScheduler):** Orchestrates `combined_retrain()` immediately on startup and on a recurring 15-minute interval (`misfire_grace_time=60`) with file and stdout `logging`.
- **Streamlit (1.45.1) & Altair (5.5.0):** Powers the 5-tab Lakehouse UI (`Bronze`, `Silver`, `Gold`, `Machine Learning`, `Prediction`), uses `@st.fragment` database polling + `@st.cache_data` clearing to hot-reload new models with zero restarts, renders interactive 15-minute Vega-Lite/Altair time-series and bar charts, and serves live top-5 condition probability forecasts.
- **Docker & Docker Compose:** Isolates all 8 services over the `weather_net` bridge network with service healthchecks and 5 persistent named volumes (`zookeeper_data`, `spark_checkpoints`, `postgres_data`, `pgadmin_data`, `ml_models`).
