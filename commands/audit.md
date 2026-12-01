---
description: Run a read-only release audit with spec-reviewer and wait for approval
argument-hint: [optional scope]
---

Delegate a full audit to the `spec-reviewer` subagent. Scope: $ARGUMENTS (whole project if empty).

- Application code stays read-only. The only output is `docs/QA_REPORT.md`.
- Do not audit it yourself, edit the verdict, or fix findings.
- When it returns, show the verdict, "What Works", "What Does Not Work", and anything not verified.
- Ask me to approve `docs/QA_REPORT.md`, then stop. Do not continue or declare completion until I explicitly approve.
