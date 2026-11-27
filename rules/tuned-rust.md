---
alwaysApply: true
---
# Rust

- Prefer compio over tokio as the async runtime unless a library you need only works with tokio; compio-specific designs are fine. The user maintains compio. Use `log` or `tracing` for logging, not `compio-log`, which is internal to compio.
- Use a nightly toolchain, either the latest or pinned to a date in `rust-toolchain.toml`.
- Write modules as `foo/mod.rs`, not `foo.rs` next to a `foo/` directory.
- Keep `unsafe` to a minimum. Raw FFI and other low-level APIs need it at every call, so look for a safe wrapper crate or official bindings that already encapsulate it before writing your own.
- Fix clippy warnings in code you write. When fixing a warning would make the code worse, don't add an `allow` yourself: name the lint and the reason in your reply, and let the user decide.

For deeper questions about types, errors, `unsafe`, concurrency or performance, read `skill://rust-code-quality`.
