import { chunkText } from '../lib/chunker.js';
import { generateEmbedding } from '../lib/embeddings.js';
import { vectorStore } from '../lib/vector-store.js';
import { aiRouterService } from './ai/router.js';

export const ragService = {
  async indexPaper(paperId: string, fullText: string): Promise<number> {
    if (vectorStore.hasPaper(paperId)) {
      console.log(`[RAG Service] Paper ${paperId} is already indexed.`);
      return 0; // Already indexed
    }

    const chunks = chunkText(fullText, 250, 50);
    if (chunks.length === 0) {
      throw new Error('Paper text is empty or could not be chunked.');
    }

    console.log(`[RAG Service] Generating embeddings for ${chunks.length} chunks...`);

    // Generate embeddings in parallel batches to avoid overloading the API
    const batchSize = 10;
    const docs: { chunkId: string; text: string; vector: number[] }[] = [];

    for (let i = 0; i < chunks.length; i += batchSize) {
      const batch = chunks.slice(i, i + batchSize);
      const batchPromises = batch.map(async (chunk) => {
        const vector = await generateEmbedding(chunk.text);
        return {
          chunkId: chunk.id,
          text: chunk.text,
          vector,
        };
      });

      const batchResults = await Promise.all(batchPromises);
      docs.push(...batchResults);
    }

    vectorStore.initialize(paperId, docs);
    return chunks.length;
  },

  async queryPaper(
    paperId: string,
    question: string,
    fullTextFallback?: string
  ): Promise<{ answer: string; sources: { text: string; score: number }[] }> {
    // If not in vector store and fallback text is provided, index it on the fly
    if (!vectorStore.hasPaper(paperId)) {
      if (fullTextFallback) {
        console.log(`[RAG Service] Paper ${paperId} not found in vector store. Indexing on the fly...`);
        await this.indexPaper(paperId, fullTextFallback);
      } else {
        throw new Error('Paper is not indexed and no fallback text was provided.');
      }
    }

    // 1. Generate query embedding
    const queryVector = await generateEmbedding(question);

    // 2. Perform vector search
    const matchedChunks = vectorStore.similaritySearch(paperId, queryVector, 4);

    // 3. Assemble prompt context
    const context = matchedChunks
      .map((chunk, idx) => `[Source ${idx + 1}]:\n${chunk.text}`)
      .join('\n\n');

    const systemPrompt = `You are an expert academic research assistant.
You are tasked with answering questions about a research paper based on the provided text sections.
Answer the user's question clearly, objectively, and thoroughly.

Use the provided source sections under context to ground your answer.
Cite the sources in your answer using [Source 1], [Source 2], etc. where appropriate.
If the answer cannot be found in the provided context, state that, but use any context provided as best as possible.`;

    const prompt = `Context:
${context}

Question:
${question}

Answer:`;

    // 4. Call AI model
    const answer = await aiRouterService.generateCompletion(prompt, systemPrompt);

    return {
      answer,
      sources: matchedChunks.map((chunk) => ({ text: chunk.text, score: chunk.score })),
    };
  },
};