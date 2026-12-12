<!-- Thin pointer (Google Antigravity, and legacy Gemini CLI): this file exists
     only so the runtime discovers the repo's canonical specs. Do not copy any
     spec into it. See COMPATIBILITY.md. -->
# AI Job Search - instructions for Google Antigravity

This workspace is the Spanish adaptation of the **AI Job Search** framework. Its
canonical specifications live in the files below and must not be duplicated in
this file - point at them, so upstream improvements keep reaching the fork.

Read these, in this order:

1. [`AGENTS.md`](AGENTS.md) - the cross-runtime entry point and the thin-pointer design.
2. [`CLAUDE.md`](CLAUDE.md) - the candidate profile and the workflow rules.
3. [`.claude/`](.claude/) - the canonical workflow specs: `commands/` (setup, scrape,
   rank, apply, outcome, interview, upskill, courses, ...) and `skills/`.
4. [`.agents/skills/`](.agents/skills/) - the job-portal search CLIs (portable Agent
   Skills, one `SKILL.md` per portal).

Antigravity reads this file automatically (Gemini CLI, retired on 18 June 2026,
did too). Ask the agent to run a workflow by naming its spec ("follow
`.claude/commands/scrape.md`"), or to load a skill from
`.claude/skills/<name>/SKILL.md`. Slash commands (`/scrape`) are Claude Code
artifacts; here you name the file instead. Antigravity serves Google's Gemini
models only; for Claude, GPT or another provider, drive the same specs with
**opencode** and its `AGENTS.md` pointer.

Do not restate any spec from `.claude/` here. Platform and runtime notes, plus
the Antigravity path: [`COMPATIBILITY.md`](COMPATIBILITY.md).
