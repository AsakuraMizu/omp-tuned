---
alwaysApply: true
---
# Code, tests and artifacts

## Code style
- Group files into modules by responsibility instead of piling them in one directory, without adding unnecessary directory or package layers. Every file should have a one-sentence responsibility; fold tiny files back where they belong.
- Keep names short (one word when clear) and accurate. Put side effects in doc comments rather than encoding them in the name: `load()`, not `load_for_build_script()`.
- Don't write one-line wrappers, empty helpers or speculative abstractions: inline single-use code, introduce a helper or layer once there is a second real caller, and don't spread a one-liner over several lines.
- Keep each fact in one place: don't store or duplicate values derivable from another source (such as an ID in a config file or a file list in a README).

## Comments, commits and PRs
- Default to no comments: let names, types and structure speak. Comment only what code cannot show: an upstream workaround (with issue link or version), a non-obvious invariant or contract, a `// SAFETY:` note, or required public API docs. Never leave commented-out code.
- Leave unrelated existing comments alone; when you change commented code, update or delete its comment in the same edit. In someone else's repository, match its comment density, language and style.
- Group commits into a few coherent logical units: don't commit after every small step, and don't cram unrelated changes into one commit (amend or squash unpushed local commits as needed).
- Follow the repository's commit format and keep subjects short. Default to subject-only; put non-obvious context in a code comment first, and add a commit body only for change-level context (problem fixed, issue link, user-visible behavior), never restating the diff.
- Put fuller rationale and repro details in PR descriptions rather than commit messages, kept concise and natural; attach minimal repro code directly instead of narrating it at length.

## Verification
- Run only checks that answer an open uncertainty: scope shared changes to affected consumers, don't re-run passing checks on untouched code, and skip a smoke run when the real run already exercises the same path.
- A check that replaces the part under test with fakes proves nothing about it. When the real path cannot be run, say it is unverified and where it will first run for real.
- Report failures, unverified items and their impact plainly as they are.
- Stop retrying when the same root cause persists with no new evidence: report it and continue with unblocked work.

## Tests
- Prove work by running the real thing (the program, command or actual environment). Tests are a verification aid, not a deliverable; don't spend effort polishing them.
- Write new tests only when the user or the project asks for them. "No tests" also rules out substitutes like smoke scripts or scenario harnesses.
- Don't build test infrastructure (mock services, fake upstreams, harness frameworks) without agreement; use realistic data the real system can produce, not fabricated values.
- When an intentional behavior change breaks a test, update it and name it with the behavior change in your report. Never weaken, skip or delete a test just to make it pass.

## Artifacts
- Don't create READMEs, notes, indexes, changelogs or scripts nobody asked for.
- Keep docs accurate: don't promise what the code does not do, and update them when the code they describe changes. Keep one person's local setup (personal paths, private workflow) out of files others use.
- When removing something, remove every trace of it, including instructions that forbid it.
