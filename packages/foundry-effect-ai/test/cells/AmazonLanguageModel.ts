import { expect } from '@effect/vitest';
import type * as Response from 'effect/ai/Response';
import * as AmazonLanguageModel from '../../src/AmazonLanguageModel.ts';
import { languageCells } from '../capabilities.ts';

function expectReplay(parts: ReadonlyArray<Response.AnyPart>): void {
  const call = parts.find((part) => part.type === 'tool-call');
  expect(call?.metadata[AmazonLanguageModel.providerName]).toMatchObject({
    itemId: expect.any(String),
    arguments: expect.any(String),
  });
}

export const cellsFor = (model: string) =>
  languageCells({ model: () => AmazonLanguageModel.model(model), replay: expectReplay });
export const cells = cellsFor('ergo-1.0');
