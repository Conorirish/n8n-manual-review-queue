# Pausar um fluxo do n8n para revisão manual

[Guia em inglês](../../README.md) · [Revisão técnica](../../REVIEW.md)

## Introduction

A decisão cabe ao revisor. Apenas o código e as conexões foram testados. Ainda é preciso validar a importação, a retomada pelo formulário e o tempo limite no n8n. Não há chamadas ao [CapSolver](https://www.capsolver.com/?utm_source=github&utm_medium=referral&utm_campaign=n8n-manual-review-queue&utm_content=repository-readme) nem necessidade de chaves.

Importe src/workflow.json em um ambiente isolado e execute manualmente sem ativar o fluxo. Quando QA-042 pausar, o responsável escolhe Escalate no formulário. O resultado é escalated. Nenhuma mensagem externa é enviada.

```sh
node --test tests/workflow.test.mjs
```

clear pula a revisão e failed solicita análise. Verifique se após dez minutos sem resposta o resultado é unresolved. Os testes com Node.js 22 ou superior verificam o código e as conexões. Valide a retomada no n8n.

## Conclusion

Use apenas dados fictícios ou autorizados. O exemplo funciona sem [CapSolver](https://www.capsolver.com/?utm_source=github&utm_medium=referral&utm_campaign=n8n-manual-review-queue&utm_content=repository-readme).

## Maintainer note

This example is part of CapSolver’s developer education work. Engineering review is pending.

Developer sharing CapSolver integration examples.

## License

[MIT](../../LICENSE)
