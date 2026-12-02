# Data Analytics Portfolio Projects

Welcome to my data analytics portfolio. This repository highlights selected projects that showcase my skills in machine learning, data engineering, and analytical storytelling.

## Tech Stack

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![R](https://img.shields.io/badge/R-276DC3?style=for-the-badge&logo=r&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?style=for-the-badge&logo=postgresql&logoColor=white)
![SQL](https://img.shields.io/badge/SQL-00758F?style=for-the-badge&logo=mysql&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Scikit--learn](https://img.shields.io/badge/Scikit--learn-F7931E?style=for-the-badge&logo=scikit-learn&logoColor=white)
![Pandas](https://img.shields.io/badge/Pandas-150458?style=for-the-badge&logo=pandas&logoColor=white)
![NumPy](https://img.shields.io/badge/NumPy-013243?style=for-the-badge&logo=numpy&logoColor=white)
![Matplotlib](https://img.shields.io/badge/Matplotlib-11557C?style=for-the-badge&logo=matplotlib&logoColor=white)
![Seaborn](https://img.shields.io/badge/Seaborn-4C72B0?style=for-the-badge&logo=seaborn&logoColor=white)
![TensorFlow](https://img.shields.io/badge/TensorFlow-FF6F00?style=for-the-badge&logo=tensorflow&logoColor=white)
![SciPy](https://img.shields.io/badge/SciPy-8CAAE6?style=for-the-badge&logo=scipy&logoColor=black)
![LangChain](https://img.shields.io/badge/LangChain-1C64F2?style=for-the-badge&logo=langchain&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![Django](https://img.shields.io/badge/Django-092E20?style=for-the-badge&logo=django&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=0b0c1e)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-111827?style=for-the-badge&logo=flask&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-444444?style=for-the-badge&logo=express&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![Hugging%20Face](https://img.shields.io/badge/Hugging%20Face-FFCC4D?style=for-the-badge&logo=huggingface&logoColor=111111)
![VS%20Code](https://img.shields.io/badge/Visual%20Studio%20Code-007ACC?style=for-the-badge&logo=visualstudiocode&logoColor=white)
![Power%20BI](https://img.shields.io/badge/Power%20BI-F2C811?style=for-the-badge&logo=powerbi&logoColor=111111)
![Excel](https://img.shields.io/badge/Microsoft%20Excel-217346?style=for-the-badge&logo=microsoftexcel&logoColor=white)
![Jupyter](https://img.shields.io/badge/Jupyter-F37626?style=for-the-badge&logo=jupyter&logoColor=white)
![ChromaDB](https://img.shields.io/badge/ChromaDB-6D28D9?style=for-the-badge&logo=chromadb&logoColor=white)
![Google%20Cloud](https://img.shields.io/badge/Google%20Cloud-4285F4?style=for-the-badge&logo=googlecloud&logoColor=white)

## Table of Contents

- [Editing Content from Obsidian](#editing-content-from-obsidian)
- [Projects](#projects)
- [Project 1: Credit Risk Analysis, Prediction and RAG Assistant](#project-1-credit-risk-analysis-prediction-and-rag-assistant)
- [Project 2: LendingClub Data Analysis](#project-2-lendingclub-data-analysis)
- [Project 3: AI Educational Chatbot](#project-3-ai-educational-chatbot)
- [Project 4: HMM Part-of-Speech Tagger & Text Segmentation (PGM)](#project-4-hmm-part-of-speech-tagger--text-segmentation-pgm)
- [Project 5: Parking Lot Occupancy Detection — YOLOv11 vs. Faster R-CNN](#project-5-parking-lot-occupancy-detection--yolov11-vs-faster-rcnn)
- [Project 6: Florida House Price Predictor — First-Principles Neural Network](#project-6-florida-house-price-predictor--first-principles-neural-network)
- [Project 7: Real-Time Weather Lakehouse & Automated Condition Classifier](#project-7-real-time-weather-lakehouse--automated-condition-classifier)
- [Contact](#contact)
- [Author](#author)

## Editing Content from Obsidian

The portfolio reads its content from the vault in `denis_portfolio/` at build time. You do not need to edit React for normal copy, project, timeline or motion changes.

```bash
npm run dev    # preview while editing notes
npm run build  # production build with the latest vault content
```

| Note | Controls |
| --- | --- |
| `00 - Start Here.md` | Vault guide and frontmatter reference |
| `profile.md` | Hero, About, metrics, degree, languages, social links |
| `projects/*.md` | Project cards, dossiers and galleries |
| `timeline/*.md` | Experience and education timeline |
| `motion.md` | Lenis smoothing, marquee speed, cursor, shader, grain and graph intensity |

A note is published only when its frontmatter contains `publish: true`. Use `graph: false` to keep a note out of the animated knowledge graph. Images and PDFs are resolved by filename from `src/images` and `src/certificate`, and only referenced assets are bundled.

```yaml
---
publish: true
title: My Project
shortTitle: My Project
graphLabel: My Project
group: project
order: 4
slug: my-project
metric: 1M Records • 98% Accuracy
role: Machine Learning • FastAPI
accent: "#f59e0b"
tags: [Python, FastAPI, React]
images: [my-chart.png]
related:
  - Profile
---
```

## Projects

### Project 1: Credit Risk Analysis, Prediction and RAG Assistant

Processed 30,000+ loan records for credit risk modeling. Trained Logistic Regression, Neural Network, and CatBoost models to predict probability of default with Basel-aligned risk grades (A-F). Built a RAG chatbot using Llama 3.2, LangChain, and ChromaDB. Integrated Whisper for speech-to-text. Full-stack with FastAPI and React.

- Tech stack: Python, Scikit-learn, FastAPI, React, Llama, LangChain
- Repo: https://github.com/heangdeniss

### Project 2: LendingClub Data Analysis

Converted multi-CSV LendingClub data into Parquet with DuckDB for fast, reproducible analysis. Performed EDA and feature engineering with pandas and hvPlot. Compared XGBoost, Random Forest, and TensorFlow ANN models with RandomizedSearchCV and ROC-AUC evaluation.

- Tech stack: Python, pandas, NumPy, XGBoost, TensorFlow, DuckDB
- Repo: https://github.com/heangdeniss

### Project 3: AI Educational Chatbot

Built an AI chatbot platform using Node.js, Express.js, Flask, and PostgreSQL for querying curriculum content. Implemented a RAG pipeline with LangChain and ChromaDB for Khmer literature retrieval. Designed PostgreSQL schemas, triggers, and functions for chat history and user session management. Team lead of 4 members.

- Tech stack: Node.js, Flask, PostgreSQL, LangChain, ChromaDB, Google Cloud
- Repo: https://github.com/heangdeniss

### Project 4: HMM Part-of-Speech Tagger & Text Segmentation (PGM)

Implemented a Hidden Markov Model (HMM) from mathematical first principles for sequence labeling and text segmentation on the Brown Corpus (232,000+ words). Formulated a log-space Viterbi decoding algorithm to eliminate numerical underflow on long sentences. Integrated Laplace smoothing with validation grid-search ($\alpha = 10^{-9}$), achieving 96.05% word-level accuracy across 12 Universal POS tags.

- Tech stack: Python, NLP, PGM, HMM, Viterbi, NLTK
- Repo: https://github.com/heangdeniss/HMM-Text_Segmentation

### Project 5: Parking Lot Occupancy Detection — YOLOv11 vs. Faster R-CNN

Built a full-stack parking occupancy detector with dual YOLOv11s / Faster R-CNN (ResNet50-FPN-v2) inference on a 620-image / 4,723-box dataset, reproducible greedy-IoU COCO benchmarking (0.969 mAP50, 0.705 mAP50-95, 0 class swaps), and a live side-by-side FastAPI + React 18 web app (44.4 FPS vs. 12.6 FPS) deployed via Docker.

- Tech stack: Python 3.13, PyTorch, Torchvision, Ultralytics YOLOv11, FastAPI, React 18, OpenCV, Docker
- Repo: https://github.com/heangdeniss/Computer_vision_parking_lot_Detection

### Project 6: Florida House Price Predictor — First-Principles Neural Network

Scraped and IQR-cleaned 6,635 Redfin Florida listings to train a first-principles 3-layer ReLU neural network (3 → 5 → 5 → 1) with PyTorch tensors using z-score normalized bedrooms, bathrooms, and square footage (77.92% median accuracy, $135,607 MAE, $171,422 RMSE). Exported weights and stats to power both a Streamlit app and a zero-dependency GitHub Pages browser estimator with interactive SVG charts and what-if sensitivity analysis.

- Tech stack: Python, PyTorch, Streamlit, JavaScript, BeautifulSoup, Scikit-learn, GitHub Pages
- Repo: https://github.com/heangdeniss/housePridePredFloridaIn
- Live Demo: https://heangdeniss.github.io/housePridePredFloridaIn/

### Project 7: Real-Time Weather Lakehouse & Automated Condition Classifier

Built an 8-service containerized weather lakehouse and automated ML platform orchestrated with Docker Compose. Live telemetry from WeatherAPI (`requests`) is streamed via `kafka-python` into Apache Kafka (`weather_raw` + Zookeeper), transformed by PySpark 3.5.1 Structured Streaming (`spark-sql-kafka`, PostgreSQL JDBC, `psycopg2`) into a three-tier PostgreSQL 16 Medallion warehouse (`bronze`, `silver`, `gold` star schema), periodically deduplicated and retrained every 15 minutes (`SQLAlchemy`, `pandas`, `scikit-learn` 200-tree `RandomForestClassifier`, `joblib`, `APScheduler`) achieving 96.88% test accuracy (macro F1 = 0.98), and served with zero-restart hot reloads via `Streamlit` and `Altair`.

- Tech stack: Apache Kafka, PySpark 3.5.1, PostgreSQL 16, Scikit-learn, Streamlit, Altair, SQLAlchemy, Pandas, Joblib, APScheduler, Docker Compose
- Repo: https://github.com/heangdeniss/Weather_Prediction

## Contact

If you have questions, feedback, or collaboration opportunities, feel free to reach out.

- Email: heangdenis011468@gmail.com
- LinkedIn: https://www.linkedin.com/in/heang-denis-1a4b23369/
- GitHub: https://github.com/heangdeniss

## Author

- Heang Denis
- GitHub: https://github.com/heangdeniss
- LinkedIn: https://www.linkedin.com/in/heang-denis-1a4b23369/
