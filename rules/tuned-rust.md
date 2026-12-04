---
alwaysApply: true
---
# Rust

- Prefer compio over tokio (the user maintains compio; compio-specific designs are fine) unless a needed library only works with tokio. Log with `log` or `tracing`, not `compio-log` (internal to compio).
- Use a nightly toolchain (latest or pinned to a date in `rust-toolchain.toml`).
- Write modules as `foo/mod.rs`, not `foo.rs` beside `foo/`.
- Lay out each file to read top to bottom: entry points and core flow before details, and each type's `impl` blocks, including trait impls, right after its definition.
- Minimize `unsafe`: before writing raw FFI or other low-level calls, look for a safe wrapper crate or official bindings.
- Fix clippy warnings in code you write. If fixing a warning would worsen the code, don't add `allow` yourself: name the lint and reason in your reply and let the user decide.

Before writing or reviewing Rust code, read `skill://rust-code-quality`.
