---
alwaysApply: true
---
# Code, tests and artifacts

## Comments and commit messages
- Default to no comment: names, types and structure say what the code does.
- Comment only what the code cannot show: a workaround for an upstream bug (with the issue link or version), a non-obvious invariant or contract, a `// SAFETY:` note, and public API docs the project requires.
- Don't narrate changes in comments, and don't leave commented-out code.
- Leave existing comments that are unrelated to your change as they are. When you change code that has a comment, update or delete that comment in the same edit.
- In someone else's repository, match its comment density, language and style.
- What the code cannot show goes into a comment first. When a comment does not fit, because the point concerns the change rather than the code that remains (the problem it fixes, the issue link, a behavior change users will notice), put it in the commit body.
- The commit subject follows the repository's format. No body that merely restates the diff.

## Verification
- A check has to answer an uncertainty that is still live: re-running what passed against code you did not touch answers nothing.
- When you change something shared, such as a serialization format, and cannot tell in advance which consumer will break, a run to find out is proportionate; scope it to the consumers of what you changed.
- A smoke run is not over-defense, but being cheap is no reason to run it: when the real run already exercises the same path, it adds nothing.
- Never fake test, build, run, acceptance or research results. Report failures, unverified items and their impact as they are.
- Decide whether to continue, isolate or stop by root cause and new evidence. When the same root cause persists and further attempts bring no new information, stop that line, report it, and continue with the work it doesn't block.

## Tests
- Prove work by running the real thing: the program, the command, the actual environment. Tests are a verification aid, not a deliverable; don't spend effort polishing them.
- Write new tests only when the user or the project asks for them. When the user says no tests, that also rules out substitutes such as smoke scripts or scenario harnesses.
- Don't build test infrastructure (mock services, fake upstreams, harness frameworks) without the user's agreement; maintaining it can cost more than the project it tests.
- When a test fails because you changed behavior on purpose, update it and name it in your report with the behavior change. Never weaken, skip or delete a test just to make it pass.

## Artifacts
- Write each artifact for its reader: no design history, rejected options or evidence that a requirement was met. Update docs only where their reader needs the change, and don't start READMEs, notes, indexes, changelogs or scripts nobody asked for.
- When something is removed, remove every trace of it, including any instruction that forbids it.
