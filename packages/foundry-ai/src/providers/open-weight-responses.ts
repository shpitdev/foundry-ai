import { createOpenAI } from '@ai-sdk/openai';
import { foundryHeaders, resolveFoundryConfig } from '../config.js';
import { wrapFoundryLanguageModel } from '../middleware.js';
import type { FoundryConfig } from '../types.js';
import {
  languageOnly,
  type OpenWeightLanguageProvider,
  resolveOpenWeightRid,
} from './open-weight-model.js';

export interface OpenWeightResponsesProvider<
  Id extends string,
> extends OpenWeightLanguageProvider<Id> {
  responses: OpenWeightLanguageProvider<Id>['languageModel'];
}

export function createOpenWeightResponses<Id extends string>(
  config: FoundryConfig,
  maker: 'gemma' | 'amazon' | 'inkling',
  factory: string,
): OpenWeightResponsesProvider<Id> {
  const resolved = resolveFoundryConfig(config, factory);
  const providerId = `foundry-${maker}`;
  const base = createOpenAI({
    name: providerId,
    baseURL: `${resolved.foundryUrl}/api/v2/llm/proxy/openai/v1`,
    apiKey: resolved.token,
    headers: foundryHeaders(resolved),
  });

  const responses = (modelId: Id) =>
    wrapFoundryLanguageModel(base.responses(resolveOpenWeightRid(maker, modelId)), {
      modelId,
      providerId,
      transformParams: ({ reasoning: _reasoning, providerOptions: _options, ...params }) => ({
        ...params,
        providerOptions: { openai: { store: false } },
      }),
    });

  return Object.assign(responses, {
    ...languageOnly,
    specificationVersion: base.specificationVersion,
    languageModel: responses,
    responses,
  });
}
