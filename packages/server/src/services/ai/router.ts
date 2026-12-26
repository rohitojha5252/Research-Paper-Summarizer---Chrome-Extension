import { openaiService } from './openai.js';
import { geminiService } from './gemini.js';

export type AIProvider = 'openai' | 'gemini';

export const getAIProvider = (): AIProvider => {
  const provider = process.env.AI_PROVIDER || 'openai';
  if (provider === 'gemini') {
    return 'gemini';
  }
  return 'openai';
};

export const aiRouterService = {
  async generateCompletion(prompt: string, systemPrompt?: string): Promise<string> {
    const provider = getAIProvider();
    if (provider === 'gemini') {
      return geminiService.generateCompletion(prompt, systemPrompt);
    }
    return openaiService.generateCompletion(prompt, systemPrompt);
  },

  async generateJsonCompletion<T>(prompt: string, systemPrompt?: string): Promise<T> {
    const provider = getAIProvider();
    if (provider === 'gemini') {
      return geminiService.generateJsonCompletion<T>(prompt, systemPrompt);
    }
    return openaiService.generateJsonCompletion<T>(prompt, systemPrompt);
  },

  async generateEmbedding(text: string): Promise<number[]> {
    const provider = getAIProvider();
    if (provider === 'gemini') {
      return geminiService.generateEmbedding(text);
    }
    return openaiService.generateEmbedding(text);
  },
};
