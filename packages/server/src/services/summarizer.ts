import { aiRouterService } from './ai/router.js';

export interface FullSummaryResponse {
  tldr: string;
  problem: string;
  solution: string;
  contributions: string[];
  results: string[];
  limitations: string[];
  futureWork: string[];
}

export interface SectionSummaryInput {
  heading: string;
  content: string;
}

export interface SectionSummaryResponse {
  heading: string;
  summary: string;
}

export interface InsightsResponse {
  findings: string[];
  contributions: string[];
  gaps: string[];
  applications: string[];
}

export const summarizerService = {
  async generateFullSummary(title: string, abstract: string, fullText: string): Promise<FullSummaryResponse> {
    const systemPrompt = `You are a high-caliber research paper summarizer.
Your goal is to parse the academic text and return a structured JSON object containing:
- tldr: A concise 1-2 sentence high-level summary.
- problem: The core problem or question the paper is addressing.
- solution: The proposed method, architecture, or solution.
- contributions: An array of key contributions.
- results: An array of experimental or analytical results.
- limitations: An array of limitations or constraints discussed in the work.
- futureWork: An array of future directions proposed.

Return ONLY a valid JSON object matching this schema:
{
  "tldr": "string",
  "problem": "string",
  "solution": "string",
  "contributions": ["string"],
  "results": ["string"],
  "limitations": ["string"],
  "futureWork": ["string"]
}`;

    const prompt = `Title: ${title}
Abstract: ${abstract}
Full Text (or excerpt):
${fullText.slice(0, 30000)} // Limiting text to stay within context windows

Analyze the paper and return the JSON summary.`;

    return aiRouterService.generateJsonCompletion<FullSummaryResponse>(prompt, systemPrompt);
  },

  async generateSectionSummaries(sections: SectionSummaryInput[]): Promise<SectionSummaryResponse[]> {
    if (sections.length === 0) return [];

    const systemPrompt = `You are an expert scientific editor.
Given a list of sections from a research paper, summarize the core details of each section.
Return a JSON object containing a "summaries" key which is an array of section summaries:
{
  "summaries": [
    {
      "heading": "Section Heading",
      "summary": "AI summary of the section"
    }
  ]
}`;

    // Format section input for the prompt
    const formattedSections = sections.map((s, idx) => `Section ${idx + 1}: ${s.heading}\nContent:\n${s.content.slice(0, 4000)}`).join('\n\n');

    const prompt = `Please summarize the following sections:
${formattedSections}`;

    const response = await aiRouterService.generateJsonCompletion<{ summaries: SectionSummaryResponse[] }>(
      prompt,
      systemPrompt
    );
    return response.summaries;
  },

  async generateInsights(title: string, abstract: string, fullText: string): Promise<InsightsResponse> {
    const systemPrompt = `You are an expert research analyst.
Examine this paper and extract deep insights.
Return a JSON object containing:
- findings: An array of major scientific/technical findings.
- contributions: An array of novel methodology/theoretical contributions.
- gaps: An array of research gaps or missing details in the paper.
- applications: An array of practical or industrial applications for this work.

Schema:
{
  "findings": ["string"],
  "contributions": ["string"],
  "gaps": ["string"],
  "applications": ["string"]
}`;

    const prompt = `Title: ${title}
Abstract: ${abstract}
Full Text:
${fullText.slice(0, 30000)}

Please analyze the paper and return the JSON insights.`;

    return aiRouterService.generateJsonCompletion<InsightsResponse>(prompt, systemPrompt);
  },
};