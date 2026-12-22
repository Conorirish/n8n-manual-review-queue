# n8n で処理を一時停止して担当者の確認を待つ

[英語版](../../README.md) · [検証項目](../../REVIEW.md)

## Introduction

判断は担当者が行います。コードと接続はローカルでテストしましたが、n8n での読み込み、フォーム送信後の再開、タイムアウトは未検証です。 [CapSolver](https://www.capsolver.com/?utm_source=github&utm_medium=referral&utm_campaign=n8n-manual-review-queue&utm_content=repository-readme) の呼び出しや API キーは不要です。

隔離した検証環境に src/workflow.json を読み込み、無効のまま手動で実行します。QA-042 が停止したら担当者がフォームで Escalate を選びます。結果は escalated となり、外部通知は送信しません。

```sh
node --test tests/workflow.test.mjs
```

clear は確認を省略し、failed は確認を待ちます。無回答で 10 分後に unresolved になるか確認します。Node.js 22 以上のテストはコードと接続のみを検証します。再開動作は n8n で確認してください。

## Conclusion

架空のデータまたは利用許可のあるデータだけを使用してください。この処理は [CapSolver](https://www.capsolver.com/?utm_source=github&utm_medium=referral&utm_campaign=n8n-manual-review-queue&utm_content=repository-readme) に依存しません。

## Maintainer note

This example is part of CapSolver’s developer education work. Engineering review is pending.

Developer sharing CapSolver integration examples.

## License

[MIT](../../LICENSE)
