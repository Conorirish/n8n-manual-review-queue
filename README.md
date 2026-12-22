# How to Pause an n8n Workflow for Manual QA Review

English · [简体中文](docs/zh-CN/README.md) · [日本語](docs/ja/README.md) · [Español](docs/es/README.md) · [Português](docs/pt-BR/README.md) · [한국어](docs/ko/README.md)

## Introduction

A staging job stops at a verification step. The reviewer needs its ID and state, while the original payload may contain private notes. This [n8n workflow](src/workflow.json) sends a small summary to a review form inside a private test instance. Acknowledging the alert records a decision and ends the run. It never retries the protected operation.

The local tests cover code and routing only. Import, form submission and timeout behavior have not yet been verified in a running n8n instance. No [CapSolver](https://www.capsolver.com/?utm_source=github&utm_medium=referral&utm_campaign=n8n-manual-review-queue&utm_content=repository-readme) API key or network call is involved.

## Run a review

1. In an isolated test instance, use [Import from File](https://docs.n8n.io/build/manage-workflows/export-and-import) to load `src/workflow.json`. Leave the workflow inactive. No credentials or community nodes are required.
2. Open **Sample job**. The synthetic event has ID `QA-042`, state `verification_required`, and a private note. Run the entire workflow manually.
3. Inspect **Review summary**. Only `job`, `state`, and `queue` should be present. Earlier execution data can still contain the original input.
4. When **QA review** pauses, the assigned tester opens the waiting execution's form in the test environment. If the editor opens a popup, use that form. Never put the execution-specific URL in a repository or public channel.
5. Choose **Escalate** and submit. **Record outcome** should return the following object.

```json
{"job":"QA-042","state":"verification_required","result":"escalated"}
```

## Check each branch

| Input or reviewer action | Expected result |
| --- | --- |
| Change the sample state to `clear` | End at **No review** without opening a form |
| Set it to `failed` | Pause for the same QA reviewer |
| Choose **Acknowledge** | Record `acknowledged` and retain the original state |
| Wait ten minutes without submitting | Expect `unresolved` on resume with no decision |
| Supply an unrecognized state | Stop before creating a review request |

The [Wait node](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait) controls the pause. The form itself is the handoff for the operator running this demo. Escalation is a recorded label. To page a separate team, an administrator would need to configure an approved notification channel and authenticated access to the review interface.

## Test locally

```sh
node --test tests/workflow.test.mjs
```

Node.js 22+ runs the embedded JavaScript with simulated node inputs and checks the branch wiring. It does not start n8n. Record the installed n8n version, import result, form behavior, and timeout result in the [review checklist](REVIEW.md) before relying on this workflow.

## Responsible use

Use synthetic records or data you have permission to process. Keep real exports, credentials and execution links out of source control. This exercise has no external notification or verification service. Keep the editor and review form private.

## Conclusion

The reviewer records a decision, not permission to retry. Test the form and timeout in your own isolated instance before relying on either outcome. This example runs independently of [CapSolver](https://www.capsolver.com/?utm_source=github&utm_medium=referral&utm_campaign=n8n-manual-review-queue&utm_content=repository-readme).

## Maintainer note

This example is part of CapSolver’s developer education work. Engineering review is pending.

Developer sharing CapSolver integration examples.

## License

[MIT](LICENSE)
