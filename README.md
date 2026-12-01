# ai4se-sdd-harness

A Claude Code plugin for Spec-Driven Development: Kroma-style docs, specialist agents, and a QA gate that needs human approval.

## Architecture

```text
Orchestrator (main session)
  -> Discovery / Kroma Docs      sdd-kroma-docs
  -> Benchmark & ADR             architect-backend
  -> Parallel Build              architect-backend | frontend-craft
  -> Read-Only QA Audit          spec-reviewer -> docs/QA_REPORT.md
  -> Human Approval Gate         you
```

The orchestrator decides when to run agents in parallel; the plugin does not schedule them.

| Component | Contents |
|---|---|
| Agents (`model: sonnet`) | `architect-backend`, `frontend-craft`, `spec-reviewer` |
| Skills | `sdd-kroma-docs`, `editorial-commerce-ui`, `systems-cv-architecture` |
| Commands | `discover`, `audit`, `postmortem` |
| Hook | After `Edit` or `Write`, runs `npm run typecheck --silent` if the root `package.json` defines `typecheck` |
| Template | `templates/CLAUDE.md` |

## Install

Inside Claude Code:

```text
/plugin marketplace add Joliepavan/ai4se-sdd-harness
```

```text
/plugin install ai4se-sdd-harness@ai4se-sdd-harness
```

Then start a new session. The hook requires Node.js.

## Usage

Plugin commands are namespaced.

```text
/ai4se-sdd-harness:discover online store for handmade prints with Gumroad licensing
```

Interviews you, then writes `docs/` and `docs/adr/ADR-001.md`.

```text
/ai4se-sdd-harness:audit checkout flow
```

Delegates to `spec-reviewer`, writes `docs/QA_REPORT.md`, and waits for your approval.

```text
/ai4se-sdd-harness:postmortem license check accepted a refunded key
```

Writes `docs/postmortems/PM-NNN.md` and a regression test, then requests an audit.

Agents are available as `ai4se-sdd-harness:<agent-name>`.

## Constitution

Plugins do not load a `CLAUDE.md` as session context. The bundled agents are told to read `templates/CLAUDE.md`. To apply it to your whole session, copy its contents into your project `CLAUDE.md` or `~/.claude/CLAUDE.md`, and change `/discover`, `/audit`, `/postmortem` there to the namespaced forms.

## Limits

- The code standards, `spec-reviewer` read-only rule, and approval gate are instructions, not technical enforcement. `spec-reviewer` has `Bash` and `Write`.
- The plugin ships no permission rules. Configure your own `ask` rules for destructive commands.
- The hook runs the project's own `typecheck` script automatically. Disable the plugin in repositories you do not trust. Shell-based file edits do not trigger it.
- If you already have the same typecheck hook in your user settings, remove one to avoid running it twice.
- SWEBOK and LGPD checks are guidance, not certification or legal advice.
