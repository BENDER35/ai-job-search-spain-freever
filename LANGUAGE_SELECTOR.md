# Language Selector

This repository supports multiple languages. Each language has its own mirror directory with translated documentation.

## Available Languages

| Language | Code | Mirrors |
|----------|------|---------|
| Spanish | `es` | README.es.md, SETUP.es.md, CONTRIBUTING.es.md, COMPATIBILIDAD.es.md, GUIA_TECNICA.es.md, ai_low_budget_job_search.md, ai_low_budget_job_search.pdf, busqueda_ia_bajosrecursoseconomicos.md, busqueda_ia_bajosrecursoseconomicos.pdf |
| English | `en` | README.md, SETUP.md, CONTRIBUTING.md, COMPATIBILITY.md, GUIA_TECNICA.md, ai_low_budget_job_search.md, ai_low_budget_job_search.pdf, busqueda_ia_bajosrecursoseconomicos.md, busqueda_ia_bajosrecursoseconomicos.pdf |
| Catalan | `ca` | README.ca.md, SETUP.ca.md, CONTRIBUTING.ca.md, COMPATIBILIDAD.ca.md, GUIA_TECNICA.ca.md, ai_low_budget_job_search.md (mirror), busqueda_ia_bajosrecursoseconomicos.ca.md, busqueda_ia_bajosrecursoseconomicos.pdf |
| Basque | `eu` | README.eu.md, SETUP.eu.md, CONTRIBUTING.eu.md, COMPATIBILIDAD.eu.md, GUIA_TECNICA.eu.md, ai_low_budget_job_search.md (mirror), busqueda_ia_bajosrecursoseconomicos.eu.md, busqueda_ia_bajosrecursoseconomicos.pdf |

## How to Add a New Language

1. Create the translated markdown files following the structure of the Spanish/English versions
2. Add the language to the appropriate README file's mirror section
3. Add an entry to `.github/I18N.yaml` if using automated CI18n
4. Run `python3 tools/md_to_docx.py` to regenerate DOCX/PDF editions

## Language Usage

- The framework defaults to English for code-facing documentation
- Spanish is the primary language for user-facing guides
- Catalan and Basque are available for regional users
- All language mirrors stay in sync via the mirror workflows
