# Engineering review

Reviewer / date / commit / n8n and Node.js versions / outcome / remaining gaps

- [ ] Run `node --test tests/workflow.test.mjs` from a clean checkout.
- [ ] Import src/workflow.json into a private test instance. Check that all nodes load without credentials.
- [ ] Check that clear ends immediately, failed and verification_required pause, and malformed events stop.
- [ ] Verify the form shows the ID and state only, and inspect both submitted outcomes.
- [ ] Let a fresh execution wait ten minutes. Confirm it ends unresolved. Record the behavior if the installed node version differs.
- [ ] Check who can access the form, who sees execution history, and the retention policy. Never attach live form URLs.

Record observations with redacted evidence. This checklist starts unapproved.
