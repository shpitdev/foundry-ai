# foundry-ai (Rust)

Palantir Foundry LLM proxy knowledge for Rust clients: stack config, proxy base URLs, headers and the model catalog. It sends no requests and has no dependencies; bring your own HTTP or LLM client.

The catalog is generated from the TypeScript catalog in [`packages/foundry-ai`](../foundry-ai/src/models). After changing a model there, run `pnpm exec nx run foundry-ai-rs:generate-catalog` and commit the result; `pnpm run verify` fails while it is stale.

## Install

Pin a git tag:

```toml
[dependencies]
foundry-ai = { git = "https://github.com/shpitdev/foundry-ai", tag = "foundry-ai-rs@0.2.0" }
```

Upgrading from 0.1.0? Add `Provider::Amazon` and `Provider::Inkling` to exhaustive matches. Check the [removed model aliases](../foundry-ai/docs/README.md#before-upgrading) before switching tags.

## Anthropic Messages

```rust
use foundry_ai::{FoundryConfig, Route, SessionId, model};

let config = FoundryConfig::from_env()?;
let haiku = model("claude-haiku-4.5").expect("in the catalog");
assert_eq!(haiku.route, Route::AnthropicMessages);

let base_url = config.base_url(haiku.route);
let authorization = config.authorization();
let mut headers = config.headers();
let session = SessionId::new("conversation-42")?;
headers.push(session.header());
let request_model = haiku.rid;
```

POST to `{base_url}/v1/messages` with `Authorization: {authorization}`, the extra `headers`, and `request_model` as the body's `model`. For other providers, `base_url` returns the base the provider's SDK expects; the OpenAI, Google and xAI bases include `/v1`.

`from_env` reads `FOUNDRY_URL`, `FOUNDRY_TOKEN`, and optionally `FOUNDRY_ATTRIBUTION_RID`, `FOUNDRY_TRACE_PARENT` and `FOUNDRY_TRACE_STATE`. `Debug` output and errors never include the token.
