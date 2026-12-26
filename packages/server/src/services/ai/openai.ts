import { OpenAI } from 'openai';

let openaiClient: OpenAI | null = null;

const getOpenAIClient = () => {
  if (!openaiClient) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey || apiKey.includes('your-openai-api-key-here')) {
      throw new Error('OPENAI_API_KEY is not configured or holds default placeholder value.');
    }
    openaiClient = new OpenAI({ apiKey });
  }
  return openaiClient;
};

export const openaiService = {
  async generateCompletion(prompt: string, systemPrompt?: string): Promise<string> {
    const client = getOpenAIClient();
    const response = await client.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        ...(systemPrompt ? [{ role: 'system' as const, content: systemPrompt }] : []),
        { role: 'user' as const, content: prompt },
      ],
      temperature: 0.2,
    });
    return response.choices[0]?.message?.content || '';
  },

  async generateJsonCompletion<T>(prompt: string, systemPrompt?: string): Promise<T> {
    const client = getOpenAIClient();
    const response = await client.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        ...(systemPrompt ? [{ role: 'system' as const, content: systemPrompt }] : []),
        { role: 'user' as const, content: prompt },
      ],
      temperature: 0.2,
      response_format: { type: 'json_object' },
    });
    const text = response.choices[0]?.message?.content || '{}';
    return JSON.parse(text) as T;
  },

  async generateEmbedding(text: string): Promise<number[]> {
    const client = getOpenAIClient();
    const response = await client.embeddings.create({
      model: 'text-embedding-3-small',
      input: text,
    });
    return response.data[0]?.embedding || [];
  },
};
