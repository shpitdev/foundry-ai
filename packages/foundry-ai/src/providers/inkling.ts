import type { InklingModelId } from '../models/inkling-models.js';
import type { FoundryConfig } from '../types.js';
import {
  createOpenWeightResponses,
  type OpenWeightResponsesProvider,
} from './open-weight-responses.js';

export type FoundryInklingProvider = OpenWeightResponsesProvider<InklingModelId>;

export function createFoundryInkling(config: FoundryConfig): FoundryInklingProvider {
  return createOpenWeightResponses(config, 'inkling', 'createFoundryInkling');
}
