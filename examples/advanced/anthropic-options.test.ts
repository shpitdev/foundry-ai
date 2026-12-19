import { resolveModelRid } from '@shpitdev/foundry-ai';
import { expect, it } from 'vitest';
import { anthropicOptions } from './anthropic-options.js';

it.each(['claude-haiku-5.5', 'claude-opus-5.5', 'claude-sonnet-5.5'])(
  'uses adaptive thinking rather than a token budget for %s by alias or RID',
  (alias) => {
    for (const id of [alias, resolveModelRid(alias)]) {
      expect(anthropicOptions(id).thinking).toEqual({ type: 'adaptive', display: 'summarized' });
    }
  },
);

it('keeps Haiku 4.5 on budgeted thinking and omits the display setting on Sonnet 4.6', () => {
  expect(anthropicOptions('claude-haiku-4.5').thinking).toEqual({
    type: 'enabled',
    budgetTokens: 1024,
  });
  expect(anthropicOptions('claude-sonnet-4.6').thinking).toEqual({ type: 'adaptive' });
});
