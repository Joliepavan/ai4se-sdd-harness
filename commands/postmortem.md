---
description: Write a 7-step postmortem and add a regression test
argument-hint: [incident or bug description]
---

Incident: $ARGUMENTS

Create `docs/postmortems/PM-NNN.md` using the next free number. Keep it blameless and based on evidence; mark unknowns.

1. Summary
2. Impact, including any LGPD or personal data exposure
3. Timeline
4. Reproduction
5. Root Cause (5 Whys)
6. Resolution
7. Prevention and Regression Test

For step 7, write a regression test without mocks. Show that it fails without the fix and passes with it. If either cannot be shown, say so in the report. Use only local or disposable resources.

Then run `/ai4se-sdd-harness:audit` on the fix, or delegate to `spec-reviewer`, and wait for my approval.
