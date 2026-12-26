// ============================================================
// Core Types for Research Paper Summarizer
// ============================================================

/** Supported paper source platforms */
export type PaperSource =
  | 'arxiv'
  | 'ieee'
  | 'acm'
  | 'springer'
  | 'elsevier'
  | 'researchgate'
  | 'pdf';

/** Raw extracted paper data from content scripts */
export interface ExtractedPaper {
  source: PaperSource;
  url: string;
  title: string;
  authors: string[];
  abstract: string;
  sections: PaperSection[];
  fullText: string;
  doi?: string;
  year?: string;
  journal?: string;
  keywords?: string[];
}

/** A single section of a paper */
export interface PaperSection {
  heading: string;
  content: string;
}

// ============================================================
// Summary Types
// ============================================================

/** Full AI-generated summary of a paper */
export interface PaperSummary {
  tldr: string;
  problem: string; // The core problem or question the paper is addressing
  solution: string; // The proposed method, architecture, or solution
  contributions: string[]; // Key contributions
  results: string[]; // Experimental or analytical results
  limitations: string[]; // Limitations or constraints discussed in the work
  futureWork: string[]; // Future directions proposed
}

/** Section-wise summary */
export interface SectionSummary {
  heading: string;
  summary: string;
}

/** Key insights extracted from a paper */
export interface KeyInsights {
  findings: string[];
  contributions: string[];
  gaps: string[];
  applications: string[];
}

// ============================================================
// Citation Types
// ============================================================

export type CitationFormat = 'apa' | 'mla' | 'ieee' | 'bibtex';

export interface Citations {
  apa: string;
  mla: string;
  ieee: string;
  bibtex: string;
}

// ============================================================
// Chat / RAG Types
// ============================================================

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: { text: string; score: number }[];
  createdAt?: string;
}

// ============================================================
// Storage Types
// ============================================================

export interface BookmarkedPaper {
  id: string; // UUID from server or hashed URL
  title: string;
  authors: string[];
  source: PaperSource;
  url: string;
  year?: string;
  journal?: string;
  createdAt: string;
}

export interface Note {
  id: string;
  paperId: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface AppSettings {
  serverUrl: string;
  aiProvider: 'openai' | 'gemini';
  theme: 'light' | 'dark' | 'system';
}

// ============================================================
// UI/State Types
// ============================================================

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

export interface AsyncState<T> {
  data: T | null;
  loading: LoadingState;
  error: string | null;
}