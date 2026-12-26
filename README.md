# Research Paper Summarizer

An AI-powered Chrome Extension that helps researchers, students, and academics understand research papers faster. Automatically extract, summarize, analyze, and interact with academic papers using **OpenAI GPT-4o** or **Google Gemini**.

## Features

- **AI-Powered Summarization:** Generate concise and detailed summaries of research papers.
- **Multi-Source Support:** Extract papers from popular academic platforms.
- **Section-Wise Analysis:** Understand abstracts, methodologies, results, and conclusions.
- **Chat with Paper:** Ask questions and get context-aware answers using RAG.
- **Citation Generator:** Generate academic citations.
- **Custom Notes:** Save personal research notes.
- **Research Dashboard:** Manage saved papers, summaries, notes, and history.
- **Multiple AI Providers:** Switch between OpenAI and Google Gemini.

## Supported Sources

- arXiv
- IEEE Xplore
- ACM Digital Library
- Springer
- Elsevier (ScienceDirect)
- ResearchGate
- Local and browser PDF files

## System Architecture

The project consists of two major components:

### 1. Chrome Extension
Built with React, TypeScript, and Chrome Extension Manifest V3.

- **Popup:** Quick access to summaries, notes, citations, and AI chat.
- **Dashboard:** Centralized research management interface.
- **Content Scripts:** Extract metadata and paper content from supported websites.
- **Background Service Worker:** Handles communication, storage, and PDF processing.

### 2. Backend API
Built using Node.js and Express.

- **Database:** SQLite with Prisma ORM.
- **AI Router:** Supports OpenAI GPT-4o and Google Gemini.
- **RAG Pipeline:** Text chunking, embeddings, and cosine similarity search.
- **API Layer:** Handles summarization, paper processing, and AI conversations.

## 📁 Project Structure

```text
extension/
├── packages/
│   ├── extension/
│   │   └── React + TypeScript + Vite
│   └── server/
│       └── Node.js + Express + Prisma + SQLite
├── package.json
└── README.md
```

## ⚙️ Tech Stack

| Component | Technology |
|---|---|
| Frontend | React, TypeScript |
| Build Tool | Vite |
| Browser Extension | Chrome Manifest V3 |
| Backend | Node.js, Express |
| ORM | Prisma |
| Database | SQLite |
| AI Providers | OpenAI GPT-4o, Google Gemini |
| Retrieval | RAG, Embeddings, Cosine Similarity |

## 🚀 Setup & Installation

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Google Chrome

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd extension
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create the required `.env` files using the provided example environment files.

Add your API credentials:

- OpenAI API Key
- Google Gemini API Key

Never commit API keys or sensitive credentials to GitHub.

### 4. Start the Backend

Follow the backend package scripts and Prisma setup instructions.

### 5. Start the Chrome Extension

Run the extension development or build script from the appropriate workspace package.

### 6. Load Extension in Chrome

1. Open `chrome://extensions/`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select the generated extension build directory.

## 🔐 Security

- Keep API keys in environment variables.
- Never expose secret credentials in frontend code.
- Keep `.env` files out of version control.
- Validate incoming API requests.

## 🎯 Project Goal

To simplify academic research by combining AI-powered summarization, semantic search, and interactive paper analysis into one convenient browser extension.

---

**Built for researchers, students, and lifelong learners.**<truncated 993 bytes>
