use crate::FoundryConfig;

const PROXY_PATH: &str = "/api/v2/llm/proxy";
const REALTIME_PATH: &str = "/language-model-service/ws/v1/open-ai/realtime";

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
pub enum Route {
    AnthropicMessages,
    OpenAiResponses,
    OpenAiChatCompletions,
    OpenAiEmbeddings,
    OpenAiRealtime,
    GoogleGenerateContent,
    XaiResponses,
}

impl FoundryConfig {
    pub fn base_url(&self, route: Route) -> String {
        let url = self.url();
        match route {
            Route::AnthropicMessages => format!("{url}{PROXY_PATH}/anthropic"),
            Route::OpenAiResponses | Route::OpenAiChatCompletions | Route::OpenAiEmbeddings => {
                format!("{url}{PROXY_PATH}/openai/v1")
            }
            Route::GoogleGenerateContent => format!("{url}{PROXY_PATH}/google/v1"),
            Route::XaiResponses => format!("{url}{PROXY_PATH}/xai/v1"),
            Route::OpenAiRealtime => {
                let ws = url
                    .strip_prefix("https://")
                    .map(|rest| format!("wss://{rest}"))
                    .or_else(|| {
                        url.strip_prefix("http://")
                            .map(|rest| format!("ws://{rest}"))
                    })
                    .unwrap_or_else(|| url.to_owned());
                format!("{ws}{REALTIME_PATH}")
            }
        }
    }
}
