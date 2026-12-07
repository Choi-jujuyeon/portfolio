/* 슬라이드 내용 — 사실은 각 저장소 README · pm-case-studies · 인적사항 정리.xlsx 기준.
   FE(프론트엔드)와 PM(PM · UX) 두 버전이 같은 사실을 쓰고, 고르는 장과 제목만 다르다.
   한 프로젝트 = 2장 (A: 개요 · 역할 · 기술/결정, B: 문제 해결 · 성과 · 회고) */
window.PF = window.PF || {};
(function () {
  'use strict';
  const IMG = 'assets/img/';
  const GH = 'https://github.com/Choi-jujuyeon/';
  const st = (d, more = '') => `style="--d:${d}s;${more}"`;
  const img = (n, alt = '') => `<img src="${IMG}${n}.webp" alt="${alt}" loading="eager">`;

  const hd = (lbl, ttl, sub, d = 0) => `<header class="hd">
    <div class="lbl a fade" ${st(d + 0.05)}>${lbl}</div>
    <h2 class="ttl a rise" ${st(d + 0.12)}>${ttl}</h2>
    ${sub ? `<p class="sub a rise" ${st(d + 0.22)}>${sub}</p>` : ''}</header>`;

  /* 전화번호는 공개 사이트에 올리지 않는다 — 로컬 전용 assets/js/contact.local.js(저장소 제외)가 있을 때만 표시 */
  const CONTACT = { email: 'chlwndus12161216@gmail.com', phone: window.PF_PHONE || '', github: 'github.com/Choi-jujuyeon' };

  /* ============================================================
     버전별 문구
     ============================================================ */
  const V = {
    fe: {
      role: 'FRONTEND DEVELOPER',
      slogan: ['설계한 화면을 서버까지 이어,', '<em>끝까지 동작하게</em> 만드는', '프론트엔드 개발자입니다.'],
      intro: [
        ['가치관', '기능이 돌아가는지보다, 사용자가 끝까지 도착하는지를 완료 기준으로 둡니다.'],
        ['지금', 'React · TypeScript로 화면을 만들고, 실시간 연결(WebRTC · SSE)과 인증은 서버 쪽까지 구현했습니다. 지금은 AI 에이전트를 팀 개발 과정에 붙이는 방법을 공부합니다.'],
        ['목표', '1년 안에 맡은 화면의 성능과 전환을 실제 사용자 지표로 검증하고, 3~5년 뒤에는 AI 기능을 서비스 흐름에 붙이는 프로덕트 엔지니어가 되려 합니다.'],
      ],
      caps: [
        ['DESIGN → WORKING UI', '설계를 동작하는 화면으로', '디자인 · 프로토타입을 실제 서버에 붙여, 시연에서 그대로 도는 화면으로 만듭니다.', ['Ditto', 'PinGo', '앞서가게', 'mairor'], '22/22', 'Ditto 디자인 22화면을 원본과 글자 단위로 대조해 모두 일치, 유저 플로우 56개 통과'],
        ['RELIABLE CONNECTION', '끊기지 않는 연결', '실시간 · 인증 연결이 끊겨도 다시 붙도록, 원인을 끝까지 좁혀 고칩니다.', ['PinGo 상담', 'mairor SSE', '앞서가게 토큰'], '59%', 'PinGo 상담 연결 로직의 59%를 직접 작성, 시연에서 영상 · 그리기 · 자막 모두 동작'],
        ['SCOPE & VERIFICATION', '범위와 검증', '범위를 먼저 정하고, 완료 기준을 테스트와 자동 검사로 고정합니다.', ['Ditto 3일', 'PinGo 32기능', '앞서가게 Spec'], '15', '앞서가게 설계 Spec 15개를 먼저 쓰고 구현, 찾은 버그는 회귀 테스트로 고정'],
      ],
      proof: [
        ['Design → Working UI', '3일 해커톤 · 4명. 디자인 22화면을 원본 그대로 React로 옮기고 서버 API에 연결했습니다.', '최우수상', '가입부터 개선안 확정까지 실서버 시연 · Pre-SKALA AI 해커톤 2026', 'ditto/cover', false],
        ['Reliable Connection', '화면은 있는데 붙지 않던 영상 상담에서 끊기는 원인(SDP 8KB · 알림 순서 · 메시지 순서)을 찾아 고쳤습니다.', '46%', '프론트엔드 코드 팀 최다 · SSAFY 웹 팀 프로젝트 우수상', 'pingo/consult-counselor', true],
        ['Scope & Verification', '인증 Spec을 먼저 쓰고 인증 서버를 처음부터 구현(커밋 69개 중 47개)했습니다.', '47/69', '다른 탭 탈취 오탐 · 영구 잠금 버그를 회귀 테스트로 고정 · 핀테크 팀 프로젝트 우수상', 'apseogage/transaction-classify', true],
      ],
      skills: [
        ['Frontend', [
          ['React · TypeScript · Vite', 3, 'PinGo 프론트엔드 코드 46%, FSD 구조를 세우고 lint:fsd로 의존 방향 검사'],
          ['TanStack Query · Zustand', 3, '서버 상태와 화면 상태를 나누고, 카메라 · 연결 객체는 전용 훅으로 분리'],
          ['Next.js · Tailwind · PWA', 2, 'mairor 프로토타입을 104개 파일로 이식, 태블릿 전체 화면 앱으로 설치'],
          ['Vue 3 · Pinia', 2, '막써장 개발 환경, axios 인스턴스 하나에 토큰 재발급 단일화'],
        ]],
        ['실시간 · 품질', [
          ['WebRTC · WebSocket · SSE', 3, 'PinGo 영상 상담 재연결, mairor SSE 실패 시 상태 조회로 전환'],
          ['테스트 · 성능 측정', 2, 'Playwright로 유저 플로우 56개 점검, Lighthouse로 CLS 0.493 → 0.006'],
        ]],
        ['Backend · AI', [
          ['Spring Security · JWT · Redis', 3, '앞서가게 인증 서버 · Gateway 권한 판정 · 로그인 실패 제한'],
          ['Spring AI · LLM API', 3, '막써장 핵심 LLM 로직 1,973줄 중 1,932줄'],
        ]],
        ['협업 · 도구', [
          ['Figma · Jira · GitLab', 3, 'PM 4회, Jira 자동화, 이슈 키 기반 일정 · MR 운영'],
          ['Claude Code', 3, '팀 MR 리뷰 하네스 구성, 팀 MR 193건 중 145건 자동 검사'],
        ]],
      ],
      endTtl: '설계한 화면을 서버까지 이어,<br><em>끝까지 동작하게</em> 만들겠습니다.',
    },
    pm: {
      role: 'PRODUCT MANAGER · UX',
      slogan: ['근거가 닿는 범위를 정하고,', '<em>직접 만든 화면으로</em>', '끝까지 동작시키는 PM입니다.'],
      intro: [
        ['가치관', '기능이 돌아가는지보다, 사용자가 끝까지 도착하는지를 완료 기준으로 둡니다.'],
        ['지금', '팀 프로젝트 4개에서 PM을 맡아 범위를 정했고, 그 화면을 직접 설계 · 구현해 시연까지 이었습니다. ADsP로 데이터 기초를 다지고 AI를 팀 업무에 붙이는 법을 공부합니다.'],
        ['목표', '1년 안에 맡은 기능을 실제 사용자 지표로 검증하는 PM이 되고, 3~5년 뒤에는 데이터와 AI를 서비스와 팀의 의사결정에 연결하려 합니다.'],
      ],
      caps: [
        ['PROBLEM & SCOPE', '문제와 범위', '근거가 닿는 범위로 문제를 좁히고, 뺄 것을 먼저 정합니다.', ['Ditto', 'PinGo', '앞서가게'], '3일', 'Ditto 범위를 얼굴용 기초 스킨케어로 좁혀 3일 안에 가입부터 개선안 확정까지 실서버 시연'],
        ['EXECUTION', '실행 관리', '책임자 · 완료 기준 · 명세로, 팀이 같은 것을 끝내게 만듭니다.', ['PinGo', '앞서가게', 'mairor'], '32', 'PinGo 기능 32개마다 책임자와 완료 기준을 두고 범위를 통제 (분배안은 팀원 이정우 작성)'],
        ['BUILD & VERIFY', '직접 만들고 검증', '화면은 직접 만들어 붙이고, 검증하지 못한 것은 숨기지 않습니다.', ['PinGo', 'mairor', 'Ditto'], '46%', 'PinGo 프론트엔드 코드의 46%를 직접 작성(팀 최다), 사례마다 "검증하지 못한 것"을 따로 기록'],
      ],
      proof: [
        ['Problem & Scope', '3일 · 4명. 소비자와 브랜드, 두 고객을 AI Twin 하나로 묶고 범위를 기초 스킨케어로 좁혔습니다.', '최우수상', '가입부터 개선안 확정까지 실서버 시연 · Pre-SKALA AI 해커톤 2026', 'ditto/cover', false],
        ['Execution', '6명. 기능 32개를 책임자와 완료 기준으로 관리하고, 막바지에 성공 기준 한 단계(역 밖 길찾기)를 직접 뺐습니다.', '우수상', '영상 상담 · 그리기 · 자막까지 시연 성공 · SSAFY 웹 팀 프로젝트', 'pingo/route-options', false],
        ['Build & Verify', '프로토타입 v11을 직접 옮기고(104개 파일), AI 리뷰 하네스로 팀 MR을 자동 검사했습니다.', '75%', '팀 MR 193건 중 145건 자동 검사 · 리뷰 스레드 170개 중 169개 해결', 'mairor/cover', true],
      ],
      skills: [
        ['기획 · 설계', [
          ['문제 정의 · 범위 결정', 3, 'Ditto 기초 스킨케어 한정, PinGo 역 밖 길찾기 제외, 앞서가게 연결 단계 축소'],
          ['명세 · Spec · 유저 플로우', 3, '앞서가게 Spec 15개, mairor 명세 원본을 저장소 한 곳으로'],
          ['Figma · 프로토타입', 3, 'PinGo 35화면 · Ditto 22화면을 설계해 실제 화면의 기준으로 사용'],
        ]],
        ['협업 · AI', [
          ['Jira · GitLab', 3, 'PM 4회, Jira 자동화, 이슈 키 기반 일정, 팀원 MR 리뷰 · 머지'],
          ['Claude · Claude Code', 3, '리뷰 하네스로 팀 MR 193건 중 145건 자동 검사, Spec 작성 · 측정 분석'],
        ]],
        ['데이터 · 측정', [
          ['ADsP · 측정 설계', 2, '막써장 AI 선택지 20건 재측정(지어낸 선택지 36% → 7%), Lighthouse 성능 측정'],
        ]],
        ['직접 만들 수 있는 범위', [
          ['React · TypeScript', 3, 'PinGo 프론트엔드 코드 46%, Ditto 22화면 React 이식'],
          ['Spring Security · JWT', 3, '앞서가게 인증 서버 커밋 69개 중 47개'],
          ['WebRTC · SSE', 3, 'PinGo 영상 상담 재연결, mairor 분석 진행 SSE'],
        ]],
      ],
      endTtl: '근거가 닿는 범위를 정하고,<br><em>끝까지 동작하는 제품</em>으로 만들겠습니다.',
    },
  };

  /* ============================================================
     프로젝트 — 공통 사실 + 버전별 (A: 역할 · 기술/결정, B: 문제 · 성과)
     ============================================================ */
  const P = [
    {
      id: 'ditto', no: '01', name: 'Ditto', color: 'oklch(0.72 0.16 300)',
      links: [['GitHub · ditto', GH + 'ditto'], ['소개 영상 2:45', 'https://youtu.be/bW6Mq6foTAg']],
      one: 'AI Twin 뷰티 쇼핑 · 신제품 사전 테스트',
      ttl: '나를 본뜬 AI Twin이 소비자에게는 맞는 스킨케어를, 브랜드에게는 출시 전 반응을 줍니다',
      meta: [['기간', '2026.11.27 – 29 (3일 해커톤)'], ['인원', '4명'], ['수상', '최우수상 · Pre-SKALA AI 해커톤 2026 (SK AX 주관)', 'wide']],
      chips: ['최우수상', 'PM · UI/UX · FE', '3일 · 4명'],
      shots: ['ditto/cover', [['ditto/consumer-twin', 'left:24px;top:206px;width:330px;height:186px', -8], ['ditto/brand-pretest', 'left:380px;top:222px;width:360px;height:170px', 7]]],
      bg: ['97.2%', '소비자 97.2%가 구매 전 리뷰를 찾아보지만(한국소비자연맹, n=500) 나에게 맞는지는 알기 어렵습니다. 미국 진출을 앞둔 K-뷰티 브랜드는 현지 소비자를 모릅니다.'],
      feats: ['내 피부 Twin', '맞춤 추천', '발라 보기', '트렌드 대시보드', '신제품 AI 사전 테스트'],
      team: '팀원 양지훈 · 박상은 · 박재명 — 명세, 백엔드, AI 에이전트, 데이터',
      fe: {
        me: 'PM · UI/UX · Frontend', meLine: '22개 화면을 설계하고, React로 옮겨 서버에 연결 · 배포까지',
        contrib: ['22개 화면 설계(소비자 16 · 관리자 6), 정적 디자인을 React로 옮겨 원본과 글자 단위로 대조', '화면을 서버 API에 연결, 관리자 집계 API 추가 · Twin 생성 오류(500) 수정', '디자인 버전과 기능 버전의 19개 파일 충돌을 병합해 배포', '시연 패널 스위치, Playwright + ffmpeg로 소개 영상 자동 제작'],
        rowsK: '기술 선택과 구현',
        rows: [
          ['원본을 그대로 옮기는 <code>wire</code>', '3일 안에 22화면을 디자인과 똑같이. 그대로 옮겨야 글자 단위 대조가 됩니다. 샘플 값만 서버 값으로 바꾸고, 서버 글자는 이스케이프'],
          ['늘어나는 목록은 React가 직접', '응답 수만큼 늘어나는 화면은 고정된 샘플 칸을 바꿔 끼우는 방식으로 그릴 수 없습니다'],
          ['<code>zoom</code> 창 맞춤 + <code>--ditto-vh</code>', '1920×1080 디자인을 어느 창에서나 한 화면에. 한 화면짜리 18개가 4가지 창에서 스크롤 없음'],
        ],
        tr: {
          ttl: '처음 열 때 화면 전체가 밀리던 문제, 창 맞춤 시점을 그리기 전으로 옮겨 CLS 0.493 → 0.006',
          ana: [['현상', '로그인 화면이 처음 열릴 때 한 번 줄어들며 밀림. 성능 점수 79, CLS 0.493'], ['원인', '화면을 창에 맞추는 <code>fit()</code>이 첫 그리기 뒤(<code>useEffect</code>)에 실행'], ['추가 확인', '글꼴을 모두 막아도 0.49 그대로, 디자인과 같은 1920×1080 창에서는 0.026 → 창 크기가 다를 때만 생김']],
          flow: [['인식', '성능 측정'], ['분석', '글꼴 차단 · 창 크기 비교'], ['전략', '값은 두고 시점만'], ['적용', 'useLayoutEffect'], ['검증', '창 6개 · 픽셀 비교']],
          ba: [['지표', 'Before', 'After'], ['소비자 로그인 성능', '79', '99'], ['관리자 로그인 성능', '79', '100'], ['CLS (소비자 · 관리자)', '0.493 · 0.494', '0.006 · 0.005'], ['창 6개 CLS', '—', '0.007 이하, 화면은 픽셀 동일']],
          note: '해커톤이 끝난 뒤 성능을 재서 찾고 고쳤습니다(Lighthouse 13.7 데스크톱, 3번 잰 가운데 값). 시연 버전에는 이 수정이 없습니다.',
        },
        rs: {
          nums: [['22/22', '디자인 화면을 원본과 글자 단위 대조, 모두 일치'], ['56', '헤드리스 크롬 유저 플로우 점검 통과'], ['447', '백엔드 테스트 통과 후 배포(병합 당시)']],
          retro: [['한계 · 개선', '코드 분할이 없어 JS 하나(gzip 182KB)를 통째로 받고, 글꼴은 굵기마다 한글 전체(0.5MB) → 라우트 분할 · 서브셋 글꼴'], ['배운 것', '화면 전체를 바꾸는 코드는 그리기 전에 실행합니다. 원본을 그대로 옮기면 대조로 검증할 수 있습니다'], ['깨달음', '화면의 기준(디자인인가, 기능인가)은 작업을 나눌 때 먼저 정해야 병합에서 싸우지 않습니다']],
          unv: '사전 테스트 결과는 가상 평가입니다. 실제 판매 반응과 비교한 적이 없습니다.',
        },
      },
      pm: {
        me: 'PM · UI/UX · Frontend', meLine: '두 고객을 한 제품에 담는 범위를 정하고, 그 화면을 직접 만들어 시연까지',
        contrib: ['문제 정의 — 리뷰로는 "나에게 맞는지" 모르는 소비자와 현지 소비자를 모르는 브랜드를 같은 AI Twin으로', '범위 결정 — 얼굴용 기초 스킨케어로 한정, 색조 · 결제 · 주문 제외', '22개 화면 설계 · React 이식 · API 연결, 병합 기준을 정해 배포', '발표 · 시연 데이터 준비 · 소개 영상 자동 제작'],
        rowsK: '내린 결정 — 이유 · 대가',
        rows: [
          ['상품을 성분표가 있는 기초 스킨케어로 좁힘', '공개 자료(성분표 · 후기)가 있어야 추천마다 근거를 댈 수 있습니다. <b>대가</b> 다른 상품군 효과는 확인 안 함'],
          ['근거 없는 값은 화면에 지어내지 않음', '피부 타입은 사용자가 고르고 "보습감 높음"을 "보습 성분 많음"으로. <b>대가</b> 6개월 추이 그래프는 디자인 값 그대로'],
          ['시연 DB용 가짜 패널 40명 스위치(기본 꺼짐)', '실제 사용자가 없는 DB에서 설문이 "초대 0명"으로 끝남. <b>대가</b> 화면에 샘플 표시 없음 → 물으면 사실대로'],
        ],
        tr: {
          ttl: '디자인 버전과 기능 버전이 19개 파일에서 충돌, 화면마다 기준을 정해 하나로 합쳤습니다',
          ana: [['현상', '디자인을 그대로 옮긴 화면과 팀원이 기능 위주로 다시 쓴 화면이 같은 자리에서 만나 19개 파일 충돌'], ['원인', '작업을 나눌 때 같은 화면의 기준(디자인인가, 기능인가)을 정하지 않음'], ['추가 확인', '관리자 화면은 두 버전이 서로 반대로 비어 있음 — 디자인 쪽은 기능이, 기능 쪽은 배치가']],
          flow: [['인식', '19개 파일 충돌'], ['분석', '화면별 빈 곳'], ['전략', '화면마다 기준'], ['적용', '기준 위에 재적용'], ['검증', '테스트 · 플로우']],
          ba: [['화면', 'Before', 'After'], ['소비자 화면', '충돌', '팀원의 로딩 처리 위에 글꼴 · 스크롤 · 긴 이름 줄이기를 다시 얹음'], ['관리자 화면', '두 버전이 반대로 빔', '디자인 기준 + 팀원의 응답 보기를 창으로 붙임'], ['배포', '—', '테스트 447 · 플로우 56 · 새 기능 7 · Docker 빌드 통과 후 main']],
          note: '이후 팀원이 관리자 화면을 한 번 더 고쳐 최종 코드는 이때와 다릅니다.',
        },
        rs: {
          nums: [['최우수상', 'Pre-SKALA AI 해커톤 2026 본선 (SK AX 주관)', false], ['22', '설계 · 구현한 화면 (소비자 16 · 관리자 6)'], ['56', '유저 플로우 점검 통과 후 배포']],
          retro: [['다음에 잴 것', '사전 테스트의 예측을 실제 출시 반응과 비교해야 "브랜드가 출시 전 반응을 안다"를 말할 수 있습니다'], ['배운 것', '시연 데이터는 화면에도 표시해야 합니다. 정직하게 답할 준비만으로는 부족합니다'], ['깨달음', '같은 화면의 기준은 작업을 나눌 때 먼저 정해야 병합에서 싸우지 않습니다']],
          unv: '사전 테스트 결과는 가상 평가이고, 팀의 AI 평가는 정답 라벨을 사람이 검토하기 전의 값입니다.',
        },
      },
    },
    {
      id: 'pingo', no: '02', name: 'PinGo', color: 'oklch(0.78 0.15 160)',
      links: [['GitHub · PinGo', GH + 'PinGo'], ['시연 영상 2:59', 'https://youtu.be/DzPUHR3tQJg']],
      one: '지하철역 실내 길찾기 · 번역 자막 영상 상담',
      ttl: 'GPS가 닿지 않는 지하철역에서, 카메라 한 장면으로 위치를 찾고 출구까지 안내합니다',
      meta: [['기간', '2026.07 – 08'], ['인원', '6명 (FE 2 · BE 3 · AI 1)'], ['수상', '우수상 · SSAFY 웹 팀 프로젝트 (서울 지하철 2호선 역삼역 대상)', 'wide']],
      chips: ['우수상', 'PM · UI/UX · FE', '6명'],
      shots: ['pingo/cover', [], true],
      bg: ['GPS ✕', '지하 역사에서는 GPS가 잡히지 않고 안내는 한국어 위주라, 외국인 관광객은 역 안에서 길을 잃습니다. 문제의 크기는 숫자로 재지 못했습니다(회고 참고).'],
      feats: ['언어 고르기', '카메라로 위치 찾기', '빠른 길 · 엘리베이터 길', '번역 자막 영상 상담', '관리자 콘솔'],
      team: '김은지 FE(카메라 · 지도 · WebXR) · 강민수 AI(3D 지도 · 위치 찾기) · 신재령 BE(경로 탐색) · 오서현 BE(인증 · 상담 신호) · 이정우 BE · Infra',
      fe: {
        me: 'PM · UI/UX · Frontend', meLine: '세 사용자의 화면을 설계하고, 상담 화면과 관리자 콘솔을 처음부터 끝까지',
        contrib: ['관광객 · 상담자 · 관리자 화면 설계와 프로토타입 35화면, React · TypeScript · FSD 기반', '상담 화면(관광객용 · 상담자용)과 관리자 콘솔을 실제 서버에 연결 — 프론트엔드 코드 46%(팀 최다)', 'WebRTC 상담 연결 · 재연결(연결 로직 59%), 한 · 영 전환', '엘리베이터 경로 출구 필터와 화면 연결, 역삼역 현장 반복 검증'],
        rowsK: '기술 선택과 구현',
        rows: [
          ['TanStack Query + Zustand + 전용 훅', '서버 상태와 직렬화되는 화면 상태만 스토어에. 카메라 트랙이 살아 있으면 WebXR이 위치를 못 받아서 MediaStream · WebRTC · XR은 훅이 열고 닫음'],
          ['DataChannel 실패 시 REST 우회', '상담자의 화살표 · 목적지가 관광객 화면에 닿지 않으면 상담이 안 됨. P2P 상태에 묶이지 않는 길을 따로 둠'],
          ['FSD 의존 방향을 <code>lint:fsd</code>로', '여러 명이 같은 화면 트리를 고치므로 계층 규칙은 리뷰 대신 검사로'],
        ],
        tr: {
          ttl: '화면은 있는데 붙지 않던 영상 상담, 끊기는 원인 네 가지를 하나씩 찾아 시연까지 연결했습니다',
          ana: [['현상', '상담자가 연결을 시작하는 순간 끊김 · 알림을 받은 화면이 빈 연결 정보를 받음 · 메시지 순서가 엇갈리면 실패'], ['원인', '연결 정보(SDP)가 WebSocket 기본 버퍼 8KB 초과, 수락 알림이 DB 커밋보다 먼저, offer · ICE 후보 도착 순서'], ['추가 확인', '연결 토큰은 10분이면 만료되는데 상담은 더 길었음 — 두 기기를 실제로 붙여야만 보이는 문제들']],
          flow: [['인식', '연결 즉시 끊김'], ['분석', '시점 · 순서 추적'], ['전략', '원인마다 따로'], ['적용', '버퍼 · 커밋 후 알림'], ['검증', '시연 영상 · 자막']],
          ba: [['문제', 'Before', 'After'], ['연결 시작', '시작 순간 끊김', '버퍼 크기를 설정으로 분리'], ['수락 알림', '빈 연결 정보', 'DB 커밋 뒤 알림 (AFTER_COMMIT)'], ['메시지 순서', '엇갈리면 실패', '먼저 온 ICE 후보 보관 · 응답까지 재전송'], ['긴 상담', '10분 뒤 토큰 만료', '토큰 재발급 API · 4초 판정 · 최대 5회 재연결']],
          note: '세 문제 모두 화면을 다 만든 뒤 통합 단계에서야 드러났습니다.',
        },
        rs: {
          nums: [['46%', '프론트엔드 코드, 팀에서 가장 많은 양'], ['35', '프로토타입 화면과 React 화면 글자 대조 스크립트'], ['16', '직접 만든 테스트 파일 (전체 77개)']],
          retro: [['한계 · 개선', '관광객 첫 화면 LCP 14.5초(느린 4G) — 전송량 2.55MB 중 2.3MB가 한글 전체 글꼴, 그 링크를 넣은 것도 본인 → 서브셋 글꼴'], ['배운 것', '실시간 연결처럼 두 기기를 붙여야 보이는 위험은 화면보다 먼저 시험합니다'], ['깨달음', '세운 성능 목표("첫 화면 3초")는 만들면서 잽니다. typecheck · lint · lint:fsd · test · build 통과 = 완료']],
          unv: '실제 외국인 관광객이 처음부터 끝까지 써 본 사용성 테스트는 없습니다.',
        },
      },
      pm: {
        me: 'PM · UI/UX · Frontend', meLine: '6명이 32개 기능을 같은 기준으로 끝내게 하고, 화면은 직접',
        contrib: ['기획 · 발표 · 일정, 기능 32개마다 책임자와 완료 기준으로 범위 통제(분배안은 팀원 이정우 작성), Jira 자동화', '범위 축소 2건 — 위치 찾기를 카메라 하나로, 역 밖 도보 길찾기 제외', '세 사용자 화면 설계 · 프로토타입 35화면, 상담 화면 · 관리자 콘솔 구현(FE 코드 46%)', '역삼역 현장 반복 검증'],
        rowsK: '내린 결정 — 이유 · 대가',
        rows: [
          ['기능 32개 책임자 + 기능별 완료 기준', '화면이나 API만 된 상태는 완료로 치지 않고, 실패와 복구 흐름까지 담당자 책임. <b>대가</b> 분배안 v4까지 계속 고침'],
          ['위치 찾기를 카메라 촬영 하나로', '"지도에서 직접 고르기"는 본 흐름에서 들어갈 수 없었고, 실패하면 촬영 화면이 재촬영 · 상담을 안내. <b>대가</b> 카메라를 못 쓰면 상담으로만'],
          ['역 밖 도보 길찾기 제외, 안내는 출구까지', '막바지에 역 밖 안내는 다루지 않기로. <b>대가</b> 기획서 시연 흐름의 한 단계를 스스로 지움'],
        ],
        tr: {
          ttl: '엘리베이터 경로를 골라도 계단 출구로 안내, 경로 유형마다 출구를 따로 골라 3번 · 4번만 남겼습니다',
          ana: [['현상', '엘리베이터 경로를 골라도 계단으로만 닿는 출구로 안내, 갈 수 있는 출구가 있는데도 "경로 없음"'], ['원인', '가장 가까운 출구를 고를 때 경로 유형을 보지 않음 — 경로 유형과 출구 추천이 따로 설계됨'], ['역할', '출구 추천 서비스 본체는 팀원(강민수), 엘리베이터 접근 필터와 화면 연결은 본인']],
          flow: [['인식', '현장 검증'], ['분석', '출구 고르는 기준'], ['전략', '유형마다 출구'], ['적용', '접근 필터 · 카드'], ['검증', '역삼역 출구 9곳']],
          ba: [['항목', 'Before', 'After'], ['엘리베이터 경로 도착점', '계단 전용 출구', '엘리베이터로 나갈 수 있는 출구만'], ['후보 출구', '9곳 전부', '3번 · 4번'], ['화면', '유형 구분 없음', '경로 유형마다 출구를 따로 받아 카드에 표시']],
          note: '회고: 화면이 쓰는 조합(경로 유형 × 출구)은 API 명세 단계에서 맞춰야 합니다.',
        },
        rs: {
          nums: [['우수상', 'SSAFY 웹 팀 프로젝트 — 영상 상담 · 그리기 · 자막 시연 성공', false], ['32', '책임자와 완료 기준을 둔 기능'], ['2', '스스로 줄인 범위 (위치 찾기 · 역 밖 길찾기)']],
          retro: [['다음에 잴 것', '문제의 크기를 숫자로 먼저 — 역 안에서 길을 묻는 관광객 수, 역무원 안내 요청 건수'], ['배운 것', '숫자 목표를 세웠으면 누가 언제 어떻게 잴지도 같이 정합니다. "첫 화면 3초"는 끝난 뒤에야 쟀고 14.5초였습니다'], ['깨달음', '근거가 없으니 범위를 줄일 때도 "무엇이 덜 중요한가"를 사용자 근거로 말하지 못했습니다']],
          unv: '관광객 사용성 테스트가 없고, 도보 길찾기를 뺀 결정이 얼마나 불편한지 확인하지 않았습니다.',
        },
      },
    },
    {
      id: 'apseogage', no: '03', name: '앞서가게', color: 'oklch(0.72 0.17 30)',
      links: [['GitHub · apseogage', GH + 'apseogage'], ['영상 포트폴리오 1:12', 'https://youtu.be/JTtsf94USYI']],
      one: '소상공인 AI CFO · 12개월 현금흐름',
      ttl: '흩어진 가게 돈 흐름을 모아, 12개월 현금흐름을 미리 계산하는 사장님용 AI CFO',
      meta: [['기간', '2026.08 – 09'], ['인원', '6명 (PM 박재명)'], ['수상', '우수상 · SSAFY 핀테크 도메인 팀 프로젝트', 'wide']],
      chips: ['우수상', '기획 · FE · 인증 BE', '6명'],
      shots: ['apseogage/cover', [['apseogage/transaction-classify', 'left:530px;top:40px;width:210px;height:248px', 6], ['apseogage/simulation-type', 'left:20px;top:262px;width:440px;height:130px', -5]], false, 'contain'],
      bg: ['71%', '소상공인 심층 인터뷰에서 71%가 자금 부족을 그 달이 지난 뒤에 알았습니다. 돈 흐름은 은행 · POS · 카드사 · 배달 정산에 흩어져 있습니다. (인터뷰 표본 수는 기록에 없음)'],
      feats: ['가게 연결', '거래 수집 · 분류', '내 가게 진단', '12개월 시뮬레이션', 'AI 챗봇'],
      team: '박재명 PM(Financial Twin · 시뮬레이션 · 챗봇) · 박상은 Full-stack · 최태선 BE · Infra · 고대영 BE · AI · 김민서 BE(수집 · 계좌 연결)',
      fe: {
        me: '기획 · UI/UX · Frontend · 인증 Backend', meLine: '사장님이 서비스에 들어오는 입구를, 프론트와 인증 서버 양쪽에서',
        contrib: ['HTML 프로토타입 v7을 React · TypeScript(FSD)로 이관해 프론트 기반을 세움', '로그인 · 가입 · 본인인증 · 온보딩 · 사업장 선택 · 마이페이지, 계좌 · 카드 연결 단계 축소', '인증 서버를 처음부터(커밋 69개 중 47개), Gateway JWT 검증 · 사업장 권한 판정', 'CI 계정 통합 · Refresh 재사용 감지 · 로그인 실패 제한 · 감사 로그, 설계 Spec 15개'],
        rowsK: '기술 선택과 구현',
        rows: [
          ['RS256 — Gateway에는 공개키만', 'Gateway가 뚫려도 토큰을 새로 만들 수 없게. 서명은 Auth 서버만, Gateway는 검증과 권한 판정만'],
          ['재발급은 한 번만(single-flight)', '동시 요청이 각자 재발급하면 Rotation이 서로의 토큰을 폐기해 정상 사용자가 로그아웃됨'],
          ['장애 시 경로마다 다르게', '재발급 5xx는 세션 유지, 로그인 실패 제한은 통과(fail-open), 권한 판정은 거절(fail-closed)'],
        ],
        tr: {
          ttl: '같은 사람의 다른 탭을 탈취로 오인하던 문제, 저장된 토큰을 먼저 읽게 바꿔 세션을 지켰습니다',
          ana: [['현상', '다른 탭이 먼저 토큰을 재발급하면 이 탭에서 모든 세션이 끊김'], ['원인', '로그인 유지 토큰은 localStorage에서 탭끼리 공유되는데, 재발급 함수는 메모리 토큰을 먼저 씀 → 이미 쓴 토큰 → 재사용 감지가 탈취로 판정'], ['추가 확인', '같은 리뷰에서 로그인 실패 제한이 첫 실패에만 만료를 걸어, Redis가 끊기면 영구 잠금될 수 있는 버그도 발견']],
          flow: [['인식', '다른 탭 뒤 로그아웃'], ['분석', '보낸 토큰 추적'], ['전략', '서버 규칙은 유지'], ['적용', '저장분 먼저 읽기'], ['검증', '회귀 테스트 2개']],
          ba: [['항목', 'Before', 'After'], ['다른 탭 재발급', '모든 세션 끊김', '세션 유지'], ['재발급에 쓰는 토큰', '메모리(이미 사용됨)', 'localStorage 저장분(늘 최신)'], ['실패 제한 키', '첫 실패에만 만료', '실패할 때마다 만료'], ['기록', '—', 'session-restore · LoginAttemptLimiter 테스트, Spec 정정']],
          note: '이후 팀원(박재명)이 계정 전환 경계와 다중 탭 보호를 더했습니다.',
        },
        rs: {
          nums: [['15', '먼저 쓴 설계 Spec — 결정 이유와 버린 대안'], ['98 · 100', '직접 만든 인트로 · 로그인 Lighthouse 점수'], ['19', 'Develop 브랜치에 머지한 MR']],
          retro: [['한계 · 개선', '코드 분할 없이 JS 하나(gzip 385KB), 18px 마크의 원본이 2084px, 온보딩 PNG 1.4~1.9MB → 분할 · 크기 맞춤'], ['배운 것', '오류 테스트는 상태 코드마다 합니다. 로그인 실패 사유는 401에서만 사라졌습니다(HttpURLConnection)'], ['깨달음', '받아들인 한계는 새 보안 규칙을 더할 때 다시 꺼내 봅니다']],
          unv: '서비스 경계를 넘는 통합 테스트가 없어 헤더 누락 503을 놓쳤습니다. 연결 단계 축소 전후 완료율은 재지 않았습니다.',
        },
      },
      pm: {
        me: '기획 · UI/UX · Frontend · 인증 Backend', meLine: 'PM은 팀원 박재명 — 사장님이 데이터를 보기까지의 입구를 기획하고 직접 구현',
        contrib: ['도메인 조사 · 아이디어 비교 · 전체 사용자 흐름 · 와이어프레임, 발표', '연결 퍼널 축소 — 계좌 인증 한 번으로 카드까지, 카드 고르기 · 중간 확인 화면 제거', '1원 인증번호 자동 입력, 본인인증 CI로 한 사람 = 한 계정', '설계 Spec 15개 작성, 인증 서버 · 화면 구현'],
        rowsK: '내린 결정 — 이유 · 대가',
        rows: [
          ['계좌 인증 한 번으로 카드까지, 확인 화면 제거', '사장님이 자기 가게 숫자를 보기 전에 거치는 단계를 줄임. <b>대가</b> 카드를 하나씩 고르는 단계가 없어짐'],
          ['CI로 같은 사람을 찾아 계정 하나로', '같은 사장님의 데이터가 두 계정으로 갈라지면 안 됨. <b>대가</b> 가입 전 본인인증 경로를 따로 열어야 함'],
          ['재발급이 서버 오류로 실패하면 로그인 유지', '서버 장애 때문에 14일짜리 로그인을 버리지 않음. 만료 · 위조 같은 401만 로그아웃'],
        ],
        tr: {
          ttl: '"알려진 한계"로 미룬 결정이 새 보안 규칙과 만나 오탐이 됐고, 원인을 고쳐 Spec에 정정으로 남겼습니다',
          ana: [['당시 판단', '탭끼리 토큰을 맞추는 BroadcastChannel은 범위에 비해 과하다고 보고 "알려진 한계"로 미룸'], ['무슨 일이', '같은 날 "재사용된 토큰은 탈취, 모든 세션 종료" 규칙을 더하자 같은 사람의 다른 탭이 탈취로 판정됨'], ['바로잡음', '재발급할 때 저장된 최신 토큰을 먼저 읽게 고치고 회귀 테스트, 원인은 Spec "구현 후 정정"에 기록']],
          flow: [['결정', '한계로 미룸'], ['변화', '보안 규칙 추가'], ['문제', '다른 탭 = 탈취'], ['수정', '저장분 먼저'], ['기록', 'Spec 정정']],
          ba: [['항목', 'Before', 'After'], ['다른 탭 재발급', '모든 세션 끊김', '세션 유지'], ['보안 규칙', '—', '재사용 감지는 그대로 유지'], ['결정 기록', '한계만 적힘', '원인 · 수정을 "구현 후 정정"에']],
          note: '보안과 편의를 맞바꾸는 결정은 기록이 있어야 나중에 다시 볼 수 있었습니다.',
        },
        rs: {
          nums: [['우수상', 'SSAFY 핀테크 도메인 팀 프로젝트', false], ['−2', '없앤 화면 (카드 고르기 · 중간 확인)'], ['15', '먼저 쓴 설계 Spec']],
          retro: [['다음에 잴 것', '퍼널을 줄였으면 줄인 만큼을 숫자로 — 단계 수와 연결 완료 시간만 재도 "줄였다"를 증명할 수 있었습니다'], ['배운 것', '보안 규칙을 더할 때는 이전에 받아들인 한계를 다시 꺼내 봅니다'], ['깨달음', '장애 때 막을지 열어 둘지는 경로마다 사용자 피해를 비교해 정합니다']],
          unv: '71%를 낸 인터뷰의 표본 수와 질문지가 기록에 없고, 단계 축소 전후의 완료율 · 시간을 재지 않았습니다.',
        },
      },
    },
    {
      id: 'mairor', no: '04', name: 'mairor', color: 'oklch(0.8 0.12 220)',
      links: [['GitHub · mairor', GH + 'mairor'], ['소개 영상 2:28', 'https://youtu.be/NQyPt_pJyRs']],
      one: 'AI 메이크업 코칭 스마트 미러',
      ttl: '메이크업 영상을 AI가 단계로 나누고, 거울 속 내 얼굴 위에 바를 자리를 그려 주는 스마트 미러',
      meta: [['기간', '2026.10 – 11'], ['인원', '6명'], ['형태', 'SSAFY 자유 주제 팀 프로젝트 · 하프미러 시제품', 'wide']],
      chips: ['시제품', 'PM · UI/UX · FE · HW', '6명'],
      shots: ['mairor/cover', [['mairor/device', 'left:24px;top:210px;width:320px;height:180px', -7], ['mairor/demo-2', 'left:400px;top:212px;width:320px;height:180px', 6]]],
      bg: ['20분 21초', '7분 51초짜리 메이크업 영상을 따라 하는 데 20분 21초, 1분마다 1.38번 멈췄습니다(CHI 2019, n=10). 메이크업을 안 하는 20대 남성의 39.4%는 "방법을 몰라서"라고 답했습니다(오픈서베이 2021, n=165).'],
      feats: ['영상 고르기', 'AI 분석 · 제품 체크', '가이드 + 게이지', '단계별 리포트', '오늘네컷'],
      team: '한서윤 FE(얼굴 추적 · 가이드 · 거울 좌표 보정 3.9mm) · 김현수 AI · 박형준 AI · Infra · 김서연 BE · 김정윤 BE · Infra',
      fe: {
        me: 'PM · UI/UX · Frontend · HW · 개발 환경', meLine: '프로토타입을 실제 앱으로 옮기고, 팀 개발 과정까지',
        contrib: ['프로토타입 v11을 프론트 코드로 이식(104개 파일), 가입 · 로그인 · 분석 진행 · 파우치 · 약관 API 연결', '거울 모드 · 튜토리얼 바닥 시트 · 단계별 리포트 · 오늘네컷 · 첫 진입 안내', '3D 프린팅 거울틀, 갤럭시탭 S6 + PWA 전체 화면', 'Claude Code 하네스 적용, MR 자동 코드리뷰 봇 제작 · 운영'],
        rowsK: '기술 선택과 구현',
        rows: [
          ['SSE + 상태 조회 자동 전환', '몇 분 걸리는 분석, 서버가 닫아도 EventSource는 계속 재연결. 3번 실패 · 닫힘이면 <code>pollAfterSeconds</code> 간격 조회'],
          ['<code>&lt;html class="mirror"&gt;</code> 색 변수만', '거울 모드를 별도 화면 없이. 같은 화면 두 벌을 관리하지 않고, 나중 화면도 모드 색을 따름'],
          ['진행률은 화면이 어림 · 99% 상한', '서버는 전체 %를 주지 않음. 이전 값보다 줄지 않고 끝나기 전엔 99%를 넘지 않음'],
        ],
        tr: {
          ttl: '몇 분 걸리는 분석을 끊김 없이, SSE가 실패하면 상태 조회로 자동 전환했습니다',
          ana: [['현상', '새 영상 분석은 여러 단계에 몇 분. 서버는 지금 단계와 단계 안 숫자만 주고 전체 %는 주지 않음'], ['원인', '브라우저 SSE(EventSource)는 서버가 연결을 닫아도 계속 다시 붙으려 함 — 실시간 알림 하나에만 기대면 진행을 잃음'], ['추가 확인', '다시 해도 소용없는 오류(4xx)와 잠깐의 오류(408 · 429 · 5xx · 네트워크)를 나눠야 함']],
          flow: [['인식', '몇 분 대기'], ['분석', '기본 재연결 동작'], ['전략', 'SSE 우선 · 조회 대비'], ['적용', '전환 · 오류 구분'], ['검증', '17개 파일 · 단위 테스트']],
          ba: [['상황', '기본 동작 그대로', '적용 후'], ['서버가 연결을 닫음', '계속 다시 붙음', '3번 실패 · 닫힘 → 상태 조회'], ['4xx / 일시 오류', '구분 없음', '4xx는 멈춤, 그 밖은 5초 뒤 재조회'], ['전체 진행률', '서버가 주지 않음', '단계 · 단계 안 숫자 · 어림 % 표시'], ['끝난 뒤', '연결 유지', '끝 상태에서 직접 닫음']],
          note: '자동 리뷰가 찾은 문제(jobId로 새로 열면 샘플 영상이 보이던 문제 등)도 직접 확인하고 고쳤습니다.',
        },
        rs: {
          nums: [['104', '프로토타입에서 옮긴 프론트 파일'], ['75%', '팀 MR 193건 중 145건 자동 리뷰'], ['169/170', '리뷰 스레드 해결']],
          retro: [['한계 · 개선', '로그인 화면 LCP가 직접 넣은 사진(PNG 586KB) → 넣을 때 형식 · 크기 확인, WebP'], ['배운 것', '하드웨어 조건부터 시험합니다. 밝은 화면은 미러필름 위에서 보이지 않아 거울 모드를 새로 만들었습니다'], ['깨달음', '팀 도구와 기준은 저장소에 남깁니다. 봇 코드가 저장소에 없어 지금은 결과만 설명할 수 있습니다']],
          unv: '리뷰 하네스의 검증 표본이 작습니다(결함을 심은 시험 변경 4건, 머지된 MR 10건).',
        },
      },
      pm: {
        me: 'PM · UI/UX · Frontend · HW', meLine: '명세의 원본을 한 곳으로 모으고, 팀과 AI가 같은 기준으로 일하게',
        contrib: ['기획 · 발표 · Jira 자동화, 기능 · API · 유저플로우 명세 원본을 노션 대신 저장소 하나로', '화면에 필요한 백엔드 작업은 요청 문서로, 팀원 MR 리뷰 · 머지', 'Claude Code 하네스 + MR 자동 코드리뷰 봇으로 리뷰 기준 통일', '프로토타입 v11 설계 · 이식(104개 파일), 시연 기기 · 3D 프린팅 거울틀'],
        rowsK: '내린 결정 — 이유 · 대가',
        rows: [
          ['명세 원본은 저장소 <code>docs/references</code> 하나', '사람과 리뷰 봇이 같은 문서를 근거로 MR을 봄. 리뷰 근거를 노션 대신 GitLab master로 고정'],
          ['봇은 확인된 지적만 게시', '실제 diff 줄 · 인용인지 스크립트가 다시 확인한 것만, 승인 · 머지는 사람이. <b>대가</b> 기계 검사만 된 MR엔 댓글 없음'],
          ['거울 모드는 화면 한 벌 + 색 변수', '같은 화면을 두 벌 관리하지 않음. <b>대가</b> 밝은 · 어두운 · 형광 면마다 글씨 색을 따로 맞춤'],
        ],
        tr: {
          ttl: '미러필름 위에서 밝은 화면이 보이지 않았고, 색 변수만 바꾸는 거울 모드로 화면 한 벌을 지켰습니다',
          ana: [['현상', '처음 화면은 밝은 배경 — 미러필름을 붙인 태블릿에서는 화면과 거울상이 함께 보이지 않음'], ['원인', '하프미러는 배경이 검고 글씨가 밝아야 함. 하드웨어 조건을 화면을 만든 뒤에 시험함'], ['추가 확인', '투명도로 흐리게 한 비활성 요소는 거울 모드에서 사라짐']],
          flow: [['인식', '실기기 시험'], ['분석', '보이는 조건'], ['전략', '두 벌 대신 변수'], ['적용', 'mirror 클래스'], ['검증', '최종 발표 시연']],
          ba: [['항목', 'Before', 'After'], ['배경 · 글씨', '밝은 배경, 거울상과 겹침', '검은 배경 · 밝은 글씨'], ['화면 관리', '두 벌이 필요할 상황', '같은 화면, 색 변수만 재정의'], ['비활성 요소', '거울에서 사라짐', '회색으로 바꿔 보이게'], ['이후 화면', '—', '오늘네컷 · 첫 진입 안내도 모드 색 자동']],
          note: '최종 발표의 "카메라 모드 대 거울 모드"가 이 모드입니다.',
        },
        rs: {
          nums: [['75%', '팀 MR 193건 중 145건 자동 리뷰'], ['86%', '머지된 MR 10건의 지적 21건 중 유효 18건'], ['169/170', '리뷰 스레드 해결']],
          retro: [['다음에 잴 것', '영상 따라 하기 시간(20분 21초)과 멈춤 횟수를 mairor로 다시 재야 효과를 말할 수 있습니다'], ['배운 것', '화면이 쓰는 API는 명세 단계에서 맞춥니다. 분석 요청 · 재시도 API는 로딩 화면을 만들면서야 요청했습니다'], ['깨달음', '명세 원본을 한 곳에 모아야 팀원과 AI가 같은 기준으로 일합니다']],
          unv: '사용자 대상 효과(따라 하기 시간)는 재지 않았고, 리뷰 하네스 검증 표본이 작습니다(시험 변경 4건, MR 10건).',
        },
      },
    },
  ];

  /* ============================================================
     슬라이드 템플릿
     ============================================================ */
  function cover(v) {
    const t = V[v];
    /* 화면 좌표로 그린 아이소메트릭 바닥 — 2023 → 2026으로 올라가는 계단 길 */
    const S = 100, ox = 980, oy = 1010;
    const iso = (gx, gy) => [ox + (gx - gy) * S * 0.866, oy + (gx + gy) * S * 0.5];
    const route = [[0, 0], [0, -3], [1, -3], [1, -5], [2, -5], [2, -8], [2.6, -8]].map(([x, y]) => iso(x, y));
    const d = 'M' + route.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join(' L');
    const grid = [];
    for (let c = -12; c <= 12; c++) {
      const [x1, y1] = iso(c, -14), [x2, y2] = iso(c, 6), [a1, b1] = iso(-8, c - 4), [a2, b2] = iso(10, c - 4);
      grid.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><line x1="${a1}" y1="${b1}" x2="${a2}" y2="${b2}"/>`);
    }
    const rings = [[0, '2023'], [2, '2024'], [4, '2025'], [5, '2026']];
    return `<svg class="cv-iso" viewBox="0 0 1920 1080" aria-hidden="true">
        <defs><filter id="cvGlow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>
          <radialGradient id="cvFade" cx="72%" cy="78%" r="55%"><stop offset=".2" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
          <mask id="cvMask"><rect width="1920" height="1080" fill="url(#cvFade)"/></mask></defs>
        <g class="cv-grid" mask="url(#cvMask)">${grid.join('')}</g>
        <path id="cvp" d="${d}" fill="none" stroke="rgba(120,160,200,.28)" stroke-width="8" stroke-linejoin="round"/>
        <path class="a draw" ${st(0.9, '--t:2.6s')} pathLength="1" d="${d}" fill="none" stroke="var(--ac-2)" stroke-width="12" filter="url(#cvGlow)" opacity=".75" stroke-linejoin="round"/>
        <path class="a draw" ${st(0.9, '--t:2.6s')} pathLength="1" d="${d}" fill="none" stroke="var(--ac)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        ${rings.map(([idx, yr], i) => { const [x, y] = route[idx]; return `
          <g class="a pop" ${st(1.2 + i * 0.5, `transform-origin:${x}px ${y}px`)}><ellipse cx="${x}" cy="${y}" rx="24" ry="14" fill="#fff" stroke="var(--ac)" stroke-width="6"/>
          <text x="${i === 3 ? x - 34 : x + 34}" y="${y - 14}" text-anchor="${i === 3 ? 'end' : 'start'}" font-family="Barlow Condensed" font-weight="700" font-size="32" fill="#16222e" opacity=".7">${yr}</text></g>`; }).join('')}
        <circle class="cv-pulse" r="7"><animateMotion dur="3.4s" repeatCount="indefinite" begin="3.4s"><mpath href="#cvp"/></animateMotion></circle>
      </svg>
      <div class="cv-char"><div class="cv-shadow"></div><img src="${IMG}char/character.webp" alt="최주연 3D 캐릭터"></div>
      <div class="cv-fog"></div>
      <div class="cv-copy">
        <div class="cv-kicker a fade" ${st(0.1)}>&gt;&gt; PORTFOLIO __ <span>최주연</span> · CHOI JUYEON</div>
        <div class="cv-role a rise" ${st(0.25)}>${t.role}</div>
        <h1 class="cv-slogan">${t.slogan.map((l, i) => `<span class="ln"><span class="a mask" ${st(0.4 + i * 0.13)}>${l}</span></span>`).join('')}</h1>
        <ul class="cv-intro">${t.intro.map(([k, s], i) => `<li class="a rise" ${st(1 + i * 0.12)}><b>${k}</b><span>${s}</span></li>`).join('')}</ul>
        <div class="cv-awards">${[['최우수상', 'Pre-SKALA AI 해커톤 2026'], ['우수상', 'SSAFY 웹 팀 프로젝트'], ['우수상', 'SSAFY 핀테크 팀 프로젝트'], ['Winner', 'ETHCON Korea 2023']].map(([a, b], i) => `<span class="chip award a drop" ${st(1.5 + i * 0.12, `--r:${i % 2 ? 7 : -8}deg`)}>${a} · ${b}</span>`).join('')}</div>
        <div class="cv-contact a fade" ${st(2.1)}><span><i>MAIL</i>${CONTACT.email}</span>${CONTACT.phone ? `<span><i>TEL</i>${CONTACT.phone}</span>` : ''}<span><i>GITHUB</i>${CONTACT.github}</span></div>
      </div>
      <nav class="cv-index">${['핵심 역량', '대표 성과', '기술 스킬', '걸어온 길', '프로젝트'].map((s, i) => `<span class="a left" ${st(2.2 + i * 0.08)}><b>0${i + 1}</b>${s}</span>`).join('')}</nav>`;
  }

  function capability(v) {
    return hd('01 — Capability', '이 세 가지를 잘합니다', v === 'fe' ? '1장의 "설계한 화면 · 서버까지 이어 · 끝까지 동작"을 세 역량으로 나눴습니다.' : '1장의 "범위를 정하고 · 직접 만든 화면으로 · 끝까지 동작"을 세 역량으로 나눴습니다.') +
      `<div class="bd"><div class="cap">${V[v].caps.map(([en, kr, def, pj, n, ev], i) => `
        <article class="card cap-card a flip" ${st(0.3 + i * 0.18)}>
          <div class="cap-no">0${i + 1}</div><div class="cap-en">${en}</div><div class="cap-kr">${kr}</div>
          <p class="cap-def">${def}</p>
          <div class="cap-pj">${pj.map((p) => `<span class="chip line">${p}</span>`).join('')}</div>
          <div class="cap-ev"><span class="num" data-count="${0.9 + i * 0.18}">${n}</span><p>${ev}</p></div>
        </article>`).join('')}</div></div>`;
  }

  function proof(v) {
    return hd('02 — Proof', '그래서 만든 결과', '숫자마다 맥락을 붙였고, 각 결과는 앞 장의 역량과 하나씩 이어집니다.') +
      `<div class="bd"><div class="proof">${V[v].proof.map(([cap, ctx, n, res, th, cnt], i) => `
        <div class="card pf-row a left" ${st(0.3 + i * 0.2)}>
          <div class="pf-cap"><span class="k">0${i + 1} · 역량</span><b>${cap}</b></div>
          <p class="pf-ctx">${ctx}</p>
          <div class="pf-arrow a grow" ${st(0.7 + i * 0.2)}></div>
          <div class="pf-res"><div class="num a pop" ${st(0.9 + i * 0.2)} ${cnt ? `data-count="${0.9 + i * 0.2}"` : ''}>${n}</div><p>${res}</p></div>
          <div class="pf-thumb a zoom" ${st(0.5 + i * 0.2)}>${img(th)}</div>
        </div>`).join('')}</div>
        <p class="proof-next a fade" ${st(1.6)}>→ 프로젝트마다 두 장으로 증명합니다 <b>p.{{p:ditto-a}} ~</b></p></div>`;
  }

  function skills(v) {
    const lv = ['', '학습', '활용', '능숙'];
    const legend = `<div class="sk-legend a fade" ${st(0.3)}>${[[3, '능숙 · 혼자서 구현'], [2, '활용 · 찾아보며 구현'], [1, '학습 · 간단히 사용']].map(([n, t]) => `<span><span class="dots">${[1, 2, 3].map((k) => `<i class="${k <= n ? 'on' : ''}"></i>`).join('')}</span>${t}</span>`).join('')}</div>`;
    let k = 0;
    return hd('03 — Skills', v === 'fe' ? '깊이 다룬 것은 React · TypeScript와 실시간 · 인증 연결입니다' : '기획 도구와 직접 구현을 함께 씁니다', '수준마다 실제로 쓴 곳을 함께 적었습니다.') + legend +
      `<div class="bd"><div class="sk">${V[v].skills.map(([g, rows]) => `
        <div class="sk-group"><div class="k">${g}</div>${rows.map(([n, l, ev]) => `
          <div class="sk-row"><span class="sk-name a drop" ${st(0.3 + (k++) * 0.07, `--r:${k % 2 ? -6 : 6}deg`)}>${n}</span>
          <span class="sk-lv"><span class="dots">${[1, 2, 3].map((j) => `<i class="${j <= l ? 'on' : ''}"></i>`).join('')}</span>${lv[l]}</span>
          <span class="sk-ev a fade" ${st(0.5 + k * 0.07)}>${ev}</span></div>`).join('')}</div>`).join('')}</div></div>`;
  }

  function roadmap() {
    const C = { edu: 'oklch(0.45 0.05 250)', pj: 'var(--ac)', aw: 'oklch(0.62 0.16 70)', ce: 'oklch(0.58 0.12 165)' };
    const items = [
      [0.06, 'up', 'edu', '2020.03', '대학교 입학', '정보전기전자공학 · 복수전공 컴퓨터공학', 34],
      [0.14, 'dn', 'edu', '2023.03', '멋쟁이사자처럼 블록체인 스쿨 3기', '첫 웹 개발 · CelebDay', 34],
      [0.22, 'up', 'aw', '2023.09', 'ETHCON Korea 2023 Winner', 'ETHcation · Polygon Public Goods', 34],
      [0.3, 'dn', 'pj', '2024.05', 'ChainStay', 'Chainlink 해커톤 · 화면 전부', 34],
      [0.38, 'up', 'ce', '2024.09', '정보처리기사', '한국산업인력공단', 34],
      [0.46, 'dn', 'aw', '2024.11', '캡스톤디자인 최우수상', 'SafetySync · 교내 대회', 34],
      [0.54, 'up', 'edu', '2025.04', '리액트 스터디 3기', '느낌한조각 · Scrum Master', 34],
      [0.62, 'dn', 'edu', '2026.01', 'SSAFY 15기', '삼성 청년 SW · AI 아카데미', 34],
      [0.7, 'up', 'aw', '2026.06', '우리은행 × SSAFY 장려상', '우리안에 · 팀장 · 기획', 34],
      [0.78, 'dn', 'aw', '2026.08', '웹 팀 프로젝트 우수상', 'PinGo · PM · FE', 34],
      [0.86, 'up', 'aw', '2026.10', '핀테크 팀 프로젝트 우수상', '앞서가게 · 기획 · FE · 인증', 34],
      [0.94, 'dn', 'aw', '2026.11', 'Pre-SKALA 해커톤 최우수상', 'Ditto · SK AX 주관 · ADsP 취득', 34],
    ];
    const years = [[0.02, '2020'], [0.1, '2023'], [0.26, '2024'], [0.5, '2025'], [0.58, '2026']];
    const DUR = 4.6;
    return hd('04 — Journey', '2023년 첫 웹부터 2026년 최우수상까지, 쉬지 않고 꽂아 온 깃발', '블록체인 스쿨에서 처음 웹을 만든 뒤 해커톤 · 스터디 · SSAFY를 거쳐, 팀 프로젝트 9개 중 8개에서 화면을 만들었습니다.') +
      `<div class="rm-legend a fade" ${st(0.3)}>${[['edu', '교육'], ['pj', '프로젝트'], ['aw', '수상'], ['ce', '자격']].map(([c, t]) => `<span><i style="--c:${C[c]}"></i>${t}</span>`).join('')}</div>
      <div class="rm">
        <div class="rm-track"></div><div class="rm-gap" style="left:4%;width:4%"></div><div class="rm-fill"></div>
        ${years.map(([x, y]) => `<div class="rm-year" style="left:${x * 100}%">${y}</div>`).join('')}
        ${items.map(([x, side, c, date, b, p, stem]) => `<div class="rm-item ${side} a ${side === 'up' ? 'rise' : 'rise'}" ${st((0.35 + x * DUR).toFixed(2), `left:${x * 100}%;--c:${C[c]};--stem:${stem}px`)}>
          <div class="rm-card"><time>${date}</time><b>${b}</b><p>${p}</p></div><span class="stem"></span><span class="dot"></span></div>`).join('')}
        <div class="rm-runner"><span class="run sprite"></span><span class="stand"></span></div>
      </div>`;
  }

  function history() {
    const aw = [
      ['2026.11', 'Pre-SKALA AI 해커톤 2026', 'SK AX 주관 · Ditto', '최우수상'],
      ['2026.10', 'SSAFY 핀테크 도메인 팀 프로젝트', '삼성전자 · 6인 · 앞서가게', '우수상'],
      ['2026.08', 'SSAFY 웹 팀 프로젝트', '삼성전자 · 6인 · PinGo', '우수상'],
      ['2026.06', '우리은행 × SSAFY AI · 금융소비자보호 아이디어 경진대회', '우리은행 · 3인 · 우리안에', '장려상'],
      ['2024.11', 'IP 기반 캡스톤디자인 경진대회', '교내 대회 · SafetySync', '최우수상'],
      ['2023.09', 'ETHCON Korea 2023', 'Polygon Public Goods Track · ETHcation', 'Winner'],
      ['2023.01', '모의면접 경진대회', '교내 대회', '최우수상'],
    ];
    const ce = [['2026.11', 'ADsP 데이터분석 준전문가', '한국데이터산업진흥원'], ['2025.08', 'OPIc 영어 IH', 'Intermediate High'], ['2024.09', '정보처리기사', '한국산업인력공단']];
    const edu = [
      ['2026.01 – 12', '삼성 청년 SW · AI 아카데미(SSAFY) 15기', '1년 과정 · Java · Spring · 웹 개발. 6인 팀 프로젝트 3번(웹 · 핀테크 · 자유 주제)과 2인 최종 프로젝트 1번'],
      ['2026.11', 'Pre-SKALA (SK AX)', '생성형 AI · AI Agent 교육, 3일 해커톤에서 최우수상'],
      ['2025.04 – 05', '코딩알려주는누나 리액트 스터디 3기', 'React · TanStack Query · Zustand, 5인 팀 프로젝트에서 Scrum Master'],
      ['2023.03 – 07', '멋쟁이사자처럼 블록체인 스쿨 3기', '스마트 컨트랙트 · NFT · Web3 서비스, 첫 웹 프로젝트 CelebDay'],
      ['2020.03 – 2025.02', '대학교 정보전기전자공학 졸업', '복수전공 컴퓨터공학'],
    ];
    let k = 0;
    return hd('05 — History', '수상 7번, 자격 3개, 그리고 직무와 이어진 교육', 'SSAFY는 삼성 청년 SW · AI 아카데미(1년, 15기)입니다. 교육 과정 안의 팀 프로젝트는 주제를 풀어 적었습니다.') +
      `<div class="bd"><div class="hx">
        <section class="card hx-col a flip" ${st(0.3)}><div class="k">Awards</div>
          ${aw.map(([d, b, p, r]) => `<div class="hx-row a rise" ${st(0.5 + (k++) * 0.06)}><time>${d}</time><div><b>${b}</b><p>${p}</p></div><span class="chip ${r === '최우수상' || r === 'Winner' ? 'award' : ''}">${r}</span></div>`).join('')}
        </section>
        <section class="card hx-col a flip" ${st(0.45)}><div class="k">Education · Experience</div>
          ${edu.map(([d, b, p], i) => `<div class="hx-edu a rise" ${st(0.6 + i * 0.08)}><time>${d}</time><div><b>${b}</b><p>${p}</p></div></div>`).join('')}
          <div class="k hx-k2">Certificates</div>
          ${ce.map(([d, b, p], i) => `<div class="hx-row hx-ce a rise" ${st(1 + i * 0.06)}><time>${d}</time><div><b>${b}</b><span>${p}</span></div><span class="chip line">자격</span></div>`).join('')}
        </section></div></div>`;
  }

  function projectsMap(v) {
    const S = 90, ox = 960, oy = 190;
    const iso = (gx, gy) => [ox + (gx - gy) * S * 0.866, oy + (gx + gy) * S * 0.5];
    const tiles = [[1, 7], [4, 6], [5, 3], [9, 2]];
    const route = [[-3, 7], [1, 7], [4, 7], [4, 6], [5, 6], [5, 3], [9, 3], [9, 2], [13, 2]];
    const pts = route.map(([a, b]) => iso(a, b));
    const segLen = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    const totalLen = segLen.reduce((a, b) => a + b, 0);
    const at = (idx) => segLen.slice(0, idx).reduce((a, b) => a + b, 0) / totalLen;
    const tileRouteIdx = [1, 3, 5, 7];
    const P0 = 0.6, PD = 3.2;
    const lines = [];
    for (let c = -8; c <= 18; c++) { const [x1, y1] = iso(c, -8); const [x2, y2] = iso(c, 18); lines.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`); const [a1, b1] = iso(-8, c); const [a2, b2] = iso(18, c); lines.push(`<line x1="${a1}" y1="${b1}" x2="${a2}" y2="${b2}"/>`); }
    const d = 'M' + pts.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join(' L');
    const A = 0.866 * S * 0.78, B = 0.5 * S * 0.78, T = 24;
    const labelPos = [[110, 300], [640, 735], [1000, 300], [1500, 780]];
    const tileSvg = tiles.map(([gx, gy], i) => {
      const [cx, cy] = iso(gx, gy);
      const dl = (P0 + at(tileRouteIdx[i]) * PD).toFixed(2);
      return `<ellipse class="iso-halo" cx="${cx}" cy="${cy + 30}" rx="${A * 1.7}" ry="${B * 1.7}" fill="url(#halo${i})" style="--d:${dl}s"/>
        <g class="iso-tile" style="--d:${(dl - 0.25).toFixed(2)}s">
          <polygon class="l" points="${cx - A},${cy} ${cx},${cy + B} ${cx},${cy + B + T} ${cx - A},${cy + T}"/>
          <polygon class="r" points="${cx},${cy + B} ${cx + A},${cy} ${cx + A},${cy + T} ${cx},${cy + B + T}"/>
          <polygon class="top" points="${cx},${cy - B} ${cx + A},${cy} ${cx},${cy + B} ${cx - A},${cy}"/>
          <text transform="matrix(0.866 0.5 -0.866 0.5 ${cx} ${cy})" text-anchor="middle" dominant-baseline="middle">${P[i].no}</text>
        </g>`;
    }).join('');
    const labels = P.map((p, i) => {
      const dl = (P0 + at(tileRouteIdx[i]) * PD).toFixed(2);
      return `<div class="iso-label a pop" ${st(dl, `left:${labelPos[i][0]}px;top:${labelPos[i][1]}px;--c:${p.color}`)}>
        <span class="pg">p.{{p:${p.id}-a}}</span><div class="no">PROJECT ${p.no}</div><b>${p.name}</b><p>${p.one}</p>
        <div class="chips">${(v === 'pm' && p.id === 'apseogage' ? ['우수상', '기획 · FE · 인증 BE', 'PM 아님'] : p.chips).map((c, j) => `<span class="${j === 0 && /상/.test(c) ? 'aw' : ''}">${c}</span>`).join('')}</div></div>`;
    }).join('');
    return `<div class="iso"><svg viewBox="0 0 1920 1080" aria-hidden="true">
        <defs>
          <filter id="isoGlow" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="6"/></filter>
          <linearGradient id="tileTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dfe7ef"/></linearGradient>
          <radialGradient id="gridFade"><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
          <mask id="gridMask"><rect width="1920" height="1080" fill="url(#gridFade)"/></mask>
          ${P.map((p, i) => `<radialGradient id="halo${i}"><stop offset="0" stop-color="${p.color}" stop-opacity=".9"/><stop offset="1" stop-color="${p.color}" stop-opacity="0"/></radialGradient>`).join('')}
        </defs>
        <g class="iso-grid" mask="url(#gridMask)">${lines.join('')}</g>
        <path class="iso-path base" d="${d}"/>
        <path class="iso-path glow a draw" pathLength="1" d="${d}" style="--d:${P0}s;--t:${PD}s"/>
        <path class="iso-path core a draw" pathLength="1" d="${d}" style="--d:${P0}s;--t:${PD}s"/>
        ${tileSvg}
      </svg>${labels}</div>` +
      hd('06 — Projects', '대표 프로젝트 네 개를 한 프로젝트에 두 장씩 증명합니다', v === 'fe' ? '첫 장은 개요 · 역할 · 기술 선택, 둘째 장은 문제 해결 · 성과 · 회고입니다.' : '첫 장은 개요 · 역할 · 내린 결정, 둘째 장은 실행 중 문제 · 결과 · 검증하지 못한 것입니다.');
  }

  /* 프로젝트 A — 개요 · 역할 · 기술(FE) / 결정(PM) */
  function projectA(p, v) {
    const x = p[v];
    const [main, subs, phones, fit] = p.shots;
    const shots = `<div class="pa-shots">
        <div class="ov-main a tilt" ${st(0.25)}>${img(main, p.name + ' 대표 화면').replace('<img', `<img style="object-fit:${fit || 'cover'}"`)}</div>
        ${phones ? [1, 2, 3].map((n, i) => `<div class="ov-phone a drop" ${st(0.7 + i * 0.12, `left:${430 + i * 106}px;top:${[96, 120, 104][i]}px;--r:${[-8, 4, 9][i]}deg`)}>${img('pingo/phone-' + n, 'PinGo 모바일 화면')}</div>`).join('') : ''}
        ${subs.map(([n, pos, r], i) => `<div class="ov-sub a drop" ${st(0.7 + i * 0.15, `${pos};--r:${r}deg`)}>${img(n)}</div>`).join('')}
      </div>`;
    return hd(`Project ${p.no} · ${p.name} — 개요 · 역할 · ${v === 'fe' ? '기술' : '결정'}`, p.ttl) +
      `<div class="bd"><div class="pa">
        <div class="pa-left">${shots}
          <div class="ov-meta a rise" ${st(0.9)}>${[['내 역할', x.me], ...p.meta].map(([k, b, w]) => `<div class="${w || ''}"><span class="k">${k}</span><b>${b}</b></div>`).join('')}</div>
          <ol class="pa-feat a fade" ${st(1.1)}>${p.feats.map((f, i) => `<li><i>${i + 1}</i>${f}</li>`).join('')}</ol>
        </div>
        <div class="pa-right">
          <div class="pa-bg a right" ${st(0.35)}><span class="k">배경</span><span class="num">${p.bg[0]}</span><p>${p.bg[1]}</p></div>
          <div class="pa-role a right" ${st(0.5)}><span class="k">나의 역할과 기여</span><p class="rl-me"><span>${x.me}</span> — ${x.meLine}</p>
            <ol class="rl-list">${x.contrib.map((c, i) => `<li class="a rise" ${st(0.65 + i * 0.08)}>${c}</li>`).join('')}</ol></div>
          <div class="pa-rows"><span class="k">${x.rowsK}</span>${x.rows.map(([h, t], i) => `<div class="pa-row a flip" ${st(0.95 + i * 0.12)}><h4>${h}</h4><p>${t}</p></div>`).join('')}</div>
          <p class="pa-team a fade" ${st(1.3)}><b>팀 분담</b> ${p.team}</p>
        </div></div></div>`;
  }

  /* 프로젝트 B — 문제 해결 · 성과 · 회고 */
  function projectB(p, v) {
    const { tr, rs } = p[v];
    const [h, ...rows] = tr.ba;
    return hd(`Project ${p.no} · ${p.name} — ${v === 'fe' ? '문제 해결 · 성과 · 회고' : '실행 중 문제 · 결과 · 검증'}`, tr.ttl) +
      `<div class="bd"><div class="pb">
        <div class="pb-left">
          <dl class="ts-ana">${tr.ana.map(([k, t], i) => `<div class="a left" ${st(0.3 + i * 0.1)}><dt>${k}</dt><dd>${t}</dd></div>`).join('')}</dl>
          <div class="ts-flow">${tr.flow.map(([k, t], i) => `<div class="a pop" ${st(0.6 + i * 0.22)}><b>${i + 1}</b><span>${k}</span><p>${t}</p></div>`).join('')}</div>
          <table class="ba a rise" ${st(1.2)}><thead><tr>${h.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>
            ${rows.map((r) => `<tr><td>${r[0]}</td><td class="b">${r[1]}</td><td class="af">${r[2]}</td></tr>`).join('')}</tbody></table>
          <p class="ts-note a fade" ${st(1.5)}>${tr.note}</p>
        </div>
        <div class="pb-right">
          <div class="pb-nums">${rs.nums.map(([n, t, c], i) => `<div class="card a pop" ${st(0.5 + i * 0.12)}><span class="num" ${c === false ? '' : `data-count="${0.6 + i * 0.12}"`}>${n}</span><p>${t}</p></div>`).join('')}</div>
          <div class="card pb-retro a flip" ${st(0.9)}>${rs.retro.map(([k, t]) => `<div><b>${k}</b><p>${t}</p></div>`).join('')}</div>
          <div class="pb-unv ${v === 'pm' ? 'big' : ''} a rise" ${st(1.2)}><span class="k">검증하지 못한 것</span><p>${rs.unv}</p></div>
        </div></div></div>`;
  }

  function others() {
    const cards = [
      ['others/magsseojang', '막써장', '2026.06 · 2인', '엉킨 고민을 LLM이 사실 · 해석 · 감정 · 걱정 · 행동 의도로 나누고 질문 다섯 개로 따라가는 서비스', '서비스 기획 · Backend', '핵심 LLM 로직 1,973줄 중 1,932줄 · 지어낸 선택지 36% → 7%(실험, 대신 무관한 선택지 증가)'],
      [null, '우리안에', '2026.05 · 3인', '"추천 → 가입" 대신 "상황 확인 → 정보 이해 → 위험 확인 → 사용자 선택"으로 설계한 금융 자립 로드맵', '팀장 · 서비스 기획', '<span class="chip award">장려상</span>우리은행 × SSAFY AI · 금융소비자보호 경진대회'],
      ['others/ethcation-1', 'ETHcation', '2023.09 · 해커톤', 'ERC-4337로 약 5단계의 블록체인 이용 절차를 일반 웹처럼 1-Click 흐름으로', '기획 · UI/UX · Frontend', '<span class="chip award">Winner</span>ETHCON Korea 2023 Polygon Public Goods Track'],
      ['others/chainstay', 'ChainStay', '2024.05 – 06 · 4인', '체인이 달라도 스테이블코인으로 숙소를 예약하는 dApp (Chainlink 해커톤)', 'Frontend', '홈 · 숙소 상세 · 로그인 모달 · 결제 · 마이페이지 화면 전부'],
      ['others/celebday', 'CELEBDAY', '2023.06 – 07 · 3인', '친구들이 토큰으로 생일선물을 공동 펀딩하고 참여 기록을 NFT로 남기는 서비스', 'UI/UX · Full-Stack', '첫 프로젝트의 반복 수정 → 구현 전에 사용자 흐름부터 합의하는 방식으로'],
      ['others/onepiece', '느낌한조각', '2025.04 – 05 · 5인', '감정 기록 기반 일기 관리 웹 서비스 (리액트 스터디 3기)', 'Scrum Master · UI/UX · Frontend', '다이어리 페이지 406줄 중 403줄 · CRA → Vite 전환'],
    ];
    return hd('07 — More', '그 밖의 프로젝트', '대표 프로젝트 밖에서도 기획 · 화면 · 새 기술 적용을 이어 왔습니다.') +
      `<div class="bd"><div class="ot">${cards.map(([im, n, t, p, r, key], i) => `
        <article class="card ot-card a drop" ${st(0.3 + i * 0.1, `--r:${i % 2 ? 6 : -6}deg`)}>
          <div class="ot-img ${im ? '' : 'txt'}">${im ? img(im, n) : n}</div>
          <div class="ot-body"><div class="ot-top"><b>${n}</b><time>${t}</time></div><p>${p}</p><span class="ot-role">${r}</span><div class="ot-key">${key}</div></div>
        </article>`).join('')}</div></div>`;
  }

  function closing(v) {
    return `<div class="end-char"><span class="run sprite"></span><span class="stand"></span></div>
      <div class="end-copy">
        <div class="lbl a fade" ${st(0.1)}>Thank you</div>
        <h2 class="ttl a rise" ${st(0.25)}>${V[v].endTtl}</h2>
        <div class="end-list">${[['MAIL', CONTACT.email], ['TEL', CONTACT.phone], ['GITHUB', CONTACT.github]].filter(([, t]) => t).map(([k, t], i) => `<div class="a left" ${st(0.6 + i * 0.1)}><span class="k">${k}</span><span>${t}</span></div>`).join('')}</div>
        <div class="end-pages">${P.map((p, i) => `<span class="chip line a pop" ${st(1 + i * 0.08)}>${p.name} · p.{{p:${p.id}-a}}</span>`).join('')}</div>
      </div>`;
  }

  /* ============================================================
     조립
     ============================================================ */
  PF.meta = {
    fe: { title: '최주연 · 프론트엔드 개발자 포트폴리오', footer: 'FRONTEND PORTFOLIO', other: { href: 'pm.html', label: 'PM 버전 보기' } },
    pm: { title: '최주연 · PM · UX 포트폴리오', footer: 'PRODUCT MANAGER · UX PORTFOLIO', other: { href: 'fe.html', label: 'FE 버전 보기' } },
  };

  PF.build = function (v) {
    const list = [
      { id: 'cover', label: '표지 · 나는 누구인가', html: cover(v) },
      { id: 'cap', label: '핵심 역량', html: capability(v) },
      { id: 'proof', label: '대표 성과', html: proof(v) },
      { id: 'skills', label: '기술 스킬', html: skills(v) },
      { id: 'road', label: '걸어온 길', html: roadmap() },
      { id: 'hist', label: '이력 · 수상 · 교육', html: history() },
      { id: 'map', label: '대표 프로젝트 한눈에', cls: 'dark', html: projectsMap(v) },
      ...P.flatMap((p) => [
        { id: `${p.id}-a`, label: `${p.name} · 개요 · 역할 · ${v === 'fe' ? '기술' : '결정'}`, html: projectA(p, v), links: p.links },
        { id: `${p.id}-b`, label: `${p.name} · ${v === 'fe' ? '문제 해결 · 성과' : '실행 중 문제 · 결과'}`, html: projectB(p, v), links: p.links },
      ]),
      { id: 'others', label: '그 밖의 프로젝트', html: others(), links: [['GitHub · Choi-jujuyeon', GH.slice(0, -1)]] },
      { id: 'end', label: '마무리', html: closing(v) },
    ];
    const pos = Object.fromEntries(list.map((s, i) => [s.id, String(i + 1).padStart(2, '0')]));
    list.forEach((s) => { s.html = s.html.replace(/\{\{p:([\w-]+)\}\}/g, (_, id) => pos[id] || '??'); });
    return list;
  };
})();
