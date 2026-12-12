# Mirror Status
- GitHub: https://github.com/BENDER35/ai-job-search-spain-freever
- GitLab: https://gitlab.com/BENDER_5000/ai-job-search-spain-freever

This project is mirrored between GitHub and GitLab for backup and accessibility.

  <img src="assets/mascot/pip_flight_loop.gif" alt="Pip, the courier bird" width="200">
</p>

# AI Job Search

*The job search that runs on your machine.*

<p align="center">
  <a href="https://trendshift.io/repositories/43622?utm_source=trendshift-badge&amp;utm_medium=badge&amp;utm_campaign=badge-trendshift-43622" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/trendshift/repositories/43622/daily" alt="MadsLorentzen%2Fai-job-search | Trendshift" width="250" height="55"/></a>
</p>

[![CI](https://github.com/MadsLorentzen/ai-job-search/actions/workflows/ci.yml/badge.svg)](https://github.com/MadsLorentzen/ai-job-search/actions/workflows/ci.yml)

**Idioma / Language:** [Español](README.es.md) · English

> 🇪🇸 **This is the Spain adaptation** — a fork of
> [MadsLorentzen/ai-job-search](https://github.com/MadsLorentzen/ai-job-search) that adds
> Spanish job-portal search skills, Spanish-language documentation, a
> runtime/OS/architecture compatibility matrix, and a zero-budget AI guide. Upstream remains
> the reference implementation; see [Adapting this to Spain](#adapting-this-to-spain) below.
>
> Spanish mirrors: [README.es.md](README.es.md) · [SETUP.es.md](SETUP.es.md) ·
> [CONTRIBUTING.es.md](CONTRIBUTING.es.md) · [SECURITY.es.md](SECURITY.es.md) ·
> [CHANGELOG.es.md](CHANGELOG.es.md) · [AGENTS.es.md](AGENTS.es.md) ·
> [COMPATIBILIDAD.md](COMPATIBILIDAD.md) · [GUIA_TECNICA.md](GUIA_TECNICA.md) ·
> [busqueda_ia_bajosrecursoseconomicos.md](busqueda_ia_bajosrecursoseconomicos.md)

> [README.ca.md](README.ca.md) · [SETUP.ca.md](SETUP.ca.md) ·
> [CONTRIBUTING.ca.md](CONTRIBUTING.ca.md) · [COMPATIBILIDAD.ca.md](COMPATIBILIDAD.ca.md) ·
> [busqueda_ia_bajosrecursoseconomicos.ca.md](busqueda_ia_bajosrecursoseconomicos.ca.md)

> [README.eu.md](README.eu.md) · [SETUP.eu.md](SETUP.eu.md) ·
> [CONTRIBUTING.eu.md](CONTRIBUTING.eu.md) · [COMPATIBILIDAD.eu.md](COMPATIBILIDAD.eu.md) ·
> [busqueda_ia_bajosrecursoseconomicos.eu.md](busqueda_ia_bajosrecursoseconomicos.eu.md)

> Language selector: see LANGUAGE_SELECTOR.md

An AI-powered job application framework built on [Claude Code](https://claude.com/claude-code) —
and on **any other command-line AI agent** you prefer. Fork it, fill in your profile, and let
your agent evaluate job postings, tailor your CV, write cover letters, and prepare you for
interviews. The workflow runs on [Google Antigravity](https://antigravity.google/) (Gemini models
only since late 2026), Codex CLI, Gemini CLI, Qwen Code, opencode (any model, including Claude and
GPT), Aider, Cline, Continue, Goose and Crush too — free options
first; see [COMPATIBILITY.md](COMPATIBILITY.md) and [SETUP.md](SETUP.md) for the
step-by-step instructions on Windows, macOS and Linux.

> Note: This is an independent open-source project and is not affiliated with, endorsed by, sponsored by, or maintained by Anthropic. Anthropic and Claude Code are referenced only to describe the toolchain this workflow uses.
>
> This project has **no affiliated cryptocurrency, token, or paid sponsorship program**. Anything claiming otherwise is unauthorized and should be treated as a scam. The only ways to support the project are the Ko-fi link below and contributing on GitHub.

## Does it actually work?

I'm a geophysicist by training. When my position was cut in late 2025, I built this framework to run my own job search - the same `/scrape`, `/apply`, and `/interview` workflow in this repo, used weekly, on my own career. I was upfront about it with every employer I spoke to, and instead of counting against me, it usually sparked a genuine technical conversation.

Sixty-nine tailored applications, twenty first interviews, and one signed contract later, I started as an AI engineer in June 2026. People kept asking whether this actually works. It got me hired. Now it's yours.

*The longer version, including the full application funnel, is on [LinkedIn](https://www.linkedin.com/in/mads-lorentzen/).*

<p align="center">
  <i>Did this save you a Sunday of cover-letter writing? Consider a coffee.<br>
  Did it land you the job? Maybe two.</i> ☕
</p>

<p align="center">
  <a href="https://ko-fi.com/madslorentzen">
    <img src="https://storage.ko-fi.com/cdn/kofi3.png?v=6" alt="Buy me a coffee at ko-fi.com" height="40">
  </a>
</p>

## What this is

A structured workflow that turns your command-line AI agent into a full-stack job application
assistant. The core workflow (self-profiling, fit evaluation, and the drafter-reviewer
application pipeline) is **language- and country-agnostic**. This fork ships the Spanish
market's job portals (Tecnoempleo, InfoJobs) alongside the country-agnostic
`linkedin-search` and `freehire-search` tools, and the Danish demos stay installed but
disabled — the pattern is designed to be swapped for your local job boards with
[`/add-portal`](#job-search-tools).

```
/setup          /scrape              /apply <url>
  |                |                     |
  v                v                     v
Fill in        Search job           Evaluate fit
your profile   portals              Score & recommend
  |                |                     |
  v                v                     v
Profile        Present matches      Draft CV + Cover Letter
files ready    with fit ratings     (LaTeX, tailored)
                   |                     |
                   v                     v
               Pick a match         Reviewer agent critiques
               -> /apply            -> Revise -> Final output
```

The framework encodes career guidance best practices, including structured evaluation criteria, forward-looking cover letter framing, and optional salary benchmarking.

## Adapting this to Spain

This fork (`BENDER35/ai-job-search-spain-freever`) is the Spanish-market adaptation. Compared to upstream:

| Area | What this fork adds |
|------|---------------------|
| **Job portals** | Spanish portals: `tecnoempleo-search` (Tecnoempleo), `infojobs-search` (InfoJobs, official API), `indeed-search` (Indeed), `infoempleo-search` (Infoempleo), `ticjob-search` (Ticjob), `disjob-search` (Disjob), `domestika-search` (Domestika), `eures-search` (EURES), `itjobs-search` (ITJobs), `jobfluent-search` (JobFluent), `jobtoday-search` (JobToday), `trabajos-search` (Trabajos.com), `serveo-search` (Serveo), `trabajarenlopublico-search` (Trabajar en lo público), `talent-search` (Talent.com), `turijobs-search` (Turijobs), `jobrapido-search` (Jobrapido), `jobijoba-search` (Jobijoba), `oficinaempleo-search` (Oficina Empleo), `studentjob-search` (StudentJob), `michaelpage-search` (Michael Page), `hosco-search` (Hosco), `randstad-search` (Randstad), `primerempleo-search` (Primerempleo) — alongside the country-agnostic `linkedin-search` and `freehire-search`. The four Danish demos stay installed but disabled (`enabled: false`). |
| **AI runtimes** | Drive the workflow from Google Antigravity (Gemini models only since late 2026), Claude Code, Codex CLI, Gemini CLI, Qwen Code, opencode (any model), Aider, Cline, Roo Code, Kilo Code, Continue, Goose, Crush, Cursor, Windsurf or Copilot agent mode — free options first. The canonical specs stay in `.claude/`; every other runtime reads a thin pointer file. Full matrix in [COMPATIBILITY.md](COMPATIBILITY.md). |
| **Operating systems** | Windows 10/11, macOS (Intel and Apple Silicon) and Linux (x64 and ARM64, including Raspberry Pi 4/5). 32-bit x86 and ARMv7 have no Bun build: the TypeScript portal CLIs then run under Node.js 22+ (`node --experimental-strip-types`) or `npx tsx`. Details in [COMPATIBILITY.md](COMPATIBILITY.md) and `python3 tools/check_platform.py`. |
| **Documentation** | Spanish mirrors of every top-level document, a technical guide in both languages ([TECHNICAL_GUIDE.md](TECHNICAL_GUIDE.md) / [GUIA_TECNICA.md](GUIA_TECNICA.md)), and [busqueda_ia_bajosrecursoseconomicos.md](busqueda_ia_bajosrecursoseconomicos.md) — a free-tier, low-budget guide to the AIs you can use for a job search (including Ollama on old hardware), with DOCX and PDF editions. |

Everything else — the `/setup` → `/scrape` → `/rank` → `/apply` → `/interview` → `/outcome` lifecycle, the templates, the salary tooling — works exactly as upstream documents it.

## Prerequisites

- [Claude Code](https://claude.com/claude-code) (CLI). Claude Code has no free tier: you need a Claude Pro/Max/Team subscription or Anthropic API credits (pay-per-token, usually cheaper for occasional use). **This fork does not require Claude Code** — any command-line agent can drive the same specs (Google Antigravity, Codex CLI, Gemini CLI, Qwen Code, opencode, Aider, Cline, Continue, Goose, Crush, ...), and the free-tier options are documented in [SETUP.md](SETUP.md#which-aicli-agent-to-use-all-are-optional-but-pick-one) and [COMPATIBILITY.md](COMPATIBILITY.md). Note that Antigravity now ships **Gemini models only**; **opencode** is the runtime that works with **any model** (Claude, GPT, Gemini, OpenRouter, Ollama, ...). The portal search skills work in every one of them out of the box.
- Python 3.10+
- [Bun](https://bun.sh) (for job search CLI tools)
- LaTeX distribution with `lualatex` and `xelatex`: [TeX Live](https://tug.org/texlive/), [MacTeX](https://tug.org/mactex/), [TinyTeX](https://yihui.org/tinytex/), or [MiKTeX](https://miktex.org/). The CV compiles with `lualatex` (pdflatex often fails on modern MiKTeX installs with `fontawesome5` font-expansion errors); the cover letter compiles with `xelatex` because `cover.cls` requires `fontspec`. If using a minimal TeX install such as TinyTeX or BasicTeX, install the extra packages listed in [SETUP.md](SETUP.md#minimal-tex-install-tinytexbasictex).
- Optional: `pip install pypdf` for `/apply`'s ATS parseability check (BSD; no Poppler required). Poppler `pdftotext` remains a fallback (macOS: `brew install poppler`, Debian/Ubuntu: `apt install poppler-utils`, Windows: `choco install poppler`). If both are missing, the check degrades to a visual keyword review.

## Quick start

> 🎥 **Prefer to see it in action first?** [The Next New Thing did a hands-on walkthrough](https://www.youtube.com/watch?v=HoVxjMNFYv4) of how the workflow is actually used, from setup to a finished application (recorded August 2026 - commands may have evolved since).

### 1. Fork and clone

```bash
gh repo fork MadsLorentzen/ai-job-search --clone
cd ai-job-search
```

> [!IMPORTANT]
> **A fork of this repo is always public** — GitHub does not allow private forks of
> public repositories — and `/setup` (step 3 below) writes your personal data (name,
> contact details, employment history, salary expectations) into **tracked** files.
> If this copy is for your own job search rather than for contributing changes back,
> use a **private repository** with this repo as `upstream` instead — the two-minute
> recipe is in [SETUP.md section 8](SETUP.md#8-pulling-upstream-updates-into-your-fork),
> and every update workflow works identically. Fork only to contribute.

### 2. Install job search tools

```bash
python3 tools/install_portal_clis.py   # Windows: python tools\install_portal_clis.py
```

It runs `bun install` in every portal CLI under `.agents/skills/*/cli/` - discovered, not listed, so a portal you add with `/add-portal` or copy from another fork is included on a fresh clone. A CLI whose `package.json` declares an install-time lifecycle script is skipped and reported rather than run. `--dry-run` shows what it would install.

For `linkedin-search` and `freehire-search` the install is optional: both have zero runtime dependencies and run with plain `bun`; `bun install` only pulls TypeScript dev types.

### 3. Set up your profile

```bash
claude
# Then inside Claude Code:
/setup
```

Driving this with another agent instead (Antigravity, Codex CLI, Gemini CLI, Qwen Code,
opencode, Aider, Cline, Continue, Goose, Crush)? Open the repository as the agent's workspace
and ask it, in plain language, to execute the matching spec file — for onboarding:

```
Read .claude/commands/setup.md and follow it for this repository.
```

Every workflow in this README (`/scrape`, `/rank`, `/apply`, `/interview`, `/outcome`, …) has
the same shape: `.claude/commands/<name>.md` is the spec, and the skills it invokes live in
`.claude/skills/` and `.agents/skills/`. **opencode** users do not need the plain-language prompt:
the repository ships thin wrappers in `.opencode/commands/`, so `/setup`, `/scrape`, `/apply`, …
are native slash commands there too. Step-by-step instructions per runtime and per OS are in
[SETUP.md](SETUP.md); the full runtime matrix is in [COMPATIBILITY.md](COMPATIBILITY.md).

`/setup` offers three paths: read your `documents/` folder if you have one populated (CV PDF, LinkedIn export, diplomas, reference letters, past applications), import a single CV pasted in chat, or walk through an interview. It auto-detects what you have and asks. Documents-folder mode is idempotent and safe to re-run as you add more material; see `documents/README.md` for the layout.

### 4. Search for jobs

```bash
/scrape
```

This searches multiple job portals for positions matching your profile, deduplicates results, and presents them sorted by fit. Pick a match to run `/apply` on it directly — or, when a scrape returns more jobs than you want to eyeball, run `/rank` to batch-score them all against the fit framework and get a ranked shortlist first.

### 5. Apply to a job

```bash
/apply https://jobindex.dk/job/1234567
```

If the URL can't be fetched (some job portals block automated access), you can paste the job description directly instead:

```bash
/apply <paste the full job description here>
```

This runs the full workflow: evaluate fit, draft CV + cover letter, review with a second agent, revise, and present the final output.

Postings are treated as untrusted input (the workflow follows no instructions embedded in them and fetches no links from their body), but agentic defenses are instruction-level, not a sandbox - on an unfamiliar job board, skim what was fetched and written before you hit send. Details in [SECURITY.md](SECURITY.md).

## Other commands

`/setup`, `/scrape`, and `/apply` form the core workflow. Ten more commands extend it once your profile is in place:

- **`/interview`** preps you for a scheduled interview on a tracked application. It builds a stage-specific prep pack from the application's archive (the exact posting, the CV and cover letter the interviewer actually read, feedback recorded from earlier rounds), researches the company and interviewers with a verify-before-use rule, maps likely questions to your STAR examples, and offers a mock interview following the roleplay protocol in `07-interview-prep.md`. Gaps get honest bridge answers, never invented experience.
- **`/outcome`** records what happened to an application - interview stages, offers, rejections, silence. It archives the submitted CV, cover letter, and posting text into `documents/applications/<company>_<role>/`, keeps `outcome.md` in the format `/setup` Path A parses, and updates the tracker. It also owns the stretch before there is an outcome to record: `/outcome followup` surfaces open applications that have gone quiet (default 10 days), drafts a short channel-appropriate follow-up in your writing style using only claims from the materials you already submitted (drafts only, never sends; at most twice per application), and offers a thank-you note in the same turn an interview stage is recorded. Once a few applications resolve, it points you back to `/setup` to calibrate the fit framework from what actually got interviews.
- **`/notion-sync`** publishes a one-way, read-only view of the pipeline into a Notion database via the official Notion MCP server (OAuth, no API keys) - one row per ranked job plus every tracked application, with a write-once briefing page per row. The repo files stay the system of record: nothing syncs back, and documents sync as filenames only. Complements `/html-report`: that is the deep offline dashboard you regenerate at your desk; this is the glanceable live view from anywhere Notion runs (desktop, web, phone).
- **`/gmail-sync`** reads your Gmail (via the Gmail connector) for status signals on your open applications - interview invites, assessment links, offers, rejections - and proposes them as a batch for you to approve before anything is written to the tracker or `outcome.md`, citing the source email on every proposed change. Offers stop short of proposing `hired`/`offer_declined` since that's your call; conflicting or unmatched signals get flagged for a manual `/outcome` pass instead of guessed.
- **`/rank`** bridges `/scrape` and `/apply`: it batch-scores all newly scraped postings against the fit framework (parallel agents fetch each posting and score the five evaluation dimensions) and returns a ranked shortlist with honest per-job strengths and gaps. Deal-breakers veto, deadlines get urgency flags, dead postings get marked expired. Pick a number and it hands off to the full `/apply` workflow.
- **`/expand`** enriches your profile by scanning public sources you've already linked in it (GitHub repos, portfolio site, Kaggle, Google Scholar) and looking up syllabi for named courses and certifications. Discovered competencies are added to your profile with a source tag. Useful right after `/setup` to surface skills that documents alone don't make explicit.
- **`/upskill`** analyzes the gap between your profile, your tracked job postings, and your ranked-but-untracked postings (`/rank`'s recorded gaps in `seen_jobs.json`) — or a single posting via `/upskill <URL>`. Produces a prioritized heatmap of skill gaps and a learning plan with web-searched study resources and time estimates. Useful for career planning between applications.
- **`/courses`** searches **free or publicly subsidised courses** (*formación para el empleo*), SEPE national entry points first (iniciativas, Catálogo de Especialidades Formativas, FUNDAE for employed workers), then the autonomous-community employment services in your scope. `/setup` asks during onboarding whether you also want courses searched besides jobs — especially the SEPE's — and records the answer in `CLAUDE.md`; `/scrape` then offers `/courses` as an optional follow-up, and `/courses` itself asks once if the preference was never recorded. Priced listings are excluded by default (`--paid-ok` overrides), unstated dates/costs are shown as unknown (never invented), and enrolment stays manual.
- **`/html-report`** generates a self-contained HTML dashboard from `job_search_tracker.csv` and the application archives — stat cards, status/sector/channel/funnel charts (inline SVG, no external dependencies), and a filterable applications table. Opens directly in a browser, fully offline. Re-run it any time after `/apply` or `/outcome` adds new entries.
- **`/add-template`** registers your own CV or cover letter template (LaTeX, Typst, or another toolchain) in place of the stock ones. It captures the template's instructions (source extension, compile command, fonts, style rules, page limit), runs a mandatory test compile, and wires the template into `/apply`. See [Custom templates](#custom-templates) below.
- **`/add-portal`** generates a job-portal search skill for a job board in your market. It investigates the portal (search URL pattern, result structure, access rules), scaffolds the CLI skill from the same structure as the shipped ones, and test-runs a live query before registering. See [Job search tools](#job-search-tools) below.

`/reset` is also available, see [Starting over](#starting-over) below.

## File structure

```
ai-job-search/
├── CLAUDE.md                          # Main candidate profile + workflow rules
├── .claude/
│   ├── commands/
│   │   ├── apply.md                   # /apply workflow (drafter-reviewer)
│   │   ├── setup.md                   # /setup onboarding (documents folder, CV import, or interview)
│   │   ├── expand.md                  # /expand competency enrichment from documents and online presence
│   │   ├── add-template.md            # /add-template register custom templates (LaTeX, Typst, ...)
│   │   ├── add-portal.md              # /add-portal generate a job-portal search skill for your market
│   │   ├── rank.md                    # /rank triage scraped jobs into a ranked shortlist
│   │   ├── courses.md                 # /courses search free courses (SEPE + CCAA)
│   │   ├── outcome.md                 # /outcome record application results, archive materials
│   │   ├── gmail-sync.md              # /gmail-sync auto-detect application status from Gmail
│   │   ├── interview.md               # /interview stage-specific prep pack + mock interview
│   │   ├── html-report.md             # /html-report generate application tracker dashboard
│   │   ├── notion-sync.md             # /notion-sync one-way pipeline view in a Notion database
│   │   └── reset.md                   # /reset wipe profile data or documents folder
│   ├── skills/
│   │   ├── job-application-assistant/  # Core application skill
│   │   │   ├── SKILL.md               # Skill definition
│   │   │   ├── 01-candidate-profile.md # Your education, experience, skills
│   │   │   ├── 02-behavioral-profile.md# PI/DISC/personality assessment
│   │   │   ├── 03-writing-style.md    # Tone, structure, do's and don'ts
│   │   │   ├── 04-job-evaluation.md   # Scoring framework for job fit
│   │   │   ├── 05-cv-templates.md     # LaTeX CV structure + tailoring rules
│   │   │   ├── 06-cover-letter-templates.md # LaTeX cover letter templates
│   │   │   └── 07-interview-prep.md   # STAR examples + interview framework
│   │   ├── job-scraper/               # Job search orchestration
│   │   ├── course-scraper/            # Free-course search orchestration (SEPE + CCAA)
│   │   └── upskill/                   # /upskill skill gap analysis and learning plan
│   └── settings.json                  # Claude Code permissions (shared, scoped)
├── .opencode/commands/                # Thin /name wrappers: native opencode slash commands
├── .agents/skills/                    # Job portal CLI tools
│   ├── indeed-search/                 # Indeed (global job board)
│   ├── infoempleo-search/             # Infoempleo (Spanish job board)
│   ├── ticjob-search/                  # Ticjob (Spain TIC job board)
│   ├── disjob-search/                   # Disjob (Spain inclusive job board)
│   ├── domestika-search/                 # Domestika (Spain creative job board)
│   ├── eures-search/                     # EURES (EU-wide REST API incl. Spain)
│   ├── sepe-cursos-search/               # SEPE national training entry points (courses)
│   ├── itjobs-search/                    # ITJobs (Spain IT job board)
│   ├── jobfluent-search/                 # JobFluent (Spain tech job board)
│   ├── jobtoday-search/                  # JobToday (Spain high-volume job board)
│   ├── trabajos-search/                  # Trabajos.com (Spain general job board)
│   ├── serveo-search/                    # Serveo (company careers portal)
│   ├── trabajarenlopublico-search/       # Trabajar en lo público (Spain public-sector convocatorias)
│   ├── talent-search/                    # Talent.com (Spain general aggregator)
│   ├── turijobs-search/                  # Turijobs (Spain tourism & hospitality board)
│   ├── jobrapido-search/                 # Jobrapido (Spain job aggregator)
│   ├── jobijoba-search/                  # Jobijoba (Spain job aggregator)
│   ├── oficinaempleo-search/             # Oficina Empleo (Spanish job board)
│   ├── studentjob-search/                # StudentJob (jobs for students/young professionals)
│   ├── michaelpage-search/               # Michael Page (recruitment firm job board)
│   ├── hosco-search/                     # Hosco (hospitality job board)
│   ├── randstad-search/                  # Randstad (recruitment firm job board)
│   ├── primerempleo-search/              # Primerempleo (jobs for students/young professionals)
│   ├── infojobs-search/               # InfoJobs (Spain, official developer API)
│   ├── tecnoempleo-search/            # Tecnoempleo (Spain, IT/telecom board)
│   ├── jobbank-search/                # Akademikernes Jobbank (Denmark)
│   ├── jobdanmark-search/             # Jobdanmark.dk (Denmark)
│   ├── jobindex-search/               # Jobindex.dk (Denmark)
│   ├── jobnet-search/                 # Jobnet.dk (Denmark, government portal)
│   ├── linkedin-search/               # LinkedIn public job listings (country-agnostic)
│   └── freehire-search/               # freehire.me tech job aggregator (multi-market, REST API)
├── cv/
│   └── main_example.tex               # moderncv LaTeX template
├── cover_letters/
│   ├── cover.cls                      # Custom cover letter LaTeX class
│   ├── cover_example.tex              # Example cover letter (structural reference + CI smoke test)
│   └── OpenFonts/                     # Lato + Raleway fonts
├── templates/                         # Custom templates registered via /add-template
│   └── README.md                      # Folder layout instructions
├── documents/                         # Career source materials for /setup Path A and /expand
│   ├── README.md                      # Folder layout instructions
│   ├── cv/                            # Master CV (PDF or .tex)
│   ├── linkedin/                      # LinkedIn profile export (PDF)
│   ├── diplomas/                      # Degree certificates and transcripts
│   ├── references/                    # Reference letters
│   └── applications/                  # Past application records (<company>_<role>/)
├── .github/workflows/ci.yml           # CI: LaTeX smoke compiles, skill lint, CLI typechecks
├── salary_lookup.py                   # Salary benchmarking tool (BYO data)
├── tools/
│   ├── check_framework_version.py     # CI check: framework_version bumped when skill files change
│   ├── check_upstream_updates.py      # Preview which personalized files an upstream update touches
│   ├── convert_salary_excel.py        # Convert salary Excel to JSON
│   ├── install_portal_clis.py         # Install every discovered portal CLI (bun install)
│   ├── lint_skills.py                 # CI lint for skills, commands, settings.json
│   ├── robots_check.py                # Gate the browser-header retry against robots.txt
│   ├── security_guards.py             # CI guards: permission allowlist, gitignore rules, manifests
│   ├── upstream_triage.py             # Sort upstream commits into worth-reviewing vs probably-skip
│   ├── verify_layout.py               # Measure a compiled PDF's page layout (holes, orphans, footer collisions)
│   ├── verify_pdf.py                  # Verify a compiled PDF's page count and extractable text
│   └── README_SALARY_TOOL.md          # Salary tool setup instructions
├── job_scraper/                       # Scraper state (seen jobs, results)
├── gmail_sync/                        # /gmail-sync state (processed message IDs, last sync date)
├── upskill/                           # /upskill report output (markdown reports per run)
├── job_search_tracker.csv             # Application tracking spreadsheet
├── SETUP.md                           # Detailed setup guide
├── SETUP.es.md                        # Spanish setup guide
├── COMPATIBILITY.md                   # Runtime / OS / architecture compatibility matrix
├── COMPATIBILIDAD.md                  # Spanish compatibility matrix
├── TECHNICAL_GUIDE.md                 # How the framework works, end to end
├── GUIA_TECNICA.md                    # Spanish technical guide
├── busqueda_ia_bajosrecursoseconomicos.md  # Free/low-budget AI job-search guide (ES, + .pdf/.docx)
├── ai_low_budget_job_search.md        # Same guide in English (+ .pdf/.docx)
└── README.es.md                       # Spanish README (plus .es mirrors of SECURITY/CONTRIBUTING/CHANGELOG/AGENTS)
```

## How `/apply` works

The `/apply` command runs a **drafter-reviewer workflow** with mandatory PDF compilation:

1. **Parse** the job posting (URL or text)
2. **Evaluate fit** against your profile (skills, experience, culture, location, career alignment)
3. **Draft** a tailored CV and cover letter in LaTeX
4. **Spawn a reviewer agent** that researches the company and critiques the drafts
5. **Revise** based on the reviewer's feedback
6. **Compile and inspect** both PDFs: lualatex for the CV, xelatex for the cover letter. Claude reads the rendered pages and iterates on the LaTeX until the CV is exactly 2 pages with no orphaned entry titles, and the cover letter is exactly 1 page with the signature visible and fonts consistent.
7. **ATS-check the CV**: extract the PDF's text layer (`pdftotext`, optional dependency) and verify it the way an ATS parser sees it — contact details present as literal text, no garbled glyphs, sane reading order — then score the posting's keyword coverage against the extraction. Keywords the profile genuinely supports get added; genuine gaps stay visible, never stuffed.
8. **Present** the final output with a verification checklist

All claims in the CV and cover letter are verified against your actual profile. The system never fabricates skills or experience.

### What makes this workflow different

- **PDF verification loop.** Most LaTeX-resume templates produce "looks fine in the .tex" output that breaks in the PDF: job titles orphan to the next page, cover letters spill onto page 2, bullet fonts silently fall back to the body font. The `/apply` command compiles and visually inspects every PDF and applies targeted fixes (`\needspace`, `\enlargethispage`, font-matching wrappers for list items) until the layout is clean. This runs automatically on every application.
- **ATS verification on the PDF text layer.** An ATS reads the PDF's embedded text, not the rendered page — and LaTeX can silently produce PDFs whose text extracts as garbage (icon glyphs where the email should be, interleaved lines from multi-column layouts). `/apply` extracts the compiled CV's text layer with `pdftotext` and verifies contact details, reading order, and the posting's keyword coverage against what a parser actually sees. Honesty rule enforced: a keyword the profile doesn't support is acknowledged as a gap, never stuffed in.
- **Relevance-weighted CV cutting.** When a CV overflows 2 pages, the workflow does not cut mechanically from the "oldest" section. It scores each candidate line by (a) relevance to the target posting, (b) uniqueness in the document, and (c) whether the cover letter depends on it, and cuts the lowest-total-score line first. An older-role bullet that hits posting keywords survives ahead of a recent-role bullet that does not.
- **Drafter-reviewer separation.** The drafter writes; a second Claude agent, spawned with a fresh context, researches the company and critiques the drafts. The drafter then revises. This catches missed keywords, weak framing, and generic language that a single pass often leaves in.
- **Token-efficient reviewer dispatch.** The reviewer agent receives drafts inline rather than re-reading them, and the verification checklist runs once at the end of the workflow rather than being duplicated by both agents. Note: the new compile-and-inspect step in Step 5 spends some of those savings on PDF rendering and layout iteration — the workflow trades some end-to-end token cost for a real reduction in broken PDFs reaching the user.

## Customization

### Which files to edit manually

If you prefer editing files directly instead of using `/setup`:

| File | What to change |
|------|---------------|
| `CLAUDE.md` | Your full profile (name, education, experience, skills, goals) |
| `01-candidate-profile.md` | Structured version of your CV data |
| `02-behavioral-profile.md` | Your behavioral assessment or self-assessment |
| `04-job-evaluation.md` | Skill match areas, career goals, motivation filters |
| `05-cv-templates.md` | Profile statement templates for different role types |
| `07-interview-prep.md` | Your STAR examples from actual experience |
| `search-queries.md` | Job search queries for your skills and location |

### Updating your search queries

As your priorities evolve, you can reconfigure just the job search without re-running the full profile setup:

```
/setup --section search
```

This re-runs the search configuration interview: which roles to target, which skills to search for, which locations, and which portals. It also suggests role types you may not have considered based on your profile.

### Custom templates

The CV uses [moderncv](https://ctan.org/pkg/moderncv) (banking style). The cover letter uses a custom `cover.cls` with Lato/Raleway fonts. Both are LaTeX — the reference engine this repo ships and maintains.

To use your own template instead — LaTeX, [Typst](https://typst.app/), or any other toolchain that compiles to PDF from the command line — run:

```
/add-template
```

Point it at your source file (a `.tex` file plus any `.cls`/`.sty` files or bundled fonts; a `.typ` file plus any local packages; or an equivalent for another toolchain). The command interviews you for the template's instructions — source extension, compile command, fonts and where they live, style rules to preserve, hard page limit — stores everything under `templates/`, runs a mandatory test compile, and activates the template so `/apply` drafts and compiles from it. Templates are stored with `[PLACEHOLDER]` tokens instead of personal data, so they're safe to commit and share.

- `/add-template --list` shows registered templates
- `/add-template --use <name>` switches between them
- `/add-template --use default` reverts to the stock moderncv / cover.cls templates

If you prefer doing it by hand, the manual route still works: update the guidance in `05-cv-templates.md` and `06-cover-letter-templates.md`.

### Job search tools

**Spanish portals ship in this fork.** `.agents/skills/` includes:

- **`tecnoempleo-search`** — Tecnoempleo (tecnoempleo.com), Spain's IT/telecom job board, parsed from its public result pages, **zero runtime dependencies**. Personal use only: keep volume low. See `.agents/skills/tecnoempleo-search/SKILL.md`.
- **`infojobs-search`** — InfoJobs (infojobs.net), Spain's largest general board, through its **official developer API** (free registration at [developer.infojobs.net](https://developer.infojobs.net); the CLI reads `INFOJOBS_CLIENT_ID` and `INFOJOBS_CLIENT_SECRET` from the environment and fails with `MISSING_CREDENTIALS` when they are unset). See `.agents/skills/infojobs-search/SKILL.md`.

- **`indeed-search`** — Indeed (indeed.com), one of the world's largest job boards covering every sector and country, useful for Spain-specific searches across all industries. Personal use only: keep volume low. See `.agents/skills/indeed-search/SKILL.md`.

- **`infoempleo-search`** — Infoempleo (infoempleo.com), a long-established Spanish job board covering every sector and city in Spain. Personal use only: keep volume low. See `.agents/skills/infoempleo-search/SKILL.md`.

- **`ticjob-search`** — Ticjob (ticjob.es), a Spanish technology and IT job board covering software development, data, DevOps, cybersecurity and cloud roles across Spain. Personal use only: keep volume low. See `.agents/skills/ticjob-search/SKILL.md`.

- **`disjob-search`** — Disjob (disjob.com), a Spanish job board focused on inclusive employers (candidates with disabilities) across all sectors and provinces, searched via a POST form with server-rendered results. Personal use only: keep volume low. See `.agents/skills/disjob-search/SKILL.md`.

- **`domestika-search`** — Domestika (domestika.org), a Spanish creative job board with public Atom feed (`/es/jobs.atom`), covering design, motion, UX, illustration and creative roles; parsed server-side from the feed plus HTML detail pages. Personal use only: keep volume low.

- **`eures-search`** — EURES (europa.eu/eures), the European Employment Services portal with a documented REST API (POST search, GET detail), covering EU-wide including Spanish public-sector and cross-border roles. Personal use only: keep volume low. See `.agents/skills/eures-search/SKILL.md`.

- **`itjobs-search`** — ITJobs (itjobs.es), a Spanish technology job board covering software, data, DevOps, cybersecurity, cloud and SAP roles across Spain; parsed from server-rendered HTML search results. Personal use only: keep volume low. See `.agents/skills/itjobs-search/SKILL.md`.

- **`jobfluent-search`** — JobFluent (jobfluent.com), a Spanish technology job board with a public JSON API (`/es/empleos.json`), covering software, data, DevOps, product and tech roles across Spain. Personal use only: keep volume low. See `.agents/skills/jobfluent-search/SKILL.md`.

- **`jobtoday-search`** — JobToday (jobtoday.com), a high-volume Spanish job board covering hospitality, retail, logistics, admin and many other sectors; parsed from server-rendered Next.js pages with embedded JSON. Personal use only: keep volume low. See `.agents/skills/jobtoday-search/SKILL.md`.

- **`trabajos-search`** — Trabajos.com (trabajos.com), one of Spain's longest-running general job boards covering every sector across all provinces, searchable by keyword and province/city; parsed from server-rendered HTML. Personal use only: keep volume low. See `.agents/skills/trabajos-search/SKILL.md`.

- **`serveo-search`** — Serveo (jobs.serveo.com), the official careers portal of Serveo, a large Spanish infrastructure, facility management and services company, covering maintenance, energy, transport, healthcare, engineering and administration roles across Spain; parsed from a server-rendered SAP SuccessFactors career site. Personal use only: keep volume low. See `.agents/skills/serveo-search/SKILL.md`.

- **`trabajarenlopublico-search`** — Trabajar en lo público (trabajarenlopublico.com), a community portal aggregating Spain's open public-sector selection processes (convocatorias, oposiciones and bolsas de trabajo) for state, regional and local administration, health, education, police, justice, universities and public companies; parsed from the server-rendered "Convocatorias en plazo" listing. Personal use only: keep volume low. See `.agents/skills/trabajarenlopublico-search/SKILL.md`.

- **`talent-search`** — Talent.com (es.talent.com), the Spanish edition of a global job aggregator indexing postings from thousands of employers and ATS feeds across every sector and all provinces, searchable by keyword, province/city or remote mode; parsed from server-rendered HTML plus the `schema.org` `JobPosting` JSON-LD embedded in detail pages. Personal use only: keep volume low. See `.agents/skills/talent-search/SKILL.md`.

- **`turijobs-search`** — Turijobs (www.turijobs.com), Spain's leading tourism & hospitality job board (hotels, restaurants, catering, travel agencies, campsites, cruises), searchable by job title, area, sector, city or region; parsed from the `__NEXT_DATA__` JSON embedded in every server-rendered Next.js page. Personal use only: keep volume low. See `.agents/skills/turijobs-search/SKILL.md`.
- **`jobrapido-search`** — Jobrapido (es.jobrapido.com), a large Spanish job aggregator; search by keyword/city, detail from the server-rendered job page. Personal use only: keep volume low; only the first page is reachable (pagination params are disallowed by robots.txt). See `.agents/skills/jobrapido-search/SKILL.md`.
- **`jobijoba-search`** — Jobijoba (www.jobijoba.es), a large Spanish job aggregator; search by keyword/city/province, detail from the first-party (robots-allowed) offer page with full description. Personal use only: keep volume low; search endpoint disallowed for generic crawlers. See `.agents/skills/jobijoba-search/SKILL.md`.
- **`oficinaempleo-search`** — Oficina Empleo (www.oficinaempleo.com), a Spanish job board; search by keyword (location filter client-side), detail from the JSON-LD JobPosting page. See `.agents/skills/oficinaempleo-search/SKILL.md`.
- **`studentjob-search`** — StudentJob (www.studentjob.es), a job board for students and young professionals (internships, first jobs, part-time and temporary roles) but also regular vacancies; search by keyword, detail with full description, company, location and date. See `.agents/skills/studentjob-search/SKILL.md`.
- **`michaelpage-search`** — Michael Page (www.michaelpage.es), a recruitment firm's job board; search by keyword, detail from JSON-LD JobPosting with full description, company, location and date. See `.agents/skills/michaelpage-search/SKILL.md`.
- **`hosco-search`** — Hosco (www.hosco.com), a hospitality-focused job board (hotels, restaurants, catering, events, tourism); search by keyword, detail from JSON-LD JobPosting with full description, company, location and date. See `.agents/skills/hosco-search/SKILL.md`.
- **`randstad-search`** — Randstad (www.randstad.es), a recruitment firm's job board; search by keyword, detail with full description (lenient JSON-LD parsing), company, location and date. See `.agents/skills/randstad-search/SKILL.md`.
- **`primerempleo-search`** — Primerempleo (www.primerempleo.com), a job board for students and young professionals (internships, first jobs, temporary roles) but also regular vacancies; search by keyword (client-side title filter), detail from JSON-LD JobPosting with full description, company, location and date. Note: detail requires the full URL from search results. See `.agents/skills/primerempleo-search/SKILL.md`.
- **`linkedin-search`** and **`freehire-search`** — the country-agnostic tools, already useful for Spain (`-l "Madrid, Spain"`, `--country ES`).

The four Danish CLI tools (Jobbank, Jobdanmark, Jobindex, Jobnet) remain as worked examples of the pattern; they ship disabled (`enabled: false`) and stay off in this fork. To add another board for Spain — or any other market — run:

```
/add-portal
```

Give it your local job board's URL. The command investigates the portal (search-URL pattern, result-page structure, robots.txt/access rules), scaffolds a CLI skill with the same structure, commands, and output contract as the shipped ones, and test-runs a live query before registering anything. Auth-walled portals are declined, and portals with restrictive terms get a prominent personal-use-only warning in the generated skill. The generated skill is market-specific and lives in your fork; the generator itself is the universal part.

Maintaining a fork adapted to your market or language? Add it to the [Community forks & adaptations](https://github.com/MadsLorentzen/ai-job-search/discussions/78) thread so others can find it.

For **country-agnostic** starting points that work in Spain and elsewhere, the repo ships two portal skills alongside the Danish demos:

- **`linkedin-search`** — built on LinkedIn's public, unauthenticated `jobs-guest` endpoints. Field-agnostic, **zero runtime dependencies** (runs with just `bun`), and takes the search location as an explicit flag, so it works for any market out of the box (`-l "Berlin, Germany"`, `-l "Mumbai, Maharashtra, India"`, `-l "Remote"`, …). Intended for **personal use only** — automated access is against LinkedIn's Terms of Service, so keep volume low. See `.agents/skills/linkedin-search/SKILL.md`.
- **`freehire-search`** — queries the [freehire.me](https://freehire.me) aggregator's public REST API (JSON, no API key). Tech-focused (software, data, engineering, DevOps, remote), multi-market via facet flags (`--region`, `--country`, `--remote`), and **zero runtime dependencies**. Unlike the HTML-scraping Danish portals, results come back structured (skills, seniority, category). The backend is MIT-licensed and [self-hostable](https://github.com/strelov1/freehire) — point `FREEHIRE_API_URL` at your own instance if you prefer. See `.agents/skills/freehire-search/SKILL.md`.

### Extending the framework: portals, templates, criteria - and borrowing from other forks

Everything above adds up to an extension model, so here it is stated plainly. The framework has three extension points, and none of them require touching upstream:

1. **Portal skills** - the module system for job boards. Every `*-search` skill is a self-contained folder under `.agents/skills/` with the same contract (a `search`/`detail` CLI, `--format json|table|plain` output, an `enabled:` flag in its `SKILL.md`, its own tests). `/scrape` auto-discovers any installed skill that follows the contract - nothing to register, nothing to wire up. `/add-portal` generates new ones; the [community portal index](https://github.com/MadsLorentzen/ai-job-search/discussions/78) catalogs the ones other forks have built.
2. **Document templates** - `/add-template` registers any CV or cover-letter toolchain that compiles to PDF from the command line, LaTeX or otherwise.
3. **Evaluation criteria** - deal-breakers and preferences in your profile are free-form, and the evaluation rubric scores against whatever you put there. "Strong parental-leave terms", "minimum salary X per my union's scale", "no on-call" - each is one profile line, no code, and it carries real weight in `/rank` and `/apply` fit evaluations. Language is the one deal-breaker type with dedicated, structured handling: `/setup` captures every language you work in and your level (asked directly, or inferred from your CV/LinkedIn export) into a `Languages` table, and the Language Gate (`04-job-evaluation.md`) hard-rejects a posting that requires a language you haven't declared at all, while flagging - not auto-rejecting - one that asks for a higher level than you declared in a language you do work in, so a borderline case (a strict "fluent" bar against your own B1/B2, say) gets your judgment instead of a silent drop.

**Borrowing a portal skill from another fork** is the intended way to get a board that upstream doesn't ship: find it in the [portal index](https://github.com/MadsLorentzen/ai-job-search/discussions/78), open that fork, and copy the one folder into your own `.agents/skills/`. Before you run it:

- **Read the code.** All of it - these CLIs run pre-approved on your machine (`.claude/settings.json` allowlists them) against your career data. Check that the only network calls go to the job board it claims to search, that `package.json` has no `dependencies` and no lifecycle scripts (`postinstall` etc.), and that nothing reads or writes outside its own folder.
- **Run its tests offline** (`bun test` in the skill's `cli/` directory) - a well-built skill's tests pass with no network access.
- Check the `enabled:` flag and the skill's own ToS notes.

The copy step is manual on purpose. Your settings already allow installed portal skills to run without asking each time - so an installer that fetched them from third-party repos for you would skip the one check that matters: you, reading the code first. There isn't one, and that's a security decision rather than a missing feature.

Market-specific *data sources* (a national salary database, local award-rate tables) follow the same pattern as portals: they belong in a market fork, shared via [#78](https://github.com/MadsLorentzen/ai-job-search/discussions/78), not upstream.

### Salary benchmarking

The salary tool works with any salary data you provide (union statistics, Glassdoor exports, personal research, etc.). See `tools/README_SALARY_TOOL.md` for the expected format and setup. If you don't have salary data, the salary step is simply skipped.

### Starting over

To wipe your profile data and start fresh:

```
/reset profile    # clears skill files, preserves framework rules
/reset documents  # deletes files from documents/ folder
/reset all        # both
```

`/reset` shows exactly what will be deleted and requires you to type `RESET` to confirm. Nothing is deleted until you do.

### Staying up to date

Upstream moves fast. Rather than pulling raw `master` and hoping, update your fork to a tagged [release](../../releases) - a vetted checkpoint described in [CHANGELOG.md](CHANGELOG.md). `python3 tools/check_upstream_updates.py` previews exactly which of your personalized files an update touches before you merge, and `python3 tools/upstream_triage.py` sorts the commits you're behind into "worth reviewing" vs "probably skip" (a weekly workflow can post this to a rolling issue). Full walkthrough in [SETUP.md, section 8](SETUP.md#8-pulling-upstream-updates-into-your-fork).

## Tips for better results

### Profile depth matters

The single biggest factor in output quality is how much detail you put into your profile. A thin profile produces generic applications; a detailed one enables genuinely tailored results.

- **Role descriptions:** Don't just list job titles. Describe what you actually did in each position: specific projects, tools used, responsibilities, and measurable achievements. The more material you provide, the more precisely the system can reframe your experience for different roles.
- **Skills in context:** Instead of listing "Python" or "project management," describe how and where you applied them. "Built ML pipelines for customer churn prediction in Python using scikit-learn" gives the system far more to work with than "Python, machine learning."
- **All onboarding paths work:** Whether you point `/setup` at your `documents/` folder, paste a single CV, or walk through the interview, the principle is the same: richer input produces sharper output.

### Career path discovery

The framework supports two distinct modes of job searching:

- **Explicit targeting:** You know which roles or sectors you want. The system helps refine and prioritize based on fit.
- **Latent opportunity discovery:** By analyzing your full history (not just job titles, but the actual work you did), the system can surface career paths you haven't considered. Transferable skills that map to unexpected industries, patterns in what you enjoyed or excelled at, or emerging roles that combine your domain expertise with new technology.

To get the most from this, invest time during `/setup` in describing not just your experience, but what energized you, what drained you, and what you'd want more of. This context directly shapes how the system evaluates fit and which roles it surfaces during `/scrape`.

## Running this with little or no money

Every AI runtime in this fork's compatibility matrix has a free tier, and the workflow itself costs
nothing to run — the only paid ingredient upstream ever assumed was Claude Code. Start with:

- **[busqueda_ia_bajosrecursoseconomicos.md](busqueda_ia_bajosrecursoseconomicos.md)** (Spanish) /
  **[ai_low_budget_job_search.md](ai_low_budget_job_search.md)** (English) — how to register for the
  free tier of every relevant AI, how to install the free command-line agents on Windows, Linux and
  macOS, how to run a local model with **Ollama** (including on machines below 8th-gen — and below
  5th-gen — Intel, with the model/RAM table), Ollama's alternatives (LM Studio, Jan, GPT4All,
  llamafile, LocalAI, KoboldCpp, …), Google Antigravity and its alternatives, and a realistic 30-day
  plan at €0. Also available as `.docx` and `.pdf` (generated with `python3 tools/md_to_docx.py`).
- **[COMPATIBILITY.md](COMPATIBILITY.md)** — which agent to drive it with, on which OS and CPU
  architecture, and which ones are genuinely free.
- **`python3 tools/check_platform.py`** — prints what your machine can run (Python tools, Bun CLIs,
  Node fallback, LaTeX) and what to install next.

## Contributing

Thinking about a PR? Read [CONTRIBUTING.md](CONTRIBUTING.md) first - it explains what gets merged, what lives in forks, and why. The Spanish version is [CONTRIBUTING.es.md](CONTRIBUTING.es.md). Note that this repository is a **market fork**: Spanish portal skills, Spanish documentation and the compatibility guides belong here, while upstream stays a country-agnostic template.

## Acknowledgements

- [Mikkel Krogholm](https://github.com/mikkelkrogsholm) ([skills repo](https://github.com/mikkelkrogsholm/skills)) for the job search CLI skills
- Built with [Claude Code](https://claude.com/claude-code) by [Anthropic](https://anthropic.com)
- Spain adaptation maintained in [BENDER35/ai-job-search-spain-freever](https://github.com/BENDER35/ai-job-search-spain-freever)

## License

MIT, copyright Mads Lorentzen and [ai-job-search contributors](https://github.com/ai-job-search-dev/ai-job-search/graphs/contributors). See [LICENSE](LICENSE).

## Uso en Windows

- **WSL2 (recomendado):** `wsl --install`, después abre Ubuntu y ejecuta los scripts `.sh` como en Linux.
- **PowerShell nativo:** los scripts de espejo tienen versión `.ps1` en `scripts/`:

```powershell
$env:GITLAB_TOKEN = "tu-token-de-gitlab"
.\scripts\mirror-to-gitlab.ps1
$env:GH_TOKEN = "tu-token-de-github"
.\scripts\mirror-to-github.ps1
```

- Si el script principal solo existe en Bash, ejecútalo desde WSL o Git Bash.


## Uso en Android

- **Termux (recomendado):** instala Termux desde F-Droid y ejecuta `pkg update && pkg install git openssh`; después clona el repositorio con `git clone <url>`.
- **Scripts de espejo para Termux:** están en `scripts/` con el sufijo `.termux.sh`:

```bash
export GITLAB_TOKEN="tu-token-de-gitlab"
./scripts/mirror-to-gitlab.termux.sh
export GH_TOKEN="tu-token-de-github"
./scripts/mirror-to-github.termux.sh
```

- Los scripts `.sh` originales también funcionan en Termux. Si alguna herramienta requiere escritorio, usa `proot-distro install ubuntu`.


## Versión Windows (.NET)

El espejo también está implementado en C#/.NET 10 en `dotnet/MirrorNet`:

```powershell
cd dotnet\MirrorNet
dotnet publish -c Release -r win-x64 --self-contained false
$env:GITLAB_TOKEN = "tu-token-de-gitlab"
.\bin\Release\net10.0\win-x64\publish\MirrorNet.exe --to=gitlab
$env:GH_TOKEN = "tu-token-de-github"
.\bin\Release\net10.0\win-x64\publish\MirrorNet.exe --to=github
```

Los repositorios de destino ya vienen configurados en `mirror.json`; también puedes indicarlos con `--repo=owner/name.git`.

<!-- PLATAFORMAS:INICIO -->
## Plataformas: Windows · Android (APK) · Termux y espejo GitHub <-> GitLab

| Plataforma | Versión en este repo | Uso |
|---|---|---|
| Linux | Programa principal del repo (`salary_lookup.py`) | Ejecuta el programa como indica el README principal |
| Windows | `windows/ai-job-search-spain-freever.cmd` / `windows/ai-job-search-spain-freever.ps1` | `powershell -ExecutionPolicy Bypass -File windows\ai-job-search-spain-freever.ps1 --list` · `windows\ai-job-search-spain-freever.cmd` |
| Android (APK) | `android/ai-job-search-spain-freever.apk` (WebView + puente a Termux) | Instala el APK y pulsa «Ejecutar en Termux» (requiere Termux de F-Droid) |
| Termux | `termux/ai-job-search-spain-freever.sh` | `bash termux/ai-job-search-spain-freever.sh --install` · `bash termux/ai-job-search-spain-freever.sh --list` · `bash termux/ai-job-search-spain-freever.sh --run 1` |

- **Espejo bidireccional automático:** GitHub: https://github.com/BENDER35/ai-job-search-spain-freever · GitLab: https://gitlab.com/BENDER_5000/ai-job-search-spain-freever
- GitLab → GitHub: *push mirror* nativo de GitLab (Settings → Repository → Mirroring) + respaldo `mirror-pull-gitlab.yml`.
- GitHub → GitLab: workflow `mirror-to-gitlab.yml` + `scripts/mirror.sh --to gitlab` (sin `--force`; si diverge, avisa).
- Verificar sin escribir: `bash scripts/mirror.sh --to gitlab --verify` y `bash scripts/mirror.sh --to github --verify`.
- Detalle completo y comandos de compilación: [`PLATAFORMAS.md`](PLATAFORMAS.md).
<!-- PLATAFORMAS:FIN -->
