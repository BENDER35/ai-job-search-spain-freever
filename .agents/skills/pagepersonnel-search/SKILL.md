---
name: pagepersonnel-search
version: 1.0.0
description: >
  Use this skill to search live job listings in Spain on Page Personnel (pagepersonnel.es),
  a international recruitment consultancy specializing in banking, finance, IT, and
  support roles. Invoke for Spanish job search in specialized sectors by province,
  city, or remote mode. English triggers: find a job in Spain, Spanish job search,
  jobs Madrid, jobs Barcelona, IT jobs Spain, finance jobs Spain, look up this
  Page Personnel posting. Spanish triggers (frases en español): buscar trabajo en
  España, ofertas de empleo, trabajo Madrid, trabajo Barcelona, trabajo banca,
  trabajo finanzas, trabajo TI, trabajo remoto, teletrabajo, empleo por provincias,
  ofertas de empleo sin experiencia, media jornada.
context: fork
enabled: true
allowed-tools: Bash(bun run .agents/skills/pagepersonnel-search/cli/src/cli.ts *)
Query syntax: double quotes inside the argument make an exact phrase, word order included; no OR.
---