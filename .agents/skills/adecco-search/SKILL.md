---
name: adecco-search
version: 1.0.0
description: >
  Use this skill to search live job listings in Spain on Adecco (adecco.es),
  a major European ETT and staffing company. Invoke for Spanish job search
  across any sector — administration, logistics, industry, commerce, office
  roles, and banca — by province, city, or remote mode. English triggers: find
  a job in Spain, Spanish job search, jobs Madrid, jobs Barcelona, administration
  jobs Spain, remote jobs Spain, banca jobs Spain, look up this Adecco posting.
  Spanish triggers (frases en español): buscar trabajo en España, ofertas de
  empleo, trabajo Madrid, trabajo Barcelona, trabajo administrativo, trabajo
  logistico, trabajo industrial, trabajo banca, trabajo remoto, teletrabajo,
  empleo por provincias, ofertas de empleo sin experiencia, media jornada.
context: fork
enabled: true
allowed-tools: Bash(bun run .agents/skills/adecco-search/cli/src/cli.ts *)
Query syntax: double quotes inside the argument make an exact phrase, word order included; no OR.
---