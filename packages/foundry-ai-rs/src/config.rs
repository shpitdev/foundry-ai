use std::fmt;

const FOUNDRY_URL_ENV: &str = "FOUNDRY_URL";
const FOUNDRY_TOKEN_ENV: &str = "FOUNDRY_TOKEN";
const FOUNDRY_ATTRIBUTION_RID_ENV: &str = "FOUNDRY_ATTRIBUTION_RID";
const FOUNDRY_TRACE_PARENT_ENV: &str = "FOUNDRY_TRACE_PARENT";
const FOUNDRY_TRACE_STATE_ENV: &str = "FOUNDRY_TRACE_STATE";

#[derive(Clone, PartialEq, Eq)]
pub struct FoundryConfig {
    url: String,
    token: String,
    attribution_rid: Option<String>,
    trace_parent: Option<String>,
    trace_state: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum ConfigError {
    MissingEnv(&'static str),
    EmptyUrl,
    EmptyToken,
    InvalidTraceParent,
}

impl fmt::Display for ConfigError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        match self {
            Self::MissingEnv(name) => write!(f, "Missing required environment variable: {name}"),
            Self::EmptyUrl => f.write_str("Foundry URL must be a non-empty string."),
            Self::EmptyToken => f.write_str("Foundry token must be a non-empty string."),
            Self::InvalidTraceParent => f.write_str(
                "Foundry traceParent must match the W3C traceparent format: <2 lowercase hex version>-<32 lowercase hex trace ID>-<16 lowercase hex parent ID>-<2 lowercase hex flags>.",
            ),
        }
    }
}

impl std::error::Error for ConfigError {}

impl FoundryConfig {
    pub fn new(url: impl AsRef<str>, token: impl AsRef<str>) -> Result<Self, ConfigError> {
        let url = normalize_url(url.as_ref());
        let token = token.as_ref().trim();
        if url.is_empty() {
            return Err(ConfigError::EmptyUrl);
        }
        if token.is_empty() {
            return Err(ConfigError::EmptyToken);
        }
        Ok(Self {
            url: url.to_owned(),
            token: token.to_owned(),
            attribution_rid: None,
            trace_parent: None,
            trace_state: None,
        })
    }

    pub fn from_env() -> Result<Self, ConfigError> {
        Self::from_env_with(|name| std::env::var(name).ok())
    }

    pub fn from_env_with(get: impl Fn(&str) -> Option<String>) -> Result<Self, ConfigError> {
        let optional = |name: &str| non_empty(get(name).as_deref()).map(str::to_owned);
        let required = |name: &'static str| optional(name).ok_or(ConfigError::MissingEnv(name));
        let config = Self::new(required(FOUNDRY_URL_ENV)?, required(FOUNDRY_TOKEN_ENV)?)?
            .with_attribution_rid(optional(FOUNDRY_ATTRIBUTION_RID_ENV))
            .with_trace_state(optional(FOUNDRY_TRACE_STATE_ENV));
        config.with_trace_parent(optional(FOUNDRY_TRACE_PARENT_ENV))
    }

    pub fn with_attribution_rid(mut self, rid: Option<impl AsRef<str>>) -> Self {
        self.attribution_rid = owned_non_empty(rid);
        self
    }

    pub fn with_trace_parent(
        mut self,
        trace_parent: Option<impl AsRef<str>>,
    ) -> Result<Self, ConfigError> {
        let trace_parent = owned_non_empty(trace_parent);
        if trace_parent
            .as_deref()
            .is_some_and(|value| !is_trace_parent(value))
        {
            return Err(ConfigError::InvalidTraceParent);
        }
        self.trace_parent = trace_parent;
        Ok(self)
    }

    pub fn with_trace_state(mut self, trace_state: Option<impl AsRef<str>>) -> Self {
        self.trace_state = owned_non_empty(trace_state);
        self
    }

    pub fn url(&self) -> &str {
        &self.url
    }

    pub fn token(&self) -> &str {
        &self.token
    }

    pub fn authorization(&self) -> String {
        format!("Bearer {}", self.token)
    }

    pub fn attribution_rid(&self) -> Option<&str> {
        self.attribution_rid.as_deref()
    }

    pub fn trace_parent(&self) -> Option<&str> {
        self.trace_parent.as_deref()
    }

    pub fn trace_state(&self) -> Option<&str> {
        self.trace_state.as_deref()
    }

    pub fn headers(&self) -> Vec<(&'static str, &str)> {
        [
            ("attribution", self.attribution_rid()),
            ("traceParent", self.trace_parent()),
            ("traceState", self.trace_state()),
        ]
        .into_iter()
        .filter_map(|(name, value)| Some((name, value?)))
        .collect()
    }
}

impl fmt::Debug for FoundryConfig {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.debug_struct("FoundryConfig")
            .field("url", &self.url)
            .field("token", &"<redacted>")
            .field("attribution_rid", &self.attribution_rid)
            .field("trace_parent", &self.trace_parent)
            .field("trace_state", &self.trace_state)
            .finish()
    }
}

fn normalize_url(url: &str) -> &str {
    url.trim().trim_end_matches('/')
}

fn non_empty(value: Option<&str>) -> Option<&str> {
    value.map(str::trim).filter(|value| !value.is_empty())
}

fn owned_non_empty(value: Option<impl AsRef<str>>) -> Option<String> {
    non_empty(value.as_ref().map(AsRef::as_ref)).map(str::to_owned)
}

fn is_trace_parent(value: &str) -> bool {
    let parts: Vec<&str> = value.split('-').collect();
    parts.len() == 4
        && parts.iter().zip([2, 32, 16, 2]).all(|(part, len)| {
            part.len() == len
                && part
                    .bytes()
                    .all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b))
        })
}
