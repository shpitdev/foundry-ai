import { tool, type Tool } from 'ai';
import { z } from 'zod';
import { requireEnv } from '../base/config.js';

export function exaSearch(options: {
  numResults: number;
  maxCharacters: number;
}): Tool<{ query: string }, unknown> {
  const apiKey = requireEnv('EXA_API_KEY');
  return tool({
    description: 'Search the web for current information and return sources with excerpts.',
    inputSchema: z.object({ query: z.string().min(1).max(500) }),
    execute: async ({ query }, { abortSignal }) => {
      const response = await fetch('https://api.exa.ai/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey },
        body: JSON.stringify({
          query,
          type: 'auto',
          numResults: options.numResults,
          contents: { text: { maxCharacters: options.maxCharacters }, livecrawl: 'fallback' },
        }),
        signal: abortSignal,
      });
      if (!response.ok) {
        throw new Error(`Exa search failed (HTTP ${response.status})`);
      }
      const data: unknown = await response.json();
      return data;
    },
  });
}
