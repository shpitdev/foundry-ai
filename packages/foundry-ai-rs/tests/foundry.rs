use foundry_ai::{FoundryConfig, Provider, Route, SessionId, model, model_by_rid, resolve};

#[test]
fn builds_proxy_requests_from_config_and_catalog() {
    let config = FoundryConfig::new(" https://stack.example.com// ", " secret ")
        .unwrap()
        .with_attribution_rid(Some("ri.attribution"));
    assert_eq!(
        config.base_url(Route::AnthropicMessages),
        "https://stack.example.com/api/v2/llm/proxy/anthropic"
    );
    assert_eq!(
        config.base_url(Route::OpenAiResponses),
        "https://stack.example.com/api/v2/llm/proxy/openai/v1"
    );
    assert_eq!(config.authorization(), "Bearer secret");
    assert_eq!(config.headers(), [("attribution", "ri.attribution")]);
    assert!(!format!("{config:?}").contains("secret"));
    assert!(
        config
            .clone()
            .with_trace_parent(Some("not-a-trace"))
            .is_err()
    );
    assert!(SessionId::new("x".repeat(256)).is_err());

    let opus = model("claude-opus-5.5").unwrap();
    assert_eq!(
        (opus.provider, opus.route),
        (Provider::Anthropic, Route::AnthropicMessages)
    );
    assert_eq!(model_by_rid(opus.rid), Some(opus));
    assert_eq!(resolve(opus.rid), Some(opus));
    assert_eq!(model("nope"), None);
}
