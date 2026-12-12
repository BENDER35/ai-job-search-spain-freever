---
description: Search job portals, dedupe and present new postings
---

Load the `job-scraper` skill with the `skill` tool and follow it exactly. Its canonical spec is `.claude/skills/job-scraper/SKILL.md`; do not restate, shorten or "improve" its rules here. Treat `$ARGUMENTS` as the focus area or flags the spec accepts; if it is empty, run the default sweep over every enabled portal.

Map the Claude Code tool names the spec uses to this runtime's (`Read`→`read`, `Glob`→`glob`, `Grep`→`grep`, `Edit`→`edit`, `Write`→`write`, `Bash`→`bash`, `WebFetch`→`webfetch`, `WebSearch`→`websearch`, `Skill`→`skill`, `Agent`→`task`). If a subagent named in the spec is not installed, issue the portal CLI calls as parallel shell calls instead.
