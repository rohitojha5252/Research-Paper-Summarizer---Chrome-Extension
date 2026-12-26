/** Application-wide constants */

export const APP_NAME = 'Research Paper Summarizer';

/** Supported paper source URL patterns */
export const SOURCE_PATTERNS: Record<string, RegExp> = {
  arxiv: /^https?:\/\/(www\.)?arxiv\.org\/(abs|pdf|html)\//,
  ieee: /^https?:\/\/ieeexplore\.ieee\.org\/document\//,
  acm: /^https?:\/\/dl\.acm\.org\/doi\//,
  springer: /^https?:\/\/link\.springer\.com\/(article|chapter)\//,
  elsevier: /^https?:\/\/www\.sciencedirect\.com\/science\/article\//,
  researchgate: /^https?:\/\/www\.researchgate\.net\/publication\//,
};

/** Check if a URL is a PDF */
export const isPdfUrl = (url: string): boolean => {
  return url.toLowerCase().endsWith('.pdf') ||
         url.includes('/pdf/') ||
         url.includes('type=pdf');
};

/** Default server URL */
export const DEFAULT_SERVER_URL = 'http://localhost:3001';

/** API endpoints */
export const API_ENDPOINTS = {
  summarize: '/api/summarize',
  summarizeSections: '/api/summarize/sections',
  insights: '/api/insights',
  citations: '/api/citations',
  chatInit: '/api/chat/init',
  chatQuery: '/api/chat/query',
  papers: '/api/papers',
  notes: '/api/notes',
} as const;

/** Chrome storage keys */
export const STORAGE_KEYS = {
  settings: 'rps_settings',
  papers: 'rps_papers',
  notes: 'rps_notes',
  recentSummaries: 'rps_recent_summaries',
  chatSessions: 'rps_chat_sessions',
} as const;

/** Maximum items to store in recent summaries */
export const MAX_RECENT_SUMMARIES = 50;

/** Citation format labels */
export const CITATION_FORMAT_LABELS: Record<string, string> = {
  apa: 'APA',
  mla: 'MLA',
  ieee: 'IEEE',
  bibtex: 'BibTeX',
};
