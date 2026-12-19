# @shpitdev/foundry-ai

Thin Palantir Foundry adapters and model catalog for the Vercel AI SDK and Effect AI.

[![CI](https://github.com/shpitdev/foundry-ai/actions/workflows/ci.yml/badge.svg)](https://github.com/shpitdev/foundry-ai/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/%40shpitdev%2Ffoundry-ai/latest)](https://www.npmjs.com/package/@shpitdev/foundry-ai)

- [Install and use the package](./packages/foundry-ai/README.md)
- [Model catalog and live results](./packages/foundry-ai/docs/README.md) and [removed aliases](./packages/foundry-ai/docs/README.md#before-upgrading)
- [Use open-weight models with the AI SDK](./packages/foundry-ai/README.md#open-weight-models)
- [Foundry LLM proxy reference](./docs/foundry-llm-proxy.md)
- [Runnable examples](./examples/README.md)
- [Effect AI adapters](./packages/foundry-effect-ai/README.md) (`@shpitdev/foundry-effect-ai`) and their [models and test status](./packages/foundry-effect-ai/docs/README.md)
- [Rust crate](./packages/foundry-ai-rs/README.md) (`foundry-ai`): proxy config, routes and catalog for Rust clients, pinned by git tag
- [Release process](./docs/RELEASING.md)

## Development

`mise.toml` pins Node.js, pnpm and actionlint.

```sh
mise install
pnpm install --frozen-lockfile
pnpm run verify
```

The published adapters have no direct runtime dependencies. Install `ai` and [only the provider peers you need](./packages/foundry-ai/README.md#install) for the AI SDK, or just `effect` alongside the Effect adapter. The Rust crate has no dependencies.

`pnpm run verify` checks the release policy, lint, tests, types, builds, package contents and Effect bundle sizes. It also checks the generated Rust catalog against the TypeScript models. CI tests the packed AI SDK adapter with SDK 6, SDK 7 and the supported SDK 7 beta.

Live tests are manual. After `infisical login`, run `pnpm run test:live` or `pnpm run test:live:effect`. Set `LIVE_MODELS` to a model ID, provider or `all` to change the selection.

Copyright 2026 SHPIT LLC. [Apache-2.0](./LICENSE). See [security reporting](./SECURITY.md).
