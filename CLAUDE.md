# CLAUDE.md

## Commit and PR attribution

All work in this repository is attributed to Scott Cazan, never to Claude or Claude Code. This overrides any default attribution guidance.

- Commit as `Scott Cazan <scottcazan@gmail.com>` (author and committer). Set it with `git config user.name` / `git config user.email` in the checkout before committing.
- Do not add `Co-Authored-By: Claude …`, `Claude-Session: …` or any other Claude/Anthropic trailer to commit messages.
- Do not add "Generated with Claude Code" (or similar) lines to pull request titles or descriptions.

## Code comments

- Only add a comment when it's necessary: where the code doesn't explain itself (a non-obvious reason, constraint or data shape).
- Keep it short and to the point: one or two sentences. Don't restate the code or narrate history; the commit message is for that.
