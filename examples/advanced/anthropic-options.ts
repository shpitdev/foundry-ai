import type { AnthropicLanguageModelOptions } from '@ai-sdk/anthropic';
import { resolveModelTarget } from '@shpitdev/foundry-ai';

export function anthropicOptions(modelId: string) {
  const identifier = resolveModelTarget(modelId).metadata?.modelIdentifier;
  if (identifier == null || identifier === 'ANTHROPIC_CLAUDE_45_HAIKU') {
    return {
      thinking: { type: 'enabled', budgetTokens: 1024 },
      sendReasoning: true,
    } satisfies AnthropicLanguageModelOptions;
  }
  return {
    thinking: identifier.startsWith('ANTHROPIC_CLAUDE_46_')
      ? { type: 'adaptive' }
      : { type: 'adaptive', display: 'summarized' },
    effort: 'high',
    sendReasoning: true,
  } satisfies AnthropicLanguageModelOptions;
}
