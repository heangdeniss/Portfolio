---
publish: true
title: Project Showcase — AI Educational Chatbot
type: Experience
institution: Scientific Day Phnom Penh
graphLabel: Scientific Day
group: timeline
order: 2
logo: scientific-logo-opt.png
logoBg: "#ffffff"
year: 5–6 June 2025
metrics: 4-Person Team Led • Bilingual Khmer/English RAG • OCR + Speech
tech: Python, Flask, Node.js, Express.js, PostgreSQL, LangChain, ChromaDB, OpenAI GPT, Google Cloud Vision
url: https://github.com/heangdeniss/AiEducationChatbot
linkText: View Project Repository
cert: "Heang Denis Scientific day Certificate.pdf"
certLabel: View Certificate
related:
  - Profile
---

## Summary

Served as Team Lead for a 4-member engineering team and built a bilingual Khmer/English teaching agent for literature and general-knowledge questions. Architected the full stack — Express.js, PostgreSQL, and a Flask RAG API — with a LangChain tool-calling agent that streams GPT answers grounded in a ChromaDB corpus using multilingual E5 embeddings. Added Google Cloud Vision Khmer OCR and speech-to-text so students can ask by photo or voice, plus secure authentication, ChatGPT-style sessions, guest limits, and a grade-indexed PDF course library.

## Highlights

- Led a 4-member engineering team and owned the full-stack architecture: an Express.js server, a PostgreSQL schema, and a Flask retrieval API.
- Built a LangChain tool-calling agent that streams GPT responses grounded in a ChromaDB corpus embedded with intfloat/multilingual-e5-base.
- Retrieved the top three passages by cosine similarity and trimmed chat history to the last three turns to keep the context window bounded.
- Added Google Cloud Vision document_text_detection OCR with a Khmer language hint and a km-KH speech-to-text endpoint so students can ask by photo or voice.
- Implemented bcrypt password hashing, parameterized SQL, input sanitization, sameSite: strict session cookies, and a 10-message guest quota.
- Built an admin flow for uploading PDFs and covers into a grade-indexed course library.

## Details

Documents are embedded with intfloat/multilingual-e5-base using the model's query: and passage: prefixes, normalized, and stored in a cosine-distance HNSW collection. Each turn, the agent calls a query-documents tool to fetch the three most similar passages before streaming a grounded answer. The Express and PostgreSQL layer manages accounts, ChatGPT-style sessions, guest limits and the grade-indexed PDF library, while the Flask API handles retrieval, OCR and speech-to-text.
