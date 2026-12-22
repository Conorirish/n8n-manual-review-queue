# Pausar un flujo de n8n para revisión manual

[Guía en inglés](../../README.md) · [Revisión técnica](../../REVIEW.md)

## Introduction

La decisión queda en manos del revisor. Solo se probaron el código y las conexiones. Falta verificar la importación, la reanudación y el tiempo de espera en n8n. No hay llamadas a [CapSolver](https://www.capsolver.com/?utm_source=github&utm_medium=referral&utm_campaign=n8n-manual-review-queue&utm_content=repository-readme) ni se necesitan claves.

Importa src/workflow.json en un entorno aislado y ejecútalo manualmente sin activarlo. Cuando QA-042 se detenga, el responsable elige Escalate en el formulario. El resultado es escalated. No se envían mensajes externos.

```sh
node --test tests/workflow.test.mjs
```

clear omite la revisión y failed la solicita. Comprueba que tras diez minutos sin respuesta aparezca unresolved. Las pruebas con Node.js 22 o posterior verifican el código y las conexiones. Valida la reanudación en n8n.

## Conclusion

Usa solo datos ficticios o autorizados. El ejemplo funciona sin [CapSolver](https://www.capsolver.com/?utm_source=github&utm_medium=referral&utm_campaign=n8n-manual-review-queue&utm_content=repository-readme).

## Maintainer note

This example is part of CapSolver’s developer education work. Engineering review is pending.

Developer sharing CapSolver integration examples.

## License

[MIT](../../LICENSE)
