# 운세비결 프로젝트 이어서 작업 메모

## 프로젝트 위치

`C:\Users\40457\Documents\Codex\2026-12-18\new-chat`

## 현재 구현 상태

- 앱의 한국어·영어 i18n 구조가 `src/i18n/ko.js`, `src/i18n/en.js`에 있으며 `unse_lang`으로 선택 언어를 보존합니다.
- 홈 화면은 한지색 배경, 녹색 사이드바 강조, 일출·정자 배너, 파스텔 추천 카드와 은행잎 노트 스타일입니다. 배너 자산은 `outputs/hero-sunrise-pavilion.png`입니다.
- 주요 모달과 운세 둘러보기 8개 모달에 메뉴별 파스텔 색상 테마가 있습니다.
- 꿈풀이 모달은 흰색 바탕과 딥 그린·연두 포인트, 분야별 피치·블루 카드 테마입니다.
- 오늘의 띠별운세는 12개 아이콘을 사용합니다. 이미지 파일은 `outputs/images/zodiac/{rat,ox,tiger,rabbit,dragon,snake,horse,goat,monkey,rooster,dog,pig}.png`입니다.
- 타로 모달의 제목과 안내 문구는 더 큰 검정 글씨로 표시합니다.
- 신년운세 모달의 제목과 섹션·카드 소제목은 검정색입니다.
- 토정비결은 기본 기준 연도가 2027년 丁未이며, 괘 번호·점수·월별 흐름 시드에 丁未를 반영합니다. 한글 제목은 `2027년 토정비결`, 모달 안 부제목은 `2027년 토정비결 · 丁未年`, 영어 부제목은 `2027 Tojeong Reading · Jeong-mi (Fire Goat)`입니다. 한국어 출생 시진은 `술시 (19~21시)` 형식으로 표시합니다.
- 신년운세 및 주간 로또운에서 토(土) 오행 방향은 한국어 `중앙 (남서쪽)`, 영어 `Center (Southwest)`입니다.

## 주요 파일

- `outputs/index.html`: UI와 모달 스타일·렌더링
- `src/i18n/ko.js`, `src/i18n/en.js`: 한국어·영어 문구
- `src/tojeong.js`: 토정비결 계산 및 2027년 丁未 기반 데이터
- `src/new-year.js`, `src/weekly-lotto.js`: 오행별 행운 방향 데이터
- `outputs/saju-engine.js`, `outputs/i18n.js`: 배포용 빌드 파일
- `tests/saju.test.js`: 사주 및 메뉴 회귀 테스트

## 최근 검증

- `npm run build:saju` 통과
- `npm run build:i18n` 통과
- `npm run test:saju`: 19개 통과
- `node work/runtime-smoke.mjs`: 메뉴·모달 열기/닫기, 언어 전환 등 통과
- 실제 브라우저 UI와 개발자 콘솔 확인은 로컬 브라우저 권한 설정에 막혀 수행하지 못했습니다. 브라우저 권한 우회는 시도하지 않았습니다.

## 작업 상태 메모

현재 변경 사항은 작업 트리에 있으며 최근 변경을 모은 Git 커밋은 만들지 않았습니다. 이어서 작업할 때는 위 파일 상태와 최근 검증 결과를 기준으로 진행합니다.
