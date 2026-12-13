import type { ModelDefinition } from '../types.js';
import { catalogModelIds, createProviderModelCatalog } from './metadata.js';

const AMAZON_MODEL_DEFINITIONS = {
  'ergo-1.0': {
    rid: 'ri.language-model-service..language-model.ergo-1-0',
    modelIdentifier: 'ERGO_1_0',
    displayName: 'Ergo 1.0',
    lifecycle: 'experimental',
    trainingCutoffDate: '2026-05-01T00:00:00Z',
    performance: { cost: 'LOW', modelClass: 'REASONING', speed: 'HIGH' },
    externalUrl:
      'https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html',
    modelCreator: 'AMAZON',
    inputTypes: ['OPEN_AI_RESPONSES', 'GENERIC_CHAT_COMPLETION'],
  },
} as const satisfies Record<string, ModelDefinition>;

export const AMAZON_MODELS = createProviderModelCatalog('amazon', AMAZON_MODEL_DEFINITIONS);
export type KnownAmazonModelId = keyof typeof AMAZON_MODELS;
export type AmazonModelId = KnownAmazonModelId | (string & Record<never, never>);
export const AMAZON_MODEL_IDS = catalogModelIds(AMAZON_MODELS);
