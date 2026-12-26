interface VectorDoc {
  chunkId: string;
  text: string;
  vector: number[];
}

// In-memory mapping of paperId -> Array of VectorDocs
const storeMap = new Map<string, VectorDoc[]>();

function dotProduct(v1: number[], v2: number[]): number {
  let dot = 0;
  const len = Math.min(v1.length, v2.length);
  for (let i = 0; i < len; i++) {
    dot += v1[i] * v2[i];
  }
  return dot;
}

function magnitude(v: number[]): number {
  let sum = 0;
  for (let i = 0; i < v.length; i++) {
    sum += v[i] * v[i];
  }
  return Math.sqrt(sum);
}

function cosineSimilarity(v1: number[], v2: number[]): number {
  const mag1 = magnitude(v1);
  const mag2 = magnitude(v2);
  if (mag1 === 0 || mag2 === 0) return 0;
  return dotProduct(v1, v2) / (mag1 * mag2);
}

export const vectorStore = {
  initialize(paperId: string, docs: { chunkId: string; text: string; vector: number[] }[]) {
    storeMap.set(paperId, docs);
    console.log(`[Vector Store] Initialized vector store for paper ${paperId} with ${docs.length} chunks`);
  },

  hasPaper(paperId: string): boolean {
    return storeMap.has(paperId);
  },

  similaritySearch(
    paperId: string,
    queryVector: number[],
    k = 4
  ): { text: string; score: number; chunkId: string }[] {
    const docs = storeMap.get(paperId);
    if (!docs || docs.length === 0) {
      console.warn(`[Vector Store] No vector store found for paper ${paperId}`);
      return [];
    }

    const results = docs.map((doc) => {
      const score = cosineSimilarity(queryVector, doc.vector);
      return {
        chunkId: doc.chunkId,
        text: doc.text,
        score,
      };
    });

    // Sort by score descending and return top K
    return results.sort((a, b) => b.score - a.score).slice(0, k);
  },

  clear(paperId: string) {
    storeMap.delete(paperId);
    console.log(`[Vector Store] Cleared vector store for paper ${paperId}`);
  },
};
