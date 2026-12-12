#!/usr/bin/env bun
// Self-contained CLI for searching jobs on Manpower (manpower.es),
// Spain's ETT and staffing company. No external CLI framework, so it runs
// anywhere `bun` is available with zero runtime dependencies.
//
// Personal use only. Manpower's robots.txt allows ordinary crawlers on
// /es/buscar-trabajo/... but disallows known AI crawler user-agents (AnthropicBot,
// Claude, GPTBot, ...). This CLI sends the honest repo-convention UA
// "Mozilla/5.0 (compatible; manpower-cli/1.0)" and keeps volume low.

import { runSearch, resolveLocation, type SearchOpts } from "./commands/search.js"
import { runDetail, type DetailOpts } from "./commands/detail.js"
import { provinceNames, workModeFlag } from "./helpers.js"

interface Flags {
  _: string[]
  [k: string]: string | boolean | string[]
}

function parseFlags(argv: string[]): Flags {
  const flags: Flags = { _: [] }
  const alias: Record<string, string> = { q: "query", l: "location", n: "limit" }
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i]
    if (a.startsWith("--") || a.startsWith("-")) {
      const key = alias[a.replace(/^-+/, "")] ?? a.replace(/^-+/, "")
      const next = argv[i + 1]
      if (next === undefined || next.startsWith("-")) {
        flags[key] = true
      } else {
        flags[key] = next
        i++
      }
    } else {
      ;(flags._ as string[]).push(a)
    }
  }
  return flags
}

function parseArgs(): Flags {
  return parseFlags(process.argv.slice(2))
}

export async function main(): Promise<void> {
  const flags = parseArgs()

  if (flags.help || flags.h) {
    console.log(`Usage: bun run src/cli.ts [search|detail] [options]

Options:
  --query <text> / -q <text>   Keywords for the job search (required for search)
  --location <place> / -l <place>  Province or city name, or "Remote"
  --remote <mode>              remote | onsite | hybrid (client-side filter)
  --jobage <days>              Keep postings published within N days
  --page <n>                   1-indexed page (default 1)
  --limit <n> / -n <n>         Cap results emitted (client-side)
  --format json|table|plain    Output format (default json)
  --help / -h                  Show this help message`)

    process.exit(0)
  }

  if (!flags.query) {
    console.error("Error: --query is required")
    process.exit(1)
  }

  // Determine command: search or detail
  const subcommand = flags._[0] || "search"

  if (subcommand === "search") {
    const opts: SearchOpts = {
      query: flags.query,
      location: flags.location || undefined,
      jobage: flags.jobage !== undefined ? Number(flags.jobage) : undefined,
      page: flags.page !== undefined ? Number(flags.page) : 1,
      limit: flags.limit !== undefined ? Number(flags.limit) : undefined,
      format: flags.format as "json" | "table" | "plain" || "json",
    }

    const exitCode = await runSearch(opts)
    process.exit(exitCode)
  }
  else if (subcommand === "detail") {
    if (!flags.id) {
      console.error("Error: --id is required for detail command")
      process.exit(1)
    }
    const opts: DetailOpts = {
      id: flags.id,
      format: flags.format as "json" | "plain" || "plain",
    }
    const exitCode = await runDetail(opts)
    process.exit(exitCode)
  }
  else {
    console.error(`Error: unknown subcommand "${subcommand}". Use search or detail.`)
    process.exit(1)
  }
}

main().catch((e) => {
  console.error("Unhandled error:", e)
  process.exit(1)
})
