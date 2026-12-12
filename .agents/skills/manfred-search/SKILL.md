---
name: manfred-search
version: 1.0.0
description: >
  Use this skill to search live job listings in Spain on Manfred (getmanfred.com),
  a tech-focused job board for startups and development roles. Invoke for Spanish
  job search in technology, development, and startup roles by province, city, or
  remote mode. English triggers: find a job in Spain, Spanish job search, jobs
  Madrid, jobs Barcelona, developer jobs Spain, remote jobs Spain, look up this
  Manfred posting. Spanish triggers (frases en español): buscar trabajo en España,
  ofertas de empleo, trabajo Madrid, trabajo Barcelona, trabajo desarrollador,
  trabajo programador, trabajo remoto, teletrabajo, empleo por provincias,
  ofertas de empleo sin experiencia, media jornada.
context: fork
enabled: true
allowed-tools: Bash(bun run .agents/skills/manfred-search/cli/src/cli.ts *)
Query syntax: double quotes inside the argument make an exact phrase, word order included; no OR.
---