# n8n 작업을 일시 중지하고 담당자 검토 받기

[영문 안내](../../README.md) · [기술 검토](../../REVIEW.md)

## Introduction

검토자가 직접 결정합니다. 코드와 노드 연결만 로컬에서 테스트했습니다. n8n에서 가져오기, 양식 제출 후 재개 및 시간 초과는 아직 검증하지 않았습니다. [CapSolver](https://www.capsolver.com/?utm_source=github&utm_medium=referral&utm_campaign=n8n-manual-review-queue&utm_content=repository-readme) 호출이나 API 키가 필요하지 않습니다.

격리된 테스트 환경에 src/workflow.json을 가져온 후 비활성 상태에서 수동 실행합니다. QA-042가 멈추면 담당자가 양식에서 Escalate를 선택합니다. 결과는 escalated이며 외부 메시지는 보내지 않습니다.

```sh
node --test tests/workflow.test.mjs
```

clear는 검토를 건너뛰고 failed는 검토를 요청합니다. 10분간 응답이 없을 때 unresolved가 되는지 확인합니다. Node.js 22 이상에서 코드와 연결만 검사합니다. 재개 동작은 n8n에서 확인하세요.

## Conclusion

가상 데이터 또는 허가된 데이터만 사용하세요. 이 예제는 [CapSolver](https://www.capsolver.com/?utm_source=github&utm_medium=referral&utm_campaign=n8n-manual-review-queue&utm_content=repository-readme) 없이 작동합니다.

## Maintainer note

This example is part of CapSolver’s developer education work. Engineering review is pending.

Developer sharing CapSolver integration examples.

## License

[MIT](../../LICENSE)
