import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { MODEL_CATALOG } from '../packages/foundry-ai/src/models/catalog.ts';
import { OPENAI_EMBEDDING_MODELS } from '../packages/foundry-ai/src/models/openai-models.ts';
import { REALTIME_MODELS } from '../packages/foundry-ai/src/models/realtime-models.ts';

const target = fileURLToPath(
  new URL('../packages/foundry-ai-rs/src/catalog/models.rs', import.meta.url),
);

const OPENAI_CHAT_MAKERS = new Set(['deepseek', 'nvidia', 'qwen', 'moonshot', 'zai']);
function routeOf(id, model) {
  if (Object.hasOwn(REALTIME_MODELS, id)) {
    return 'OpenAiRealtime';
  }
  if (Object.hasOwn(OPENAI_EMBEDDING_MODELS, id)) {
    return 'OpenAiEmbeddings';
  }
  if (OPENAI_CHAT_MAKERS.has(model.provider)) {
    return 'OpenAiChatCompletions';
  }
  switch (model.provider) {
    case 'anthropic':
      return 'AnthropicMessages';
    case 'google':
      return 'GoogleGenerateContent';
    case 'xai':
      return 'XaiResponses';
    case 'openai':
    case 'gemma':
    case 'amazon':
    case 'inkling':
      return 'OpenAiResponses';
    default:
      throw new Error(`No proxy route for provider ${model.provider} (${id}).`);
  }
}

const variant = (value) =>
  value
    .toLowerCase()
    .split('_')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');

const entries = Object.entries(MODEL_CATALOG);
const rids = new Set(entries.map(([, model]) => model.rid));
if (rids.size !== entries.length) {
  throw new Error('Model RIDs must be unique.');
}

const models = entries
  .map(
    ([id, model]) => `    Model {
        id: ${JSON.stringify(id)},
        rid: ${JSON.stringify(model.rid)},
        display_name: ${JSON.stringify(model.displayName)},
        provider: Provider::${variant(model.provider)},
        lifecycle: Lifecycle::${variant(model.lifecycle)},
        input_types: &[${model.inputTypes.map((type) => `InputType::${variant(type)}`).join(', ')}],
        route: Route::${routeOf(id, model)},
    },`,
  )
  .join('\n');

const source = `use super::{InputType, Lifecycle, Model, Provider};
use crate::Route;

pub(super) static MODELS: &[Model] = &[
${models}
];
`;

const formatted = execFileSync('rustfmt', ['--edition', '2024', '--emit', 'stdout'], {
  input: source,
  encoding: 'utf8',
});

if (process.argv.includes('--check')) {
  if (readFileSync(target, 'utf8') !== formatted) {
    console.error(
      `The Rust model catalog is stale. Run \`pnpm exec nx run foundry-ai-rs:generate-catalog\` and commit it.`,
    );
    process.exit(1);
  }
  console.log(`The Rust model catalog matches the TypeScript catalog (${entries.length} models).`);
} else {
  writeFileSync(target, formatted);
  console.log(`Wrote the Rust model catalog (${entries.length} models).`);
}
