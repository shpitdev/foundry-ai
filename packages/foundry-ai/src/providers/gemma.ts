import type { GemmaModelId } from '../models/gemma-models.js';
import type { FoundryConfig } from '../types.js';
import {
  createOpenWeightResponses,
  type OpenWeightResponsesProvider,
} from './open-weight-responses.js';

export type FoundryGemmaProvider = OpenWeightResponsesProvider<GemmaModelId>;

export function createFoundryGemma(config: FoundryConfig): FoundryGemmaProvider {
  return createOpenWeightResponses(config, 'gemma', 'createFoundryGemma');
}
