---
description: Find skill gaps and build a prioritized learning plan
---

Load the `upskill` skill with the `skill` tool and follow it exactly. Its canonical spec is `.claude/skills/upskill/SKILL.md`; do not restate, shorten or "improve" its rules here. Treat `$ARGUMENTS` as the focus or job selection the spec accepts; if it is empty, follow the spec's default path.

Map the Claude Code tool names the spec uses to this runtime's (`Read`→`read`, `Glob`→`glob`, `Grep`→`grep`, `Edit`→`edit`, `Write`→`write`, `Bash`→`bash`, `WebFetch`→`webfetch`, `WebSearch`→`websearch`, `Skill`→`skill`, `Agent`→`task`).
