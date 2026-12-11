use std::fmt;

pub const SESSION_ID_HEADER: &str = "X-Palantir-session-id";

#[derive(Debug, Clone, PartialEq, Eq, Hash)]
pub struct SessionId(String);

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub struct SessionIdError;

impl fmt::Display for SessionIdError {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(
            "A Foundry session ID must be 1 to 255 printable ASCII characters without spaces.",
        )
    }
}

impl std::error::Error for SessionIdError {}

impl SessionId {
    pub fn new(value: impl Into<String>) -> Result<Self, SessionIdError> {
        let value = value.into();
        let valid = (1..256).contains(&value.len()) && value.bytes().all(|b| b.is_ascii_graphic());
        if valid {
            Ok(Self(value))
        } else {
            Err(SessionIdError)
        }
    }

    pub fn as_str(&self) -> &str {
        &self.0
    }

    pub fn header(&self) -> (&'static str, &str) {
        (SESSION_ID_HEADER, &self.0)
    }
}
