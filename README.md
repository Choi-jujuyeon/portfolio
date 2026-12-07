# 최주연 포트폴리오 사이트

16:9(1920×1080) 슬라이드로 된 웹 포트폴리오입니다. 같은 사실을 두 직무 관점으로 나눠 만들었습니다.

| 파일 | 내용 |
|---|---|
| `index.html` | 버전 고르기 |
| `fe.html` | 프론트엔드 개발자 버전 (파란색) |
| `pm.html` | PM · UX 버전 (보라색) |

## 구성 (버전마다 17장)

1. 표지 · 2. 핵심 역량 · 3. 대표 성과 · 4. 기술 스킬 · 5. 걸어온 길 · 6. 이력 · 수상 · 교육 · 7. 대표 프로젝트 지도
8–15. 프로젝트 네 개 × 2장 (A: 개요 · 역할 · 기술/결정, B: 문제 해결 · 성과 · 회고)
16. 그 밖의 프로젝트 · 17. 마무리

## 보기

- 넘기기: ← → · PageUp/PageDown · Space · 마우스 휠 · 스와이프
- `T` 목차, `F` 전체 화면, 주소 끝 `#7`은 7번째 장
- `fe.html?clean` — 아래 조작 막대를 숨깁니다(직접 캡처할 때)

로컬에서 바로 열어도 되고, 글꼴은 CDN(Pretendard, Barlow Condensed)에서 받으므로 인터넷이 필요합니다.

## PDF · PNG 내보내기

```bash
# Playwright가 설치된 node_modules 경로를 PW에 넣는다
PW=<경로>/node_modules/playwright node tools/export.mjs        # 두 버전 모두
PW=<경로>/node_modules/playwright node tools/export.mjs pm     # PM만
```

- `export/fe/01.png …`, `export/pm/01.png …` — 장마다 1920×1080 PNG
- `export/최주연_포트폴리오_FE.pdf`, `..._PM.pdf` — 한 장 = 한 쪽
- 실행하면 본문 밖으로 넘친 요소가 있는지 함께 알려 줍니다

브라우저만으로는 화면 아래 막대의 **PDF 저장**(`?export&print`)을 누르고 인쇄 창에서 "PDF로 저장", 여백 없음, 배경 그래픽 켜기를 고르면 됩니다.

## 고치는 곳

- 문구 · 숫자 · 프로젝트 내용: `assets/js/slides.js`
  - `V.fe` / `V.pm` — 슬로건, 소개, 핵심 역량, 대표 성과, 기술 스킬(1 학습 · 2 활용 · 3 능숙)
  - `P` — 프로젝트 네 개. 공통 사실 + `fe` / `pm` 버전별 내용
- 디자인 · 배치: `assets/css/deck.css`
- 넘기기 · 애니메이션 동작: `assets/js/deck.js`
- 이미지: `assets/img/` (WebP)

## 배포

GitHub Pages: https://choi-jujuyeon.github.io/portfolio/ (`main` 브랜치 루트). `main`에 push하면 1분 안팎으로 반영됩니다.

- 전화번호는 공개 사이트에 올리지 않습니다. 로컬의 `assets/js/contact.local.js`(`window.PF_PHONE = '…';`)가 있을 때만 표지 · 마무리 장에 표시되고, 이 파일과 `export/`는 `.gitignore`로 저장소에서 뺐습니다.
- 그래서 로컬에서 내보낸 제출용 PDF에는 전화번호가 들어가고, 웹에서는 이메일 · GitHub만 보입니다.
