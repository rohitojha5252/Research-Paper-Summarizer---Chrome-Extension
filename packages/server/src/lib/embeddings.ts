import { aiRouterService } from '../services/ai/router.js';

export async function generateEmbedding(text: string): Promise<number[]> {
  try {
    return await aiRouterService.generateEmbedding(text);
  } catch (error) {
    console.error('Failed to generate embedding:', error);
    throw error;
  }
}
