import type { OpenAILanguageModelResponsesOptions } from '@ai-sdk/openai';
import { streamText } from 'ai';
import { logError, logValue } from '../base/logger.js';
import { createLanguageModel } from '../base/model.js';
import { anthropicOptions } from './anthropic-options.js';

const { model, modelId, provider } = createLanguageModel();
const prompt =
  'Compare the tradeoffs of routing LLM calls through a corporate proxy versus calling provider APIs directly. Keep it to three bullet points.';
type ExampleProviderOptions = NonNullable<Parameters<typeof streamText>[0]['providerOptions']>;

const providerOptions = exampleProviderOptions();

function exampleProviderOptions(): ExampleProviderOptions {
  if (provider === 'openai') {
    return { openai: { textVerbosity: 'low' } satisfies OpenAILanguageModelResponsesOptions };
  }
  if (provider === 'anthropic') {
    return { anthropic: anthropicOptions(modelId) };
  }
  return {};
}

const result = streamText({
  model,
  prompt,
  providerOptions,
  onEnd({ text, finishReason, usage }) {
    logValue({ type: 'finish', finishReason, usage });
    logValue({ type: 'final-text', text });
  },
  onError({ error }) {
    logError({ type: 'error', error });
  },
});

console.log(`provider: ${provider}`);
console.log(`model: ${modelId}`);
logValue({ type: 'provider-options', providerOptions });

// Stream text to stdout
for await (const chunk of result.textStream) {
  process.stdout.write(chunk);
}
