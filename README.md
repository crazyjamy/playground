# [Playground](https://crazyjamy.github.io/playground/)

공개 가능한 정적 테스트 사이트를 폴더별로 관리한다. main에 푸시하면 GitHub Pages가 배포한다.

## [별이 머무는 곳](https://crazyjamy.github.io/playground/dustgame/)

원본은 crazyjamy/dustgame의 codex/vercel-preview 브랜치다. 게임 원본과 Vercel 배포는 변경하지 않는다. 같은 상위 폴더에 dustgame 저장소를 두고 Node 22 이상에서 다음 명령으로 갱신한다.

```sh
bash scripts/update.sh
git status --short
```

원본 테스트 통과 후 임시 사본에서 테스트용 저장 키와 연습 모드 경로를 적용하고 방문 통계를 끈다. 빌드 결과로 dustgame/을 교체하므로 직접 수정하지 않는다. VERSION.json의 sourceCommit과 변경 파일을 확인하고 테스트한 후 커밋하고 푸시한다. 원본 브랜치만 업데이트하면 이 사본은 갱신되지 않는다.

공개판과 같은 출처이므로 저장 키 접두사는 실수로 기록이 겹치는 것을 막는 용도다. 신뢰할 수 있는 코드만 배포한다. 게임의 이용 조건은 dustgame/LICENSE 및 LICENSES.md를 따른다.
