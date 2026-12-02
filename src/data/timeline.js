import mptcLogo from '../images/mptc-logo-opt.png';
import scientificLogo from '../images/scientific-logo-opt.png';
import itcLogo from '../images/itc-logo-opt.png';
import aceLogo from '../images/ACE-logo-opt.png';
import udemyLogo from '../images/udemy-logo-opt.png';
import anbLogo from '../images/anb-logo-opt.png';
import mptcCert from '../certificate/2-Mr. Heang Denis.pdf';
import scientificCert from '../certificate/Heang Denis Scientific day Certificate.pdf';
import anbCert from '../certificate/Certificate of Completion_Heang DENIS_ANBPTMD12024014.pdf';
import udemyCert from '../certificate/Udemy Heang Denis Certificate.pdf';
import {
  extractListItems,
  getSections,
  notesIn,
  plainText,
  resolveAsset,
} from '../lib/vault';

/**
 * Fallback timeline data. The live source of truth is /denis_portfolio/timeline.
 */
const baseTimeline = [
  {
    type: 'Experience',
    title: 'Data Analyst & Web Developer Intern',
    institution: 'Ministry of Post and Telecommunications (MPTC)',
    logo: mptcLogo,
    logoBg: 'rgba(255, 255, 255, 0.05)',
    year: 'July – October 2026',
    metrics: '3,700 Students & 369 Teachers • SII / DSI / LEI Composite Indices',
    tech: 'Python, Pandas, RegEx, React, Vite, PostgreSQL, SQL, Recharts, Tailwind CSS, Power BI',
    desc: 'Conducted end-to-end cleaning and transformation of Google Forms survey data from 369 teachers and 3,700 students across Community Tech Centers (CTCs) using Python and RegEx. Built a bilingual Khmer/English analytics platform (React, Vite, Recharts, PostgreSQL) with dual teacher and student portals, SQL-level filters for school, grade, gender and age band, and three 0–100 composite indices — Student Impact, Digital Skills and Learning Experience — computed at query time from a 39-item Likert survey. Added risk, device-access and qualitative-feedback views, plus Power BI dashboards for leadership budget and infrastructure decisions. Also performed data entry to compile, audit, and organize all 2026 Bac II national examination results for CTC students.',
    highlights: [
      'Cleaned and normalized Google Forms responses from 369 teachers and 3,700 students in Python and RegEx, mapping Khmer answer labels onto a consistent 0 / 0.5 / 1 scoring scale.',
      'Built bilingual teacher and student analyst portals in React, Vite, Recharts and Tailwind CSS, with a Khmer/English language toggle and mobile-responsive layouts.',
      'Computed the Student Impact (SII), Digital Skills (DSI) and Learning Experience (LEI) indices inside PostgreSQL at request time, using equal weighting across the survey’s index items.',
      'Applied school, grade, gender and age-band filters inside SQL so every KPI, chart and theme query on a page describes the same cohort.',
      'Added risk, device-access and qualitative-feedback views, including theme rankings by distinct students rather than raw occurrences.',
      'Produced Power BI dashboards for MPTC leadership to review budget allocation, infrastructure and CTC timetable utilization.',
    ],
    details: 'Every dashboard figure is calculated from PostgreSQL at request time; no KPI value is hard-coded in the frontend. The three indices share one formula: each student’s index is 100 × the mean of their item scores (1.00 yes, 0.50 no change, 0.00 no), and the cohort index is the mean of student indices so every student counts once. SII draws on 10 impact items, DSI on 10 capability items, and LEI on 13 items across infrastructure, teacher support, engagement and practical learning. Items excluded from the indices — perceived value and policy awareness — are reported separately, and risk items use inverted banding. Filter values are OR-ed within a filter and AND-ed across filters, and results are rounded to one decimal at the API boundary.',
    url: 'https://ctc-teacher-student-analyst-web.vercel.app/',
    linkText: 'Explore Live Analytics Platform',
    certUrl: mptcCert,
    certLabel: 'View MPTC Certificate',
    reports: [
      { label: 'Summary Report', url: '/mptc-summary-report.pdf' },
      { label: 'Detailed Report', url: '/mptc-detailed-report.pdf' },
      { label: 'Presentation Slide', url: '/HEANG_Denis_Slide_Final.pdf' },
      { label: 'Thesis Report', url: '/HEANG_Denis_Thesis_Report_2026.pdf' },
    ],
  },
  {
    type: 'Experience',
    title: 'Project Showcase — AI Educational Chatbot',
    institution: 'Scientific Day Phnom Penh',
    logo: scientificLogo,
    logoBg: '#ffffff',
    year: '5–6 June 2025',
    metrics: '4-Person Team Led • Bilingual Khmer/English RAG • OCR + Speech',
    tech: 'Python, Flask, Node.js, Express.js, PostgreSQL, LangChain, ChromaDB, OpenAI GPT, Google Cloud Vision',
    desc: 'Served as Team Lead for a 4-member engineering team and built a bilingual Khmer/English teaching agent for literature and general-knowledge questions. Architected the full stack — Express.js, PostgreSQL, and a Flask RAG API — with a LangChain tool-calling agent that streams GPT answers grounded in a ChromaDB corpus using multilingual E5 embeddings. Added Google Cloud Vision Khmer OCR and speech-to-text so students can ask by photo or voice, plus secure authentication, ChatGPT-style sessions, guest limits, and a grade-indexed PDF course library.',
    highlights: [
      'Led a 4-member engineering team and owned the full-stack architecture: an Express.js server, a PostgreSQL schema, and a Flask retrieval API.',
      'Built a LangChain tool-calling agent that streams GPT responses grounded in a ChromaDB corpus embedded with intfloat/multilingual-e5-base.',
      'Retrieved the top three passages by cosine similarity and trimmed chat history to the last three turns to keep the context window bounded.',
      'Added Google Cloud Vision document_text_detection OCR with a Khmer language hint and a km-KH speech-to-text endpoint so students can ask by photo or voice.',
      'Implemented bcrypt password hashing, parameterized SQL, input sanitization, sameSite: strict session cookies, and a 10-message guest quota.',
      'Built an admin flow for uploading PDFs and covers into a grade-indexed course library.',
    ],
    details: 'Documents are embedded with intfloat/multilingual-e5-base using the model’s query: and passage: prefixes, normalized, and stored in a cosine-distance HNSW collection. Each turn, the agent calls a query-documents tool to fetch the three most similar passages before streaming a grounded answer. The Express and PostgreSQL layer manages accounts, ChatGPT-style sessions, guest limits and the grade-indexed PDF library, while the Flask API handles retrieval, OCR and speech-to-text.',
    url: 'https://github.com/heangdeniss/AiEducationChatbot',
    linkText: 'View Project Repository',
    certUrl: scientificCert,
    certLabel: 'View Certificate',
  },
  {
    type: 'Education',
    title: 'Engineering Degree in Data Science',
    institution: 'Institute of Technology of Cambodia (ITC)',
    logo: itcLogo,
    logoBg: '#ffffff',
    year: 'Expected Graduation: 2027',
    metrics: '5-Year Engineering Track • Data Structures & AI Specialization',
    tech: 'Algorithms, ML, PGM, Probability & Statistics, Linear Algebra',
    desc: 'Rigorous engineering coursework: Data Structures & Algorithms, Advanced Machine Learning, Database Management Systems, Linear Algebra, Probability & Statistics, and Deep Learning.',
    url: null,
  },
  {
    type: 'Education',
    title: 'Advanced English Language Program',
    institution: 'Australian Centre for Education (ACE)',
    logo: aceLogo,
    logoBg: '#ffffff',
    year: 'September 2026 – Present',
    metrics: 'Professional Working Proficiency (B2+)',
    tech: 'Academic Writing, Technical Documentation, Executive Presentation',
    desc: 'Advanced English language coursework focusing on technical documentation, professional communication, academic research, and stakeholder presentations.',
    url: null,
  },
  {
    type: 'Education',
    title: 'Full Stack Web Development Bootcamp',
    institution: 'Udemy',
    logo: udemyLogo,
    logoBg: '#ffffff',
    year: '2025',
    metrics: 'Full-Stack Architecture & API Design',
    tech: 'React, Node.js, REST APIs, PostgreSQL, Modern Web Systems',
    desc: 'Comprehensive training in full-stack software development, RESTful API architecture, modern frontend frameworks, and relational database management.',
    url: null,
    certUrl: udemyCert,
    certLabel: 'View Udemy Certificate',
  },
  {
    type: 'Education',
    title: 'Data Visualization Hackathon',
    institution: 'Above and Beyond School',
    logo: anbLogo,
    logoBg: '#ffffff',
    year: '2025',
    metrics: 'Competitive EDA & Visual Analytics Under Tight Deadlines',
    tech: 'Python, Matplotlib, Seaborn, Feature Engineering',
    desc: 'Executed end-to-end data cleaning, preprocessing, exploratory data analysis (EDA), and data visualization using Python under competitive hackathon timelines.',
    url: null,
    certUrl: anbCert,
    certLabel: 'View Certificate of Completion',
  },
];

const baseByTitle = new Map(baseTimeline.map((item) => [item.title, item]));

function timelineFromNote(note) {
  const base =
    baseByTitle.get(note.data.title) ||
    baseTimeline[Number(note.data.order) - 1] ||
    {};
  const cert = resolveAsset(note.data.cert || note.data.certUrl);
  const sections = getSections(note.body);
  const highlights = extractListItems(sections.highlights);

  return {
    ...base,
    ...note.data,
    type: note.data.type || base.type || 'Experience',
    title: note.data.title || base.title || note.title,
    institution: note.data.institution || base.institution || '',
    logo: resolveAsset(note.data.logo) || base.logo || null,
    logoBg: note.data.logoBg || base.logoBg || 'rgba(255, 255, 255, 0.05)',
    year: note.data.year || base.year || '',
    metrics: note.data.metrics || base.metrics || '',
    tech: note.data.tech || base.tech || '',
    desc: plainText(sections.summary || note.body) || base.desc || '',
    highlights: highlights.length ? highlights : base.highlights || [],
    details: plainText(sections.details) || base.details || '',
    url: note.data.url || base.url || null,
    linkText: note.data.linkText || base.linkText || '',
    certUrl: cert || base.certUrl || null,
    certLabel: note.data.certLabel || base.certLabel || '',
  };
}

const vaultTimeline = notesIn('timeline');

export const timelineData = vaultTimeline.length
  ? vaultTimeline.map(timelineFromNote)
  : baseTimeline;
