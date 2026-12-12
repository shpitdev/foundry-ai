import type { ModelDefinition } from '../types.js';
import { catalogModelIds, createProviderModelCatalog } from './metadata.js';

const ZAI_MODEL_DEFINITIONS = {
  'glm-5': {
    rid: 'ri.language-model-service..language-model.glm-5',
    modelIdentifier: 'GLM_5',
    displayName: 'Z.ai GLM-5',
    lifecycle: 'ga',
    inputTypes: ['GENERIC_CHAT_COMPLETION'],
    performance: { cost: 'LOW', modelClass: 'REASONING', speed: 'MEDIUM' },
    externalUrl: 'https://z.ai/blog/glm-5',
    modelCreator: 'Z_AI',
  },
  'glm-5.3': {
    rid: 'ri.language-model-service..language-model.glm-5-3',
    modelIdentifier: 'GLM_5_3',
    displayName: 'Z.ai GLM-5.3',
    lifecycle: 'ga',
    inputTypes: ['GENERIC_CHAT_COMPLETION'],
    performance: { cost: 'MEDIUM', modelClass: 'REASONING', speed: 'MEDIUM' },
    externalUrl: 'https://huggingface.co/zai-org/GLM-5.3',
    modelCreator: 'Z_AI',
  },
  'glm-5.4': {
    rid: 'ri.language-model-service..language-model.glm-5-4',
    modelIdentifier: 'GLM_5_4',
    displayName: 'Z.ai GLM-5.4',
    lifecycle: 'experimental',
    performance: { cost: 'LOW', modelClass: 'REASONING', speed: 'MEDIUM' },
    externalUrl: 'https://docs.z.ai/guides/llm/glm-5.4',
    modelCreator: 'Z_AI',
    inputTypes: ['GENERIC_CHAT_COMPLETION'],
  },
} as const satisfies Record<string, ModelDefinition>;

export const ZAI_MODELS = createProviderModelCatalog('zai', ZAI_MODEL_DEFINITIONS);
export type KnownZaiModelId = keyof typeof ZAI_MODELS;
export type ZaiModelId = KnownZaiModelId | (string & Record<never, never>);
export const ZAI_MODEL_IDS = catalogModelIds(ZAI_MODELS);
