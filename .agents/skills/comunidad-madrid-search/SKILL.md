---
name: comunidad-madrid-search
version: 1.0.0
description: >
  Use this skill to search live job listings in the Community of Madrid (Madrid,
  España) on the official Oficina Virtual de Empleo portal. Invoke for Spanish
  job search in public administration, convocatorias, oposiciones, bolsas de
  trabajo and local government roles by province or city. English triggers: find
  a job in Madrid, Madrid job search, public administration jobs Spain, oppositions,
  look up this Comunidad de Madrid posting. Spanish triggers (frases en español):
  trabajo en Madrid, ofertas Madrid, oposición Madrid, bolsa de trabajo Madrid,
  empleo público Madrid, trabajo ayuntamiento, trabajo regional.
context: fork
enabled: true
allowed-tools: Bash(bun run .agents/skills/comunidad-madrid-search/cli/src/cli.ts *)
Query syntax: double quotes inside the argument make an exact phrase, word order included; no OR.
---