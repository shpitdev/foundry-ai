use crate::Route;

mod models;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct Model {
    pub id: &'static str,
    pub rid: &'static str,
    pub display_name: &'static str,
    pub provider: Provider,
    pub lifecycle: Lifecycle,
    pub input_types: &'static [InputType],
    pub route: Route,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
pub enum Provider {
    Openai,
    Anthropic,
    Google,
    Xai,
    Deepseek,
    Nvidia,
    Qwen,
    Moonshot,
    Zai,
    Gemma,
    Amazon,
    Inkling,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
pub enum Lifecycle {
    Ga,
    Experimental,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
pub enum InputType {
    ClaudeChat,
    GeminiChat,
    GenericChatCompletion,
    GenericCompletion,
    GenericVisionCompletion,
    GptChatCompletion,
    GptWithVisionCompletion,
    OpenAiReasoning,
    OpenAiResponses,
    OpenAiEmbeddings,
    OpenAiRealtime,
    XAiResponses,
}

pub fn models() -> &'static [Model] {
    models::MODELS
}

pub fn model(id: &str) -> Option<&'static Model> {
    models::MODELS.iter().find(|model| model.id == id)
}

pub fn model_by_rid(rid: &str) -> Option<&'static Model> {
    models::MODELS.iter().find(|model| model.rid == rid)
}

pub fn resolve(id_or_rid: &str) -> Option<&'static Model> {
    model(id_or_rid).or_else(|| model_by_rid(id_or_rid))
}
