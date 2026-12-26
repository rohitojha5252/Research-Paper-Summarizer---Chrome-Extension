import { GoogleGenerativeAI } from '@google/generative-ai';

let geminiClient: GoogleGenerativeAI | null = null;

const getGeminiClient = () => {
  if (!geminiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey.includes('your-gemini-api-key-here')) {
      throw new Error('GEMINI_API_KEY is not configured or holds default placeholder value.');
    }
    geminiClient = new GoogleGenerativeAI(apiKey);
  }
  return geminiClient;
};

export const geminiService = {
  async generateCompletion(prompt: string, systemPrompt?: string): Promise<string> {
    const client = getGeminiClient();
    const model = client.getGenerativeModel({
      model: 'gemini-1.5-pro',
      systemInstruction: systemPrompt,
    });

    const result = await model.generateContent(prompt);
    const response = result.response;
    return response.text();
  },

  async generateJsonCompletion<T>(prompt: string, systemPrompt?: string): Promise<T> {
    const client = getGeminiClient();
    const model = client.getGenerativeModel({
      model: 'gemini-1.5-pro',
      systemInstruction: systemPrompt,
      generationConfig: {
        responseMimeType: 'application/json',
      },
    });

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();
    return JSON.parse(text) as T;
  },

  async generateEmbedding(text: string): Promise<number[]> {
    const client = getGeminiClient();
    const model = client.getGenerativeModel({ model: 'text-embedding-004' });
    const result = await model.embedContent(text);
    return result.embedding.values;
  },
};
