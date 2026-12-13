# pnm-widget

Paul&Mark AI 문의 위젯 운영 배포본.

- 버전 폴더(v21 등)는 한 번 올리면 고치지 않는다. 바꿀 일이 있으면 새 폴더(v22)를 만들고, 아임웹 코드의 주소를 새 폴더로 바꾼다.
- 개발·미리보기는 paulnmark-site-preview 저장소에서 한다. 여기에는 검증된 파일만 복사한다.
- 강사료 금액은 어떤 파일에도 넣지 않는다. 예산 구간별 상태(가능/협의/어려움)만 assets/fit.js 에 있다.

## 아임웹 삽입 코드 (최신: v23. 아임웹이 아직 v22를 가리키면 아래로 교체)

```html
<div id="pnm-ai-inquiry"></div>
<link rel="stylesheet" href="https://paulnmark-dev.github.io/pnm-widget/v23/embed/widget.css">
<script src="https://paulnmark-dev.github.io/pnm-widget/v23/embed/widget.js" defer></script>
```

## 버전 기록

- v21 (2026-12-13): 운영 저장소 분리, 강사료 금액 제거(예산 구간별 상태만), GA4 이벤트, lead_id.
- v22 (2026-12-13): 자동 전송 제거(버튼으로만 전송), 배지 "조건상 추천", 이메일 선택 안내, ?mode=staff 로 일반 문의 탭 바로 열기.
- v23 (2026-12-13): GA4로 보내는 이벤트(lead_submit, general_form_submit)에서 lead_id 제거. lead_id는 문의 시트에만 저장. 화면과 동작은 v22와 같음.
