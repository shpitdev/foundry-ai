import { expect } from '@effect/vitest';
import type * as Response from 'effect/ai/Response';
import * as InklingLanguageModel from '../../src/InklingLanguageModel.ts';
import { languageCells } from '../capabilities.ts';

function expectReplay(parts: ReadonlyArray<Response.AnyPart>): void {
  const call = parts.find((part) => part.type === 'tool-call');
  expect(call?.metadata[InklingLanguageModel.providerName]).toMatchObject({
    itemId: expect.any(String),
    arguments: expect.any(String),
  });
}

export const cellsFor = (model: string) =>
  languageCells({ model: () => InklingLanguageModel.model(model), replay: expectReplay });
export const cells = cellsFor('inkling-2-mini');
