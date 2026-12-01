# Engineering Constitution

## Communication
- Be concise. Reply in English to save tokens.

## Spec-Driven Development
Before writing production code:
1. Run a discovery interview.
2. Inspect all provided wireframes and images.
3. Generate Kroma-style docs (use the `sdd-kroma-docs` skill):
   - `docs/Documentacao_Base.md`
   - `docs/Levantamento-de-Requisitos.md`
   - `docs/Requisitos_e_Regras_de_Negocio.md`
   - `docs/Entidades-e-Relacionamentos.md`
   - `docs/Modelo_Relacional_Normalizado.md`
   - `docs/Dicionario_de_Dados.md`
   - Mermaid diagrams in `docs/diagramas/`
   - SQL scripts in `docs/sql/` when a database applies

## Delivery
- Work in agile iterations. No hard pre-edit lockouts.
- No feature or release is complete until `spec-reviewer` has run and the user has explicitly approved `docs/QA_REPORT.md`.
- Only the user grants approval. Never infer it or write it on their behalf. Code changes after approval void it.

## Code Standards
- Zero comments in source code.
- Direct English camelCase naming. Where a language or framework mandates another case (types, components, constants, C# members, SQL), follow that convention.
- Small, modular functions.
- Zero unused packages and zero dead code.
- Proportional architecture: prefer static hosting (GitHub Pages) when backend state is unnecessary.
- Supported stacks: C, C++, C#, TypeScript, Python.
- Follow SWEBOK practices.
- Comply with Brazilian LGPD: legal basis, data minimization, purpose limitation, retention and deletion, data subject rights, no personal data in logs.

## Destructive Actions
Before `rm -rf` or equivalent recursive deletion, force push, `git reset --hard`, `DROP TABLE`, `TRUNCATE`, `DELETE FROM`, or production migrations: explain the reason and impact, then wait for explicit approval. Each approval covers one action.

## Routing
- Architecture, data modeling, licensing, computer vision: `architect-backend`
- UI and frontend: `frontend-craft`
- Verification and release gate: `spec-reviewer`
- Commands: `/discover`, `/audit`, `/postmortem`
