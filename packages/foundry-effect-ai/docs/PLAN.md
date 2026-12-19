# Effect AI adapter design and guardrails

`@shpitdev/foundry-effect-ai` depends only on the `effect` peer. Effect supplies the AI interfaces, HTTP client, SSE decoder and sockets. Keep vendor SDKs, generated vendor schemas and the AI SDK adapter out of this package.

See [public modules and routes](../README.md#modules), [live results](README.md), and [protocol notes and sources](protocols/README.md).

## Module boundaries

- Export each vendor and model kind as a subpath. There is no root entry. Emit one ESM file per module with `sideEffects: false` so an application can bundle one vendor.
- Provide `model(id, config?)`, `make` and `layer` for Effect AI services. Language models implement both `generateText` and `streamText`. [Realtime](#realtime) uses a scoped session.
- Keep each vendor's [model list](../src/internal/models) local to the package. Derive model IDs from the keys and store only RIDs and flags the adapter reads. Sharing the AI SDK catalog at runtime would pull in the `ai` peer and couple releases.
- Use the provider name (`foundry-<vendor>`) for options and response metadata. Never augment upstream keys such as `openai`: applications can install both providers. [Metadata declarations](../src/internal/metadata.ts) add typed keys only under `exactOptionalPropertyTypes`. Otherwise optional properties could admit `undefined` into Effect's JSON index signatures.
- `FoundryClient` owns the proxy URL, token, attribution and trace headers. An explicit `traceParent` replaces the current span's trace context. Keep the client's operations generic (`json` and `sse`) so it never imports a protocol. Apply `filterStatusOk` before `transformClient` so retries see failures, then check the transformed response again. Preserve Foundry and vendor error details under `foundry`.

## Wire formats

Decode only the fields the adapter reads with `effect/Schema`. Skip unknown stream events but reject malformed known events. Keep vendor settings in the public module and pass differences into shared codecs as values. Bundling checks cannot detect a vendor branch inside a shared decoder.

- **Responses.** OpenAI, xAI, Gemma, Amazon and Inkling share the codec. Send `store: false`. Replay the reasoning and tool IDs the route requires. Do not assume every vendor supports OpenAI reasoning controls.
- **Chat Completions.** The vendor selects the system role, reasoning effort, tool restrictions and reasoning decoder. Never replay Chat reasoning or send `parallel_tool_calls`, `thinking` or `chat_template_kwargs`. Foundry rejected those fields. Kimi reads `reasoning_content`; [tagged reasoning](../src/internal/openai-chat-completions/reasoningTags.ts) can split across deltas. Buffer partial tags, preserve ordinary less-than signs and treat an unclosed span as reasoning. Import the splitter only where needed.
- **Gemini.** Use `responseJsonSchema` from `LanguageModel.defaultCodecTransformer`. With tools, request a synthetic `json` function in `ANY` mode. Its arguments supply the answer, but replay it as a function call. Validate the result even when Foundry accepts the schema: the November 19 probe accepted `const` but ignored it.
- **Anthropic.** Select the structured-output mode by model, including when the caller supplies a RID. Collect streamed tool input until the block ends. See [provider-specific behavior](README.md#foundry-quirks-the-adapters-handle).

## Guardrails

Run `pnpm run verify` from the repository root.

| Check          | What it protects                                                                                                                                                                                         |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lint           | The two adapters cannot import each other or the other SDK. Library code avoids Node built-ins, test utilities, concrete HTTP clients and barrel imports. Internal modules cannot import public modules. |
| Typecheck      | TypeScript 7 with `@effect/tsgo` rejects Effect diagnostics, including warnings. Keep the unstable API list explicit and use Effect services instead of process globals.                                 |
| Contract tests | Replay the [support matrix](../test/matrix.ts) against recorded HTTP and WebSocket traffic.                                                                                                              |
| Tree-shaking   | [Bundle checks](../../../scripts/check-tree-shaking.mjs) enforce byte budgets and module isolation, block internal imports and typecheck consumers with and without exact optional properties.           |
| Package audit  | No direct dependencies, extra peers, root entry, index files, vendor SDKs, tests, source or configs in the published package.                                                                            |
| Release policy | Each adapter has its own release group and tags. See [releasing](../../../docs/RELEASING.md).                                                                                                            |

## Testing and recording

Each matrix row names a module, default models and test cases. [Contract tests](../test/contract.test.ts) and [live tests](../test/foundry.live.test.ts) run the same programs from [cells](../test/cells). Language modules share [capability checks](../test/capabilities.ts). Offline, compare the request count, paths, headers and bodies with the recordings, then check the decoded results. Live, allow for variations in the model's answer.

The tools case sends two requests with reasoning enabled. Check the first turn contains the reasoning or signatures the second turn must replay. A model that skips reasoning on an obvious call is not a useful replay fixture. For the shared client, cover status and decode failures, retries after a 503 and a failed response returned by a transform.

- Record passing default cases with `FOUNDRY_RECORD=1 pnpm run test:live:effect`. The [harness](../test/harness.ts) scrubs credentials, stack names, non-model RIDs and IDs. Each ID must retain one placeholder across requests and frames. Inspect the recordings for secrets and the stack host before committing.
- Keep synthetic cases in `<cell>.synthetic.json`, separate from the recordings. A truncated stream must fail with `InvalidResponseError`, not finish with `stop`. Use a separate case for an in-band error.
- The [live suite](README.md#run-the-live-suite) skips contract-only cases. A `LIVE_MODELS` sweep also runs `sweepOnly` probes without claiming fixture coverage or recording new fixtures. CI never calls Foundry.

## Decisions

The route accepts predicates, choices and scores, not Locate. Send string state unchanged and other state as JSON text. Reject hosted image URLs before sending. The image-state test uses a seeded `Random` because Effect replaces each image with a UUID that appears in the recorded prompt.

A refusal without a name currently refuses every unanswered decision. The meaning of the missing name is unconfirmed. The synthetic refusal case checks that `decide` fails with `ContentPolicyError` while `decideSettled` preserves other answers. The wide-choice probe returned all 20 probabilities. Do not invent zeros for missing labels. Leave input limits to Effect's constructors and the proxy.

## Realtime

[OpenAiRealtime](../src/OpenAiRealtime.ts) takes the end user's token per session, not the server token from `FoundryClient`. Use a [realtime API name](../src/internal/models/realtime.ts), not a RID. Validate the HTTPS origin and subprotocol token before dialing. The caller provides `Socket.WebSocketConstructor`. See [setup and authentication](README.md#realtime-setup).

A WebSocket upgrade does not prove access. On November 22, 2026, Foundry accepted bad tokens and unknown models, then closed with code 1008 and `Default:PermissionDenied` or `LanguageModelService:ProxyModelNotFound`. Wait for `session.created` in `connect` and preserve it as the first event. Close each failed or interrupted attempt's child scope immediately so retries do not leak sockets. Closing the session scope closes the socket with code 1000.

- Read one event at a time for one consumer. A later read must resume where the previous consumer stopped. A failed input transcription belongs to that audio item, not the whole session.
- Run tool handlers after `response.done`. Send the text from `toModelOutput` or the encoded JSON result, then one `response.create`. Reject file outputs. Fail on unknown tools before running any handler. Leave client-executed and approval-gated tools to the caller, including the next `response.create`.
- A clean close ends the stream. Map other closes using the [socket error rules](../src/internal/openai-realtime/errors.ts). Keep recoverable `error` events as data unless the caller uses `failOnError`. Malformed frames fail with `InvalidResponseError`.
- [FakeSocket](../test/FakeSocket.ts) replays frames up to each expected send. Compare the dialed URL and sent frames with the recording. [Live audio checks](../test/cells/OpenAiRealtime.ts) replay generated audio in a fresh session and test input transcription separately with a fixed clip.

## Adding a module

1. Read the [Effect contract](protocols/effect-provider-contract.md) and the relevant protocol note. Port only the logic needed for the matrix. Preserve upstream attribution on derived files and the license text in [NOTICE](../NOTICE).
2. Add the public module, vendor list and metadata key. Update the [module table](../README.md#modules).
3. Add the matrix row and its test programs. Record default fixtures, check replay and add synthetic error cases.
4. Set the bundle budget to the measured size plus about 20%. Run `pnpm run verify`, `pnpm run test:live:effect` and a `LIVE_MODELS=<vendor>` sweep. Document the observed limits.
