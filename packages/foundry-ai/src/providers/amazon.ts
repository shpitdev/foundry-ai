import type { AmazonModelId } from '../models/amazon-models.js';
import type { FoundryConfig } from '../types.js';
import {
  createOpenWeightResponses,
  type OpenWeightResponsesProvider,
} from './open-weight-responses.js';

export type FoundryAmazonProvider = OpenWeightResponsesProvider<AmazonModelId>;

export function createFoundryAmazon(config: FoundryConfig): FoundryAmazonProvider {
  return createOpenWeightResponses(config, 'amazon', 'createFoundryAmazon');
}
