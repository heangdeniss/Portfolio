import creditRiskPred from '../images/creditrisk_pred.jpg';
import creditRiskRag from '../images/creditrisk_rag.jpg';
import llcAuC from '../images/LLC_AUC.png';
import llcFeature from '../images/LLC_importance_feature.png';
import llcBi1 from '../images/LLC_bi_1_(1).png';
import llcBi2 from '../images/LLC_bi_1_(2).png';
import llcBi3 from '../images/LLC_bi_1_(3).png';
import hmmLiveDemo from '../images/hmm_live_demo.jpg';
import hmmMethodology from '../images/hmm_methodology.jpg';
import hmmResults from '../images/hmm_results.jpg';
import parkingDetections from '../images/parking_detections.jpg';
import parkingComparison from '../images/parking_comparison.png';
import parkingYoloCurves from '../images/parking_yolo_curves.png';
import parkingPrCurve from '../images/parking_pr_curve.png';
import floridaLiveDemo from '../images/florida_live_demo.png';
import floridaCorrelationHeatmap from '../images/florida_correlation_heatmap.png';
import floridaPriceVsSqft from '../images/florida_price_vs_sqft.png';
import floridaPriceDistribution from '../images/florida_price_distribution.png';
import {
  extractListItems,
  getSections,
  notesIn,
  plainText,
  resolveAsset,
} from '../lib/vault';

/**
 * Fallback project data. The live source of truth is the Obsidian vault
 * (/denis_portfolio/projects). These objects keep the site working if a note
 * is unpublished or the vault is moved.
 */
const baseProjects = [
  {
    id: 1,
    slug: 'credit-risk-rag',
    title: 'Credit Risk Analysis, Prediction & RAG Assistant',
    shortTitle: 'Credit Risk RAG',
    metric: '30k+ Loan Records • Basel Grades (A–F)',
    role: 'Predictive Modeling • RAG • FastAPI',
    accent: '#f59e0b',
    desc: 'Trained gradient-boosted CatBoost and Neural Network classifiers on 30,000+ financial records to forecast probability of default (PD) categorized into Basel-compliant risk ratings. Integrated a conversational Llama 3.2 RAG agent backed by LangChain and ChromaDB with Whisper speech-to-text, deployed via a high-throughput FastAPI and React platform.',
    tags: ['FastAPI', 'React', 'Llama 3.2', 'ChromaDB', 'LangChain', 'CatBoost', 'Scikit-learn'],
    githubUrl: 'https://github.com/heangdeniss/creditAnalysisAsistantChatbot',
    demoUrl: 'https://github.com/heangdeniss/creditAnalysisAsistantChatbot',
    images: [creditRiskPred, creditRiskRag],
    architecture: {
      flow: [
        '30k+ Financial Records',
        'Imputation & Outlier Winsorization',
        'CatBoost & Neural Net (PD)',
        'Basel Risk Mapping (A–F)',
        'Whisper STT + ChromaDB Retrieval',
        'Llama 3.2 + FastAPI Serving',
      ],
      formulaLabel: 'Logistic Probability of Default (PD) & Basel Expected Loss',
      formula: 'PD = σ(w^T x + b) = 1 / (1 + e^{-(w^T x + b)})  |  EL = PD × LGD × EAD',
      details:
        'Calculated loan risk grades aligned with Basel II/III regulatory standards. The RAG module embeds financial documents with semantic chunking, queried via cosine similarity top-k search in ChromaDB.',
    },
  },
  {
    id: 2,
    slug: 'lendingclub-pipeline',
    title: 'LendingClub Big Data Pipeline & Default Prediction',
    shortTitle: 'LendingClub Pipeline',
    metric: 'Columnar Parquet • ROC-AUC Optimization',
    role: 'Big Data • DuckDB • XGBoost',
    accent: '#10b981',
    desc: 'Converted massive multi-CSV loan datasets into high-performance columnar Parquet using DuckDB, drastically reducing memory overhead for exploratory analysis and feature engineering. Benchmarked hyperparameter-tuned XGBoost, Random Forest, and TensorFlow ANN architectures with RandomizedSearchCV, optimizing for maximum ROC-AUC discrimination.',
    tags: ['DuckDB', 'Python', 'XGBoost', 'TensorFlow', 'Pandas', 'NumPy', 'hvPlot'],
    githubUrl: 'https://github.com/heangdeniss/LendingLoanClubDataAnalysis',
    demoUrl: 'https://github.com/heangdeniss/LendingLoanClubDataAnalysis',
    images: [llcAuC, llcFeature, llcBi1, llcBi2, llcBi3],
    architecture: {
      flow: [
        'Multi-CSV Raw Datasets',
        'DuckDB Ingestion Engine',
        'Columnar Parquet Compression',
        'Vectorized Feature Engineering',
        'RandomizedSearchCV Tuning',
        'XGBoost & TensorFlow ANN',
        'ROC-AUC Evaluation',
      ],
      formulaLabel: 'DuckDB Columnar Query & ROC-AUC Discrimination',
      formula: 'ROC-AUC = ∫₀¹ TPR(FPR⁻¹(t)) dt  |  Memory Reduction: > 70%',
      details:
        'Transformed tabular schemas into partitioned Parquet format, accelerating filtering and aggregations across millions of data points while preventing out-of-memory crashes on exploratory notebooks.',
    },
  },
  {
    id: 3,
    slug: 'hmm-pos-tagger',
    title: 'HMM Part-of-Speech Tagger & Text Segmentation (PGM)',
    shortTitle: 'HMM POS Tagger',
    metric: '96.05% Accuracy • 232k+ Tokens Processed',
    role: 'Probabilistic Models • NLP • HMM',
    accent: '#8b5cf6',
    desc: 'Formulated a first-principles Hidden Markov Model (HMM) with log-space Viterbi dynamic programming to overcome numerical underflow on sequence labeling across 232,000+ Brown Corpus tokens. Engineered Laplace smoothing with grid-search cross-validation (α = 10⁻⁹), achieving 96.05% test accuracy across 12 Universal POS categories.',
    tags: ['Python', 'Probabilistic Graphical Models', 'HMM', 'Viterbi Algorithm', 'NLP', 'NLTK'],
    githubUrl: 'https://github.com/heangdeniss/HMM-Text_Segmentation',
    demoUrl: 'https://heangdeniss.github.io/HMM-Text_Segmentation/',
    images: [hmmLiveDemo, hmmMethodology, hmmResults],
    architecture: {
      flow: [
        'Brown Corpus (232k Tokens)',
        'Bi-Gram Transition Matrix A',
        'Emission Likelihood Matrix B',
        'Laplace Smoothing (α = 10⁻⁹)',
        'Log-Space Viterbi Trellis',
        'Backtracking Optimal Path',
        '96.05% Evaluation',
      ],
      formulaLabel: 'Log-Space Viterbi Recursion & Laplace Smoother',
      formula:
        'v_t(j) = max_i [ v_{t-1}(i) + ln A_{ij} ] + ln B_j(o_t)  |  P(w|t) = (C(t, w) + α) / (C(t) + α|V|)',
      details:
        'Formulating dynamic programming in logarithmic space converts probability multiplications into additions, eliminating underflow on long sentences exceeding 50+ tokens with O(T · |S|²) computational complexity.',
    },
  },
  {
    id: 4,
    slug: 'parking-occupancy-cv',
    title: 'Parking Lot Occupancy Detection — YOLOv11 vs. Faster R-CNN',
    shortTitle: 'Parking Occupancy CV',
    metric: '0.969 mAP50 • 44.4 FPS • 0 Class Swaps',
    role: 'Computer Vision • PyTorch • FastAPI',
    accent: '#06b6d4',
    desc: 'End-to-end computer vision system classifying parking spaces as empty or occupied across images, sampled videos, and live webcam streams. Trained and benchmarked one-stage YOLOv11s against two-stage Faster R-CNN (ResNet50-FPN-v2) on 620 annotated images (4,723 boxes) using identical greedy-IoU COCO mAP scoring, then deployed both behind a FastAPI service and a React 18 UI with decoupled async streams (44.4 FPS vs. 12.6 FPS) via Docker.',
    tags: ['PyTorch', 'YOLOv11', 'Faster R-CNN', 'FastAPI', 'React', 'OpenCV', 'Docker'],
    githubUrl: 'https://github.com/heangdeniss/Computer_vision_parking_lot_Detection',
    demoUrl: 'https://github.com/heangdeniss/Computer_vision_parking_lot_Detection',
    images: [parkingDetections, parkingComparison, parkingYoloCurves, parkingPrCurve],
    architecture: {
      flow: [
        'Shared YOLO Loader (620 Imgs, EXIF & xyxy Remap)',
        'Dual Fine-Tuning (YOLOv11s vs. Faster R-CNN, AMP FP16)',
        'Identical Greedy-IoU COCO mAP50-95 Benchmark',
        'FastAPI Thread-Locked Inference & OpenCV Stream (6 Endpoints)',
        'Decoupled React 18 Async Workers (44.4 vs. 12.6 FPS)',
        'Multi-Stage Docker CPU/GPU Compose Deployment',
      ],
      formulaLabel: 'COCO Greedy-IoU Evaluation & Throughput Comparison (62 Test Images, 514 Spaces)',
      formula:
        'YOLOv11s:     mAP50 = 0.969 | mAP50-95 = 0.705 | P/R = 0.911/0.950 | 17.2 ms (44.4 FPS) | 18.3 MB (9.4M)\nFaster R-CNN: mAP50 = 0.962 | mAP50-95 = 0.677 | P/R = 0.947/0.927 | 71.7 ms (12.6 FPS) | 165.4 MB (43.3M)\nCross-Class Empty↔Occupied Swaps = 0 (Both Models) | Speedup = 4.2× | Size Reduction = 9.0×',
      details:
        'Built a unified YOLO-label loader with EXIF orientation correction, normalized-to-xyxy conversion, and background class-ID remapping for Torchvision without duplicating datasets. Fine-tuned both models on a 4 GB RTX 3050 GPU using AMP FP16, gradient accumulation, cosine learning rate scheduling, and geometry-preserving augmentations. Exposed six thread-locked FastAPI REST endpoints (health, predict, compare, frame, video, preview) with a zero-PIL OpenCV streaming path, paired with a React 18 + Vite 5 interface supporting image, video-timeline, and independent per-model live streams, unit tests (unittest), and multi-stage CPU/GPU Docker Compose orchestration.',
    },
  },
  {
    id: 5,
    slug: 'florida-house-price-nn',
    title: 'Florida House Price Predictor — First-Principles Neural Network',
    shortTitle: 'Florida House Price NN',
    metric: '77.92% Median Acc • 6,635 Redfin Listings',
    role: 'Deep Learning • PyTorch • GitHub Pages',
    accent: '#3b82f6',
    desc: 'Scraped and IQR-cleaned 6,635 Florida Redfin residential listings to train a first-principles 3-layer ReLU neural network (3 → 5 → 5 → 1) with PyTorch tensors using z-score normalized bedrooms, bathrooms, and square footage. Exported the trained weights and training statistics to power both a Streamlit dashboard and a zero-dependency client-side GitHub Pages appraisal app with interactive SVG charts and what-if sensitivity analysis.',
    tags: ['PyTorch', 'Neural Network', 'Python', 'Streamlit', 'JavaScript', 'BeautifulSoup', 'Scikit-learn'],
    githubUrl: 'https://github.com/heangdeniss/housePridePredFloridaIn',
    demoUrl: 'https://heangdeniss.github.io/housePridePredFloridaIn/',
    images: [
      floridaLiveDemo,
      floridaCorrelationHeatmap,
      floridaPriceVsSqft,
      floridaPriceDistribution,
    ],
    architecture: {
      flow: [
        'Redfin Web Scraper (BeautifulSoup, Florida Markets)',
        'IQR Outlier Filtering (6,635 Clean Listings, 5,308 / 1,327 Split)',
        'Z-Score Feature & Target Standardization',
        'PyTorch 3-Layer ReLU MLP (3 → 5 → 5 → 1, Adam, 1,500 Epochs)',
        'Weight Export Pipeline (Joblib → Static JS Weights)',
        'Dual Deployment (Streamlit App & Client-Side GitHub Pages + SVG Charts)',
      ],
      formulaLabel: '3-Layer ReLU Forward Pass & Z-Score Denormalization (1,327 Test Samples)',
      formula:
        'ŷ = [ ReLU(ReLU(x_norm W₁ + b₁) W₂ + b₂) W₃ + b₃ ] · σ_y + μ_y   |   Range = ŷ ± 0.5 · MAE\nR² = 0.3815  |  MAE = $135,607  |  RMSE = $171,422  |  Median Threshold ($499,900) Acc = 77.92%',
      details:
        'Built an end-to-end tabular deep learning workflow starting from raw Redfin HTML scraping across Florida markets (Orlando, Tampa, Broward County, Miami) and interquartile-range (IQR) outlier removal. Formulated the 3-layer ReLU multilayer perceptron directly with raw PyTorch nn.Parameter tensors trained via Adam (lr = 0.01, weight_decay = 0.05) on MSE loss for 1,500 epochs. Implemented scripts/export_model.py to serialize learned matrices and normalization stats into docs/model-data.js, enabling zero-backend inference in the browser with live price-tier classification, SVG comparison and market-segment charts, what-if scenario tables, and a JS-vs-Python parity test (tests/test_frontend.js).',
    },
  },
];

const baseBySlug = new Map(baseProjects.map((project) => [project.slug, project]));

function projectFromNote(note) {
  const base = baseBySlug.get(note.data.slug || note.id) ?? {};
  const sections = getSections(note.body);
  const architecture = sections.architecture || '';
  const formulaSection = sections.formula || '';
  const detailSection = sections.details || '';
  const codeMatch = formulaSection.match(/```[^\n]*\n([\s\S]*?)```/);
  const flow = extractListItems(architecture);
  const images = (Array.isArray(note.data.images) ? note.data.images : [])
    .map(resolveAsset)
    .filter(Boolean);

  return {
    ...base,
    ...note.data,
    id: Number(note.data.order) || base.id || 0,
    slug: note.data.slug || note.id,
    title: note.data.title || base.title || note.title,
    shortTitle: note.data.shortTitle || base.shortTitle || note.graphLabel,
    metric: note.data.metric || base.metric || '',
    role: note.data.role || base.role || '',
    accent: note.data.accent || base.accent || '#f59e0b',
    desc: plainText(sections.summary || note.body) || base.desc || '',
    tags: Array.isArray(note.data.tags) ? note.data.tags.map(String) : base.tags || [],
    githubUrl: note.data.githubUrl || base.githubUrl || '',
    demoUrl: note.data.demoUrl || base.demoUrl || '',
    images: images.length ? images : base.images || [],
    architecture: {
      flow: flow.length ? flow : base.architecture?.flow || [],
      formulaLabel:
        plainText(formulaSection.replace(/```[\s\S]*?```/, '')) ||
        base.architecture?.formulaLabel ||
        '',
      formula: codeMatch ? codeMatch[1].trim() : base.architecture?.formula || '',
      details: plainText(detailSection) || base.architecture?.details || '',
    },
  };
}

const vaultProjects = notesIn('projects')
  .map(projectFromNote)
  .filter((project) => project.images.length);

/**
 * Single source of truth for the featured projects.
 * Shared by the WebGL showcase, the dossier overlay and the preloader.
 */
export const projects = vaultProjects.length ? vaultProjects : baseProjects;

export const projectPreloadAssets = [
  ...projects.flatMap((project) => project.images),
];
