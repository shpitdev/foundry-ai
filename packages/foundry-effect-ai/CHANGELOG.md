## 0.4.0 (2026-12-19)

### Features

- Use Amazon Ergo 1.0 (`ergo-1.0`) with `@shpitdev/foundry-effect-ai/AmazonLanguageModel`. It uses OpenAI Responses and requires no additional dependencies. ([#124](https://github.com/shpitdev/foundry-ai/pull/124))

### Breaking Changes

Replace these five aliases before upgrading. Confirm the replacement is available on your Foundry enrollment. ([#125](https://github.com/shpitdev/foundry-ai/pull/125))

- Foundry scheduled `gpt-5.1-codex` and `gpt-5.1-codex-mini` for retirement. Try `gpt-5.3-codex`.
- Foundry scheduled `gpt-realtime` for retirement. Try `gpt-realtime-2.1`.
- `nemotron-3-nano-30b` and `nemotron-3-super-120b` returned 404 on both routes. Try `nemotron-3-ultra-550b`.

### ❤️ Thank You

- Anand Pant @anandpant

## 0.3.0 (2026-12-12)

### Features

- Added `gpt-6.3-astra`, `inkling-2-mini`, `inkling-2-small` and `glm-5.4`. Restored `nemotron-3-nano-30b` and `nemotron-3-super-120b`. ([#121](https://github.com/shpitdev/foundry-ai/pull/121))
- Use `InklingLanguageModel` for Inkling. Use OpenAI Responses for Astra tool calls.

### Breaking Changes

Foundry marked eight models for retirement. Replace these aliases before upgrading: `gpt-4.1`, `gpt-4.1-mini`, `gpt-4.1-nano`, `gpt-5`, `gpt-5-nano`, `gpt-5-codex`, `claude-opus-4.5` and `claude-sonnet-4.5`.

### ❤️ Thank You

- Anand Pant @anandpant

## 0.2.0 (2026-12-05)

### 🚀 Features

- ⚠️  **catalog:** add GPT-5.2 Pro, GPT-5.4 Pro and Codex Auto Review; drop Nemotron 3 Super, Nano and GPT Realtime 2 ([#114](https://github.com/shpitdev/foundry-ai/pull/114))

### 🩹 Fixes

- **release:** bump packages from every commit that touches them, whatever its scope ([#117](https://github.com/shpitdev/foundry-ai/pull/117))

### ⚠️  Breaking Changes

- **catalog:** add GPT-5.2 Pro, GPT-5.4 Pro and Codex Auto Review; drop Nemotron 3 Super, Nano and GPT Realtime 2  ([#114](https://github.com/shpitdev/foundry-ai/pull/114))

### ❤️ Thank You

- Anand Pant @anandpant

## 0.1.0 (2026-11-22)

### 🚀 Features

- add Z.ai GLM providers for AI SDK and Effect ([#109](https://github.com/shpitdev/foundry-ai/pull/109))
- **effect-ai:** add DeepSeek, NVIDIA, Qwen, Moonshot and Gemma language modules ([#108](https://github.com/shpitdev/foundry-ai/pull/108))
- ⚠️  add open-weight AI SDK providers ([#107](https://github.com/shpitdev/foundry-ai/pull/107))
- **realtime:** support inline input transcription ([#105](https://github.com/shpitdev/foundry-ai/pull/105))
- **effect-ai:** OpenAiRealtime sessions over Foundry's realtime WebSocket (phase 9) ([#104](https://github.com/shpitdev/foundry-ai/pull/104))
- **catalog:** add GPT-6.2 and Gemini 4 Neon, retire Grok Build 0.1 ([#103](https://github.com/shpitdev/foundry-ai/pull/103))

### 🩹 Fixes

- **release:** drop tag backfill; tag a hand-published first version once ([#102](https://github.com/shpitdev/foundry-ai/pull/102))
- **release:** backfill missing version tags on the commit that set the version ([#101](https://github.com/shpitdev/foundry-ai/pull/101))

### ⚠️  Breaking Changes

- add open-weight AI SDK providers  ([#107](https://github.com/shpitdev/foundry-ai/pull/107))

### ❤️ Thank You

- Anand Pant @anandpant

## 0.0.1 (2026-11-20)

### 🚀 Features

- **effect-ai:** integration, catalog sweep and release readiness (phase 8) ([#99](https://github.com/shpitdev/foundry-ai/pull/99))
- **effect-ai:** GoogleLanguageModel over /google/v1 generateContent (phase 5) ([#97](https://github.com/shpitdev/foundry-ai/pull/97))
- **effect-ai:** AnthropicLanguageModel over /anthropic/v1/messages (phase 4) ([#96](https://github.com/shpitdev/foundry-ai/pull/96))
- **effect-ai:** XaiLanguageModel over /xai/v1/responses (phase 3) ([#98](https://github.com/shpitdev/foundry-ai/pull/98))
- **effect-ai:** OpenAiChatLanguageModel over /openai/v1/chat/completions (phase 7) ([#95](https://github.com/shpitdev/foundry-ai/pull/95))
- **effect-ai:** OpenAiLanguageModel over Responses and FoundryClient.sse (phase 2) ([#94](https://github.com/shpitdev/foundry-ai/pull/94))
- **effect-ai:** OpenAiEmbeddingModel over /openai/v1/embeddings (phase 6) ([#93](https://github.com/shpitdev/foundry-ai/pull/93))
- **effect-ai:** FoundryClient, Foundry error mapping and OpenAiDecisionModel (phase 1) ([#92](https://github.com/shpitdev/foundry-ai/pull/92))

### ❤️ Thank You

- Anand Pant @anandpant