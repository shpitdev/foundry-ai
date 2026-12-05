import type { ModelDefinition } from '../types.js';
import { catalogModelIds, createProviderModelCatalog } from './metadata.js';

const NVIDIA_MODEL_DEFINITIONS = {
  'nemotron-3-ultra-550b': {
    rid: 'ri.language-model-service..language-model.nemotron-3-ultra-550b-a55b-nvfp4',
    modelIdentifier: 'NEMOTRON_3_ULTRA_550B_A55B_NVFP4',
    displayName: 'NVIDIA Nemotron 3 Ultra 550B A55B NVFP4',
    lifecycle: 'experimental',
    inputTypes: ['GENERIC_CHAT_COMPLETION'],
    trainingCutoffDate: '2026-05-01T00:00:00Z',
    performance: {
      cost: 'MEDIUM',
      modelClass: 'REASONING',
      speed: 'MEDIUM',
    },
    externalUrl: 'https://build.nvidia.com/nvidia/nemotron-3-ultra-550b-a55b/modelcard',
    modelCreator: 'NVIDIA',
  },
} as const satisfies Record<string, ModelDefinition>;

export const NVIDIA_MODELS = createProviderModelCatalog('nvidia', NVIDIA_MODEL_DEFINITIONS);
export type KnownNvidiaModelId = keyof typeof NVIDIA_MODELS;
export type NvidiaModelId = KnownNvidiaModelId | (string & Record<never, never>);
export const NVIDIA_MODEL_IDS = catalogModelIds(NVIDIA_MODELS);
