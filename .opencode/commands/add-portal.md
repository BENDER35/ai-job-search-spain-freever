---
description: Generate a job-portal search skill for your local market
---

Read `.claude/commands/add-portal.md` and execute that workflow exactly as written. Treat `$ARGUMENTS` as the arguments the spec expects; if it is empty, follow the spec's no-argument path.

The canonical spec is the single source of truth: do not restate, shorten or "improve" its rules here. Map the Claude Code tool names it uses to this runtime's equivalents (`Read`→`read`, `Glob`→`glob`, `Grep`→`grep`, `Edit`→`edit`, `Write`→`write`, `Bash`→`bash`, `WebFetch`→`webfetch`, `WebSearch`→`websearch`, `Skill`→`skill`, `Agent`→`task`). If the spec names a subagent this runtime does not have, follow the spec's own runtime note or perform that step yourself.
