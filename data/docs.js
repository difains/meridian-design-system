export const DOC_GET_STARTED = [
  {
    slug: 'ai',
    ko: 'AI로 설치하기',
    en: 'Install with AI',
    descKo: '프로젝트에 MERIDIAN 디자인 토큰과 Pretendard·딥 블루 기본 규칙을 즉시 적용할 수 있는 프롬프트와 CSS 변수 안내입니다.',
    code: `:root {
  --font-display: "Pretendard Variable", "Pretendard", sans-serif;
  --font-body: "Pretendard Variable", "Pretendard", sans-serif;
  --primary: #1E40AF;
  --primary-hover: #1E3A8A;
  --primary-soft: #DBEAFE;
  --primary-tint: #EFF6FF;
  --fg: #0F172A;
  --muted: #475569;
  --bg: #FFFFFF;
  --surface: #F8FAFC;
  --border: rgba(15, 23, 42, 0.09);
  --radius-base: 14px;
  --radius-container: 22px;
}`,
  },
  {
    slug: 'registry',
    ko: '토큰 레지스트리',
    en: 'Token Registry',
    descKo: '현재 브랜드 설정 패널에서 생성되는 CSS 변수와 JSON 스키마 구조를 관리합니다.',
    code: `{
  "name": "meridian-design-system",
  "version": "1.0.0",
  "font": "Pretendard Variable",
  "primary": "#1E40AF",
  "darkPrimary": "#3B82F6",
  "categories": ["input", "navigation", "status", "data", "delight"]
}`,
  },
  {
    slug: 'changelog',
    ko: '변경 이력',
    en: 'Changelog',
    descKo: 'MERIDIAN 디자인 시스템의 주요 업데이트 내역입니다.',
    items: [
      { ver: 'v1.0.0', date: '2026-12-28', note: 'Compass 구조 기반 MERIDIAN 내부 시스템 구축 · Pretendard Variable + Deep Blue (#1E40AF) 적용 · 브랜드 생성기 전체 잠금 해제 · 컴포넌트 83종 및 블록 12종 통합.' },
    ],
  },
];

export const DOC_ELEMENTS = [
  { slug: 'colors', ko: '색', en: 'Colors', descKo: '딥 블루(#1E40AF) 메인 컬러와 슬레이트 뉴트럴 스케일, 라이트/다크 시맨틱 토큰입니다.' },
  { slug: 'typography', ko: '문자', en: 'Typography', descKo: 'Pretendard Variable 단일 서체 체계로 디스플레이부터 캡션까지 일관된 가독성을 유지합니다.' },
  { slug: 'icons', ko: '아이콘', en: 'Icons', descKo: '24×24 뷰박스 기준 통일된 선 굵기(--stroke-width)의 아웃라인 아이콘 세트입니다.' },
  { slug: 'writing', ko: '글쓰기', en: 'Writing', descKo: '명확하고 간결한 UI 카피 원칙: 능동형 문장, 일관된 용어, 숫자 단위 통일.' },
  { slug: 'spacing', ko: '간격', en: 'Spacing', descKo: '4px 기본 단위를 바탕으로 8, 12, 16, 24, 32, 48, 64px 리듬으로 여백을 설계합니다.' },
  { slug: 'elevation', ko: '높이', en: 'Elevation', descKo: '얇은 1px 경계선과 4단계 그림자(xs, sm, md, lg)로 정보 계층을 구분합니다.' },
  { slug: 'layout', ko: '레이아웃', en: 'Layout', descKo: '최대 1320px 컨테이너, 24px 좌우 패딩, 12컬럼 유연 그리드 기준입니다.' },
  { slug: 'motion', ko: '모션', en: 'Motion', descKo: 'cubic-bezier(0.22, 1, 0.36, 1) 감속 곡선으로 160~240ms 내에 반응하며 reduced-motion을 존중합니다.' },
];

export const DOC_UX = [
  { slug: 'cognitive', ko: '인지', en: 'Cognition', group: 'UX 디자인', descKo: '사용자의 시각적 스캔 경로를 고려해 핵심 정보와 보조 메타데이터의 대비를 명확히 합니다.' },
  { slug: 'judgment', ko: '판단', en: 'Criteria', group: 'UX 디자인', descKo: '선택지 수와 기본값을 합리적으로 제안해 의사결정 피로를 줄입니다.' },
  { slug: 'memory', ko: '기억', en: 'Memory', group: 'UX 디자인', descKo: '외워야 할 정보 대신 아이콘·라벨·이전 입력값 힌트로 인지 부담을 낮춥니다.' },
  { slug: 'emotion', ko: '감정', en: 'Emotion', group: 'UX 디자인', descKo: '성공·오류·완료 시점에 적절한 피드백과 정중한 톤으로 신뢰감을 형성합니다.' },
  { slug: 'attitudinal', ko: '태도 데이터', en: 'Attitudinal data', group: 'UX 리서치', descKo: '설문과 인터뷰로 사용자가 말로 표현하는 기대·만족·불편 요인을 수집합니다.' },
  { slug: 'behavioral', ko: '행동 데이터', en: 'Behavioral data', group: 'UX 리서치', descKo: '클릭률·이탈 구간·체류 시간 등 실제 행동 로그를 관찰합니다.' },
  { slug: 'interpretation', ko: '데이터 해석', en: 'Interpretation', group: 'UX 리서치', descKo: '정성적 인사이트와 정량적 지표를 교차 검증해 개선 우선순위를 정합니다.' },
  { slug: 'satisfaction', ko: '만족', en: 'Satisfaction', group: '사용자', descKo: '과업 완료율과 체감 편의성을 지속적으로 측정해 경험을 다듬습니다.' },
  { slug: 'problems', ko: '문제', en: 'Problems', group: '사용자', descKo: '사용자가 멈추거나 반복 시도하는 마찰 지점을 중심으로 가설을 세웁니다.' },
  { slug: 'journey', ko: '여정', en: 'Journey', group: '사용자', descKo: '탐색·가입·핵심 과업·재방문의 전 과정을 연결해 끊김 없는 흐름을 설계합니다.' },
];
