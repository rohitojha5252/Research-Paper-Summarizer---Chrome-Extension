import type { ExtractedPaper, PaperSource } from '@/types';
import { SOURCE_PATTERNS, isPdfUrl } from '@/lib/constants';
import { extractArxiv } from './arxiv';
import { extractIeee } from './ieee';
import { extractAcm } from './acm';
import { extractSpringer } from './springer';
import { extractElsevier } from './elsevier';
import { extractResearchGate } from './researchgate';
import { extractPdf } from './pdf';

/**
 * Detects the paper source from the current URL and routes
 * to the appropriate extractor.
 */

/** Map of source to extractor function */
const extractors: Record<PaperSource, () => ExtractedPaper | Promise<ExtractedPaper>> = {
  arxiv: extractArxiv,
  ieee: extractIeee,
  acm: extractAcm,
  springer: extractSpringer,
  elsevier: extractElsevier,
  researchgate: extractResearchGate,
  pdf: extractPdf,
};

/** Detect the paper source from the current page URL */
export function detectSource(url: string): PaperSource | null {
  for (const [source, pattern] of Object.entries(SOURCE_PATTERNS)) {
    if (pattern.test(url)) {
      return source as PaperSource;
    }
  }
  // Check for PDF files
  if (isPdfUrl(url)) {
    return 'pdf';
  }
  return null;
}

/** Extract paper data from the current page */
export async function extractPaperData(): Promise<ExtractedPaper | null> {
  const url = window.location.href;
  const source = detectSource(url);

  if (!source) {
    return null;
  }

  try {
    const extractor = extractors[source];
    const paper = await extractor();
    return paper;
  } catch (error) {
    console.error(`[RPS] Error extracting from ${source}:`, error);
    return null;
  }
}

/** Check if the current page is a supported paper page */
export function isSupportedPage(): boolean {
  return detectSource(window.location.href) !== null;
}
