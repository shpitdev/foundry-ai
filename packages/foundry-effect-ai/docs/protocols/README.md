# Protocol contracts

These design notes compare upstream providers and record early probes. For current behavior, see [module routes](../../README.md#modules) and [live results](../README.md). Start with the Effect contract, then read the protocol you are changing.

- [Effect provider contract](effect-provider-contract.md): what `LanguageModel.make`, `DecisionModel.make` and `EmbeddingModel.make` expect, response and stream parts, `AiError` mapping.
- [OpenAI Responses](openai-responses.md): OpenAI, xAI, Amazon, Gemma and Inkling; JSON and SSE, stateless replay with `store: false`.
- [OpenAI Decisions](openai-decisions.md): GPT-6 Luna questions and answers.
- [Anthropic Messages](anthropic-messages.md): content blocks, thinking, both structured-output modes.
- [Google Gemini](google-gemini.md): `generateContent`, SSE, thought signatures.
- [Chat Completions](openai-chat-completions.md): OpenAI, DeepSeek, NVIDIA, Qwen, Moonshot and Z.ai. Grok uses Responses only.

## Reading the references

- `packages/effect/...` and `packages/ai/...` are paths in [Effect-TS/effect at `82904fe`](https://github.com/Effect-TS/effect/tree/82904fe) (effect 4.1.4); line ranges refer to that commit.
- References to this repository and `node_modules/@ai-sdk/` describe the source at the time of the notes. File names and line numbers may have changed. See [NOTICE](../../NOTICE) for attribution.

`UNVERIFIED` means the original probe did not establish that behavior. Check the current [fixtures](../../test/fixtures) before relying on it.
