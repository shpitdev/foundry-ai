import type { ModelDefinition } from '../types.js';
import { catalogModelIds, createProviderModelCatalog } from './metadata.js';

const INKLING_MODEL_DEFINITIONS = {
  'inkling-2-mini': {
    rid: 'ri.language-model-service..language-model.inkling-2-mini',
    modelIdentifier: 'INKLING_2_MINI',
    displayName: 'Inkling 2 Mini',
    lifecycle: 'ga',
    performance: { cost: 'LOW', modelClass: 'REASONING', speed: 'HIGH' },
    externalUrl: 'https://huggingface.co/thinkingmachines/Inkling-2-Mini',
    modelCreator: 'THINKING_MACHINES',
    inputTypes: ['OPEN_AI_RESPONSES', 'GENERIC_VISION_COMPLETION'],
  },
  'inkling-2-small': {
    rid: 'ri.language-model-service..language-model.inkling-2-small',
    modelIdentifier: 'INKLING_2_SMALL',
    displayName: 'Inkling 2 Small',
    lifecycle: 'ga',
    performance: { cost: 'MEDIUM', modelClass: 'REASONING', speed: 'MEDIUM' },
    externalUrl: 'https://huggingface.co/thinkingmachines/Inkling-2-Small',
    modelCreator: 'THINKING_MACHINES',
    inputTypes: ['OPEN_AI_RESPONSES', 'GENERIC_VISION_COMPLETION'],
  },
} as const satisfies Record<string, ModelDefinition>;

export const INKLING_MODELS = createProviderModelCatalog('inkling', INKLING_MODEL_DEFINITIONS);
export type KnownInklingModelId = keyof typeof INKLING_MODELS;
export type InklingModelId = KnownInklingModelId | (string & Record<never, never>);
export const INKLING_MODEL_IDS = catalogModelIds(INKLING_MODELS);
