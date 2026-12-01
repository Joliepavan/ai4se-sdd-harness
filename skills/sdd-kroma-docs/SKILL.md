---
name: sdd-kroma-docs
description: Run a discovery interview and generate Kroma-style Spec-Driven Development documentation in docs/. Use before writing production code, when starting a project or feature, or when specs are missing or outdated.
---

# SDD Kroma Docs

## 1. Inspect
Read the existing code, `docs/`, wireframes, and images. Do not ask what the files already answer.

## 2. Interview
Ask in short rounds and wait for answers:
- Problem, goals, success metrics
- Users, roles, main journeys
- Scope and non-goals
- Business rules and edge cases
- Data, personal data, LGPD legal basis, retention
- Integrations, payments, licensing
- Platforms, hosting, budget, deadline, performance
- Visual references

Never invent answers. Mark unknowns `TBD` and list them as open questions.

## 3. Generate
Write the content in the language the user chooses for project docs (ask once). Keep these file names.

| File | Content |
|---|---|
| `docs/Documentacao_Base.md` | Vision, problem, goals, audience, scope, glossary, constraints |
| `docs/Levantamento-de-Requisitos.md` | Interview record, stakeholders, journeys, open questions |
| `docs/Requisitos_e_Regras_de_Negocio.md` | `RF-NNN`, `RNF-NNN`, `RN-NNN`, priority, acceptance criteria, traceability |
| `docs/Entidades-e-Relacionamentos.md` | Entities, attributes, relationships, cardinality |
| `docs/Modelo_Relacional_Normalizado.md` | 1NF to 3NF steps, final schema, keys |
| `docs/Dicionario_de_Dados.md` | Table, column, type, nullability, constraints, description, LGPD classification |
| `docs/diagramas/*.md` | Mermaid: context, use cases (flowchart), ER, main sequences |
| `docs/sql/` | `01_ddl.sql`, `02_seed.sql`, `03_tests.sql`, only when a database applies |

Without persistent data, state "Not applicable" with the reason in the three data documents and skip `docs/sql/`.

## 4. Validate
- IDs are unique and cross-referenced.
- ER, relational model, dictionary, and DDL agree.
- Existing docs are updated, not blindly overwritten.
- Present open questions to the user.
