export const COMPONENT_CATEGORIES = [
  { id: 'input', ko: '입력', en: 'Input' },
  { id: 'navigation', ko: '탐색', en: 'Navigation' },
  { id: 'status', ko: '상태', en: 'Status' },
  { id: 'data', ko: '데이터', en: 'Data' },
  { id: 'delight', ko: '즐거움', en: 'Delight' },
];

const c = (slug, cat, ko, en, descKo, descEn, kind = '') => ({
  slug,
  cat,
  ko,
  en,
  descKo,
  descEn,
  kind: kind || slug,
  doKo: `${ko} 요소는 한 화면에서 명확한 단일 목적을 갖고, 대비율 4.5:1 이상을 유지하세요.`,
  dontKo: `비슷한 강조도의 ${ko} 요소를 과도하게 배치해 시각적 우선순위를 흐리지 마세요.`,
});

export const COMPONENTS = [
  // INPUT (19)
  c('button', 'input', '버튼', 'Button', '주요 액션과 보조 액션을 명확한 계층으로 전달합니다.', 'Communicates primary and secondary actions with clear hierarchy.'),
  c('switch', 'input', '토글', 'Toggle', '즉시 반영되는 켜짐/꺼짐 상태를 전환합니다.', 'Switches binary on/off states that take effect immediately.'),
  c('slider', 'input', '슬라이더', 'Slider', '연속 범위 안에서 수치를 직관적으로 조절합니다.', 'Adjusts numeric values smoothly across a continuous range.'),
  c('slosh-slider', 'input', '넓은 슬라이더', 'Wide slider', '높은 터치 영역으로 볼륨·톤 등을 감각적으로 조작합니다.', 'Large touch-target slider for expressive volume or tone control.'),
  c('radio-group', 'input', '단일 선택', 'Single Selection', '상호 배타적인 옵션 중 하나만 선택합니다.', 'Selects exactly one option from a mutually exclusive group.'),
  c('checkbox', 'input', '다중 선택', 'Multiple Selection', '목록에서 하나 이상의 항목을 자유롭게 선택합니다.', 'Allows selecting one or more items from a list.'),
  c('select', 'input', '드롭다운', 'Dropdown', '공간을 절약하며 여러 선택지 중 하나를 고릅니다.', 'Compact control for picking one option from a longer list.'),
  c('toolbar', 'input', '툴 바', 'Toolbar', '문서·캔버스 편집 도구를 한 줄에 묶어 제공합니다.', 'Groups related editing controls into a single compact row.'),
  c('input', 'input', '텍스트 필드', 'Text field', '이름·이메일·제목 등 한 줄 텍스트를 입력받습니다.', 'Single-line field for names, emails, or short inputs.'),
  c('search', 'input', '검색', 'Search', '키워드 입력과 즉시 초기화 버튼을 갖춘 검색 필드입니다.', 'Search input with icon cue and quick clear action.'),
  c('password-input', 'input', '비밀번호 입력', 'Password input', '가리기/보이기 토글과 보안 안내를 제공합니다.', 'Password input featuring visibility toggle.'),
  c('phone-input', 'input', '전화번호 입력', 'Phone input', '국가 번호와 자동 하이픈 서식을 지원합니다.', 'Phone field with country prefix and formatting.'),
  c('code-input', 'input', '6자리 코드 입력', '6-digit code input', '인증번호(OTP) 입력에 최적화된 6칸 분리 필드입니다.', 'Segmented 6-digit OTP verification input.'),
  c('number-stepper', 'input', '숫자 스테퍼', 'Number stepper', '증감 버튼으로 수량을 정밀하게 조절합니다.', 'Precision quantity adjuster with increment/decrement buttons.'),
  c('date-picker', 'input', '날짜 선택기', 'Date picker', '일정·기간 입력을 위한 직관적인 날짜 선택 컨트롤입니다.', 'Intuitive date selection control for scheduling.'),
  c('time-picker', 'input', '시간 선택기', 'Time picker', '시·분 단위로 정확한 시간을 지정합니다.', 'Compact hour and minute picker control.'),
  c('voice-recorder', 'input', '음성 녹음', 'Voice recorder', '녹음 시작/중지와 파형 상태를 시각적으로 표시합니다.', 'Audio recording control with live waveform state.'),
  c('signature-input', 'input', '서명 입력', 'Signature input', '마우스·터치로 전자 서명을 바로 그리는 캔버스입니다.', 'Canvas pad for capturing handwritten signatures.'),
  c('file-drop', 'input', '드래그 앤 드롭', 'Drag & drop', '파일을 끌어다 놓거나 클릭해 업로드하는 영역입니다.', 'Dropzone supporting drag-and-drop or click file upload.'),

  // NAVIGATION (13)
  c('classic-tabs', 'navigation', '탭', 'Tabs', '같은 계층의 콘텐츠 뷰를 언더라인 탭으로 전환합니다.', 'Underline tabs switching peer content views.'),
  c('tabs', 'navigation', '세그멘티드 컨트롤', 'Segmented control', '짧은 보기 모드 전환을 캡슐형 토글로 제공합니다.', 'Pill segmented control for quick view mode switching.'),
  c('filter', 'navigation', '칩 필터', 'Chip Filter', '카테고리와 속성 조건을 클릭 한 번으로 필터링합니다.', 'Clickable filter chips to refine lists quickly.'),
  c('navigation-bar', 'navigation', '네비게이션 바', 'Navigation Bar', '상단 전역 메뉴와 핵심 유틸리티를 정렬합니다.', 'Top global bar aligning primary links and utilities.'),
  c('breadcrumb', 'navigation', '브레드크럼', 'Breadcrumb', '현재 페이지의 상위 계층 경로를 보여줍니다.', 'Shows the hierarchical path to the current page.'),
  c('table-of-contents', 'navigation', '목차', 'Table of Contents', '긴 문서에서 섹션 간 빠른 이동을 돕습니다.', 'In-page anchor list for navigating long documentation.'),
  c('accordion', 'navigation', '아코디언', 'Accordion', '자주 묻는 질문이나 세부 정보를 접고 펼칩니다.', 'Expandable panels keeping dense content scannable.'),
  c('tree-view', 'navigation', '트리뷰', 'Tree view', '폴더·메뉴 등 다단계 계층 구조를 탐색합니다.', 'Hierarchical navigator for nested folders and menus.'),
  c('carousel', 'navigation', '캐러셀', 'Carousel', '카드나 이미지를 좌우로 넘겨 탐색합니다.', 'Horizontal slide viewer with prev/next controls.'),
  c('dot-pagination', 'navigation', '점 페이지네이션', 'Dot pagination', '온보딩·슬라이드 위치를 점 인디케이터로 안내합니다.', 'Minimal dot indicators for carousel step position.'),
  c('playback-pagination', 'navigation', '자동 재생 페이지네이션', 'Auto-play pagination', '진행 막대가 채워지며 다음 슬라이드로 이어집니다.', 'Animated progress dots for auto-playing stories.'),
  c('segmented-progress', 'navigation', '세그멘티드 프로그레스 바', 'Segmented progress bar', '스텝별 완료 비율을 분리된 구간으로 표시합니다.', 'Multi-segment bar illustrating step completion.'),
  c('pagination', 'navigation', '페이지네이션', 'Pagination', '많은 목록을 페이지 번호 단위로 나누어 탐색합니다.', 'Numbered page navigation for large datasets.'),

  // STATUS (11)
  c('tag', 'status', '태그', 'Tag', '속성·주제·키워드를 간결한 라벨로 분류합니다.', 'Concise labels classifying attributes or topics.'),
  c('badge', 'status', '뱃지', 'Badge', '진행 상태·알림 건수 등 핵심 메타 정보를 강조합니다.', 'Compact indicators highlighting status or counts.'),
  c('progress', 'status', '과정 표시', 'Progress', '불확정 작업이 진행 중임을 부드러운 스피너로 알립니다.', 'Indeterminate spinner communicating active loading.'),
  c('skeleton', 'status', '스켈레톤', 'Skeleton', '콘텐츠 로딩 전 레이아웃 자리표시자를 렌더링합니다.', 'Shimmer placeholder matching final content layout.'),
  c('progress-bar', 'status', '프로그레스 바', 'Progress Bar', '다운로드·설정 완료율을 직선 막대로 시각화합니다.', 'Linear bar communicating completion percentage.'),
  c('avatar', 'status', '아바타', 'Avatar', '사용자 프로필 이니셜·이미지와 접속 상태를 담습니다.', 'User avatar with initials and optional status dot.'),
  c('avatar-group', 'status', '아바타 모음', 'Avatar Group', '함께 작업하는 참여자 그룹을 겹쳐서 표시합니다.', 'Stacked avatars representing active collaborators.'),
  c('goal-ring', 'status', '원형 게이지', 'Circular Gauge', '목표 달성률을 원형 링과 중앙 수치로 요약합니다.', 'Circular progress ring summarizing goal completion.'),
  c('challenge', 'status', '습관 추적', 'Routine Tracker', '요일별 달성 현황을 체크 매트릭스로 추적합니다.', 'Daily streak matrix for tracking recurring routines.'),
  c('step-progress', 'status', '단계 진행 가로형', 'Horizontal Step Progress', '순차 프로세스의 현재 위치를 가로로 표시합니다.', 'Horizontal stepper guiding users through multi-step flows.'),
  c('timeline', 'status', '단계 진행 세로형', 'Vertical Step Progress', '이력·배포 로그를 시간순 세로 타임라인으로 정렬합니다.', 'Vertical timeline ordering events chronologically.'),

  // DATA (28)
  c('table', 'data', '테이블', 'Table', '정렬·상태 뱃지·수치 정렬을 갖춘 기본 데이터 표입니다.', 'Structured data table with tabular numbers and statuses.'),
  c('contributions', 'data', '활동량 히트맵', 'Activity Heatmap', '기간별 활동 밀도를 색상 농도로 시각화합니다.', 'Calendar grid visualizing activity intensity by color.'),
  c('area-chart', 'data', '영역 · 기본', 'Area · Default', '시간에 따른 추이를 부드러운 영역으로 표현합니다.', 'Smooth area chart visualizing trends over time.', 'chart-area'),
  c('area-chart-linear', 'data', '영역 · 직선', 'Area · Linear', '직선 세그먼트로 정확한 변화 폭을 드러냅니다.', 'Linear area chart emphasizing exact interval shifts.', 'chart-area-linear'),
  c('area-chart-step', 'data', '영역 · 단계', 'Area · Step', '요금·구간별 계단식 변화를 명확히 보여줍니다.', 'Step area chart showing discrete state changes.', 'chart-area-step'),
  c('area-chart-stacked', 'data', '영역 · 누적', 'Area · Stacked', '여러 계열의 합계와 구성 비중을 동시에 봅니다.', 'Stacked area chart comparing total and series share.', 'chart-area-stacked'),
  c('area-chart-normalized', 'data', '영역 · 100% 누적', 'Area · 100% Stacked', '시간별 구성 비율을 100% 기준으로 정규화합니다.', 'Normalized area chart highlighting relative mix.', 'chart-area-stacked'),
  c('area-chart-gradient', 'data', '영역 · 그라데이션', 'Area · Gradient', '딥 블루 그라데이션으로 추세 밀도를 강조합니다.', 'Area chart enhanced with vertical brand gradient.', 'chart-area'),
  c('bar-chart', 'data', '막대 · 기본', 'Bar · Default', '카테고리 간 크기를 세로 막대로 직관 비교합니다.', 'Vertical bar chart comparing category magnitudes.', 'chart-bar'),
  c('bar-chart-horizontal', 'data', '막대 · 가로', 'Bar · Horizontal', '긴 라벨 항목을 가로 막대로 읽기 쉽게 정렬합니다.', 'Horizontal bar chart ideal for long category labels.', 'chart-bar-h'),
  c('bar-chart-multiple', 'data', '막대 · 다중', 'Bar · Multiple', '동일 카테고리 내 복수 지표를 나란히 비교합니다.', 'Grouped bars comparing multiple series side by side.', 'chart-bar-multi'),
  c('bar-chart-stacked', 'data', '막대 · 누적', 'Bar · Stacked', '전체 규모와 하위 구성을 누적 막대로 표현합니다.', 'Stacked bars summarizing total and parts.', 'chart-bar-stacked'),
  c('bar-chart-labels', 'data', '막대 · 수치 라벨', 'Bar · Labels', '막대 상단에 정확한 수치를 바로 표시합니다.', 'Bar chart displaying direct numeric value labels.', 'chart-bar'),
  c('bar-chart-negative', 'data', '막대 · 음수', 'Bar · Negative', '증감·손익 등 양수와 음수 변동을 대비합니다.', 'Diverging bar chart contrasting positive and negative values.', 'chart-bar-neg'),
  c('line-chart', 'data', '선 · 직선', 'Line · Linear', '기간별 지표 변동을 명료한 직선으로 연결합니다.', 'Linear line chart tracking metric changes precisely.', 'chart-line'),
  c('line-chart-smooth', 'data', '선 · 곡선', 'Line · Smooth', '자연스러운 곡선으로 장기 추세를 강조합니다.', 'Smooth spline chart emphasizing overall trajectory.', 'chart-line-smooth'),
  c('line-chart-step', 'data', '선 · 단계', 'Line · Step', '상태 전환 시점을 계단형 선으로 표시합니다.', 'Step line chart capturing sudden threshold changes.', 'chart-line-step'),
  c('line-chart-dots', 'data', '선 · 데이터 점', 'Line · Dots', '각 측정 지점을 점 마커로 강조합니다.', 'Line chart highlighting each recorded data point.', 'chart-line-dots'),
  c('line-chart-multiple', 'data', '선 · 다중', 'Line · Multiple', '복수 계열 추세를 색상 대비로 비교합니다.', 'Multi-series line chart comparing parallel trends.', 'chart-line-multi'),
  c('pie-chart', 'data', '파이 · 기본', 'Pie · Default', '전체 대비 각 항목 비중을 원형 조각으로 표현합니다.', 'Classic pie chart displaying proportional share.', 'chart-pie'),
  c('pie-chart-labels', 'data', '파이 · 수치 라벨', 'Pie · Labels', '조각별 비율과 이름을 함께 표시합니다.', 'Pie chart labeled with category names and shares.', 'chart-pie'),
  c('donut-chart-basic', 'data', '도넛 · 기본', 'Donut · Default', '중심이 빈 깔끔한 원형 비중 차트입니다.', 'Clean ring chart for part-to-whole ratios.', 'chart-donut'),
  c('donut-chart', 'data', '도넛 · 합계', 'Donut · Total', '중앙에 합계 수치를 배치해 핵심을 빠르게 읽힙니다.', 'Donut chart displaying the aggregate total inside.', 'chart-donut-total'),
  c('radar-chart', 'data', '레이더 · 기본', 'Radar · Default', '다차원 역량 지표를 방사형으로 평가합니다.', 'Radar chart summarizing multi-axis capabilities.', 'chart-radar'),
  c('radar-chart-multiple', 'data', '레이더 · 다중', 'Radar · Multiple', '두 그룹의 다차원 역량을 겹쳐 비교합니다.', 'Overlaid radar series comparing two profiles.', 'chart-radar'),
  c('radial-chart', 'data', '방사형 · 단일', 'Radial · Single', '단일 목표 달성률을 호형 게이지로 표시합니다.', 'Single radial arc showing target progress.', 'chart-radial'),
  c('radial-chart-multiple', 'data', '방사형 · 다중', 'Radial · Multiple', '여러 KPI 달성률을 동심원 호로 한눈에 봅니다.', 'Concentric radial bars comparing KPI attainment.', 'chart-radial'),
  c('chart-tooltip-dot', 'data', '툴팁 · 점 표식', 'Tooltip · Dot', '마우스 호버 시 색상 점과 수치를 표시하는 툴팁입니다.', 'Chart tooltip pairing series color dots with values.', 'chart-tooltip'),

  // DELIGHT (12)
  c('gradient-bloom', 'delight', '그라데이션 블룸', 'Gradient Bloom', '브랜드 블루 광원이 부드럽게 퍼지는 강조 표면입니다.', 'Radiant brand-blue glow surface for hero moments.'),
  c('metal-glow', 'delight', '메탈릭 글로우', 'Metallic Glow', '금속 광택이 스쳐 지나가는 프리미엄 하이라이트입니다.', 'Animated metallic sheen highlight card.'),
  c('inline-icon-cycling', 'delight', '인라인 아이콘 사이클링', 'Inline Icon Cycling', '문맥에 맞춰 아이콘이 리듬감 있게 교체됩니다.', 'Inline icon cycler animating semantic symbols.'),
  c('stamp-stickers', 'delight', '우표 붙이기', 'Stamp Stickers', '성취·리액션에 재미를 더하는 인터랙티브 스탬프입니다.', 'Playful stamp stickers placed on click.'),
  c('action-morph', 'delight', '패널 확장', 'Panel Expansion', '버튼에서 상세 패널로 부드럽게 확장되는 전환입니다.', 'Fluid morph transition expanding a trigger into a panel.'),
  c('glass-tabbar', 'delight', '스크롤 모프', 'Scroll Morph', '반투명 플로팅 탭바가 스크롤에 반응합니다.', 'Floating translucent tabbar responding to scroll.'),
  c('confetti', 'delight', '콘페티', 'Confetti', '완료·축하 시점에 가볍게 터지는 파티클 피드백입니다.', 'Celebratory confetti burst on action completion.'),
  c('completion', 'delight', '성공', 'Success', '체크 아이콘이 그려지며 완료 상태를 분명히 알립니다.', 'Animated check mark confirming task completion.'),
  c('liquid-glass', 'delight', '리퀴드 글래스', 'Liquid Glass', '깊이감 있는 배경 블러와 유리 하이라이트 표면입니다.', 'Refractive frosted glass card surface.'),
  c('like-burst', 'delight', '좋아요', 'Like Burst', '클릭 시 파동과 함께 반응하는 좋아요 버튼입니다.', 'Interactive heart burst with live counter.'),
  c('progressive-blur', 'delight', '점진적 블러', 'Progressive Blur', '하단으로 갈수록 자연스럽게 번지는 오버레이 블러입니다.', 'Layered progressive blur fade mask.'),
  c('clap', 'delight', '클랩', 'Clap', '연속 클릭으로 숫자가 누적되는 응원 인터랙션입니다.', 'Cumulative clap counter with spring pop.'),
  c('heat-map', 'delight', '히트맵', 'Heat Map', '커서 움직임에 반응해 온도 그라데이션이 퍼지는 인터랙티브 히트맵 효과입니다.', 'Interactive thermal glow surface responding smoothly to pointer movement.'),
  c('tilt-card', 'delight', '틸트 카드', 'Tilt Card', '마우스 위치에 맞춰 3D 원근 기울기와 광택 하이라이트가 움직이는 카드입니다.', '3D perspective tilt card with dynamic specular glare highlight.'),
];

export function getComponentPrompt(item) {
  return `[MERIDIAN Design System] "${item.ko} (${item.en})" 컴포넌트를 구현해 주세요.
- 카테고리: ${item.cat}
- 서체: Pretendard Variable
- 메인 컬러: #1E40AF (호버 #1E3A8A, 소프트 #DBEAFE, 텍스트 #0F172A)
- 라운드: var(--radius-base, 14px)
- 다크모드([data-theme="dark"]) 및 WCAG AA 대비율 준수
- 설명: ${item.descKo}`;
}

export function getComponentSnippet(item) {
  return `<!-- MERIDIAN · ${item.ko} (${item.en}) -->
<section class="meridian-${item.slug}" data-category="${item.cat}">
  <!-- Pretendard Variable & Deep Blue (#1E40AF) token driven -->
  <button class="btn btn-primary">${item.ko}</button>
</section>`;
}
