# 在 n8n 里暂停任务并交给 QA 复核

[英文说明](../../README.md) · [研发验收](../../REVIEW.md)

## Introduction

示例把判断留给审核人。只在本地测试了代码和节点连线，尚未在 n8n 实例中验证导入、表单恢复与超时。 这里不调用 [CapSolver](https://www.capsolver.com/?utm_source=github&utm_medium=referral&utm_campaign=n8n-manual-review-queue&utm_content=repository-readme)，也不需要密钥。

在隔离的测试实例中导入 src/workflow.json，保持未激活。手动运行后，QA-042 会暂停。负责人打开等待表单，选择 Escalate，结果应为 escalated。只记录决定，不向外发送消息。

```sh
node --test tests/workflow.test.mjs
```

将 Sample job 改成 clear 时跳过表单。failed 进入复核。等待十分钟未选时预期为 unresolved。以下 Node.js 22+ 测试仅验证代码和连线，表单恢复及超时需在 n8n 实测。

## Conclusion

仅使用合成或获授权的数据。[CapSolver](https://www.capsolver.com/?utm_source=github&utm_medium=referral&utm_campaign=n8n-manual-review-queue&utm_content=repository-readme) 不参与这个流程。

## Maintainer note

This example is part of CapSolver’s developer education work. Engineering review is pending.

Developer sharing CapSolver integration examples.

## License

[MIT](../../LICENSE)
