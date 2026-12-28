import { icon } from '../icons.js';

function svgChart(kind) {
  const wrap = (inner) => `<svg viewBox="0 0 280 130" width="100%" style="max-width:300px;height:130px" aria-hidden="true">${inner}</svg>`;
  const grad = `<defs><linearGradient id="cGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--primary)" stop-opacity="0.34"/><stop offset="100%" stop-color="var(--primary)" stop-opacity="0.02"/></linearGradient></defs>`;
  const grid = `<g stroke="var(--border)" stroke-width="1"><line x1="16" y1="25" x2="268" y2="25"/><line x1="16" y1="60" x2="268" y2="60"/><line x1="16" y1="95" x2="268" y2="95"/></g>`;

  switch (kind) {
    case 'chart-area':
      return `<svg viewBox="0 0 320 156" width="100%" style="max-width:320px;height:156px" aria-hidden="true">
        <defs><linearGradient id="cGradArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--primary)" stop-opacity="0.28"/><stop offset="100%" stop-color="var(--primary)" stop-opacity="0.16"/></linearGradient></defs>
        <g stroke="var(--border)" stroke-width="1" stroke-dasharray="3 3"><line x1="36" y1="20" x2="306" y2="20"/><line x1="36" y1="58" x2="306" y2="58"/><line x1="36" y1="96" x2="306" y2="96"/><line x1="36" y1="130" x2="306" y2="130"/></g>
        <g fill="var(--muted-light)" font-size="11" text-anchor="end"><text x="28" y="24">450</text><text x="28" y="62">300</text><text x="28" y="100">150</text><text x="28" y="134">0</text></g>
        <g fill="var(--muted-light)" font-size="11" text-anchor="middle"><text x="36" y="149">5월</text><text x="90" y="149">6월</text><text x="144" y="149">7월</text><text x="198" y="149">8월</text><text x="252" y="149">9월</text><text x="304" y="149">10월</text></g>
        <path d="M36,104 C68,84 102,80 144,96 C178,108 190,62 218,68 C246,74 268,94 306,42 L306,130 L36,130 Z" fill="url(#cGradArea)"/>
        <path d="M36,104 C68,84 102,80 144,96 C178,108 190,62 218,68 C246,74 268,94 306,42" fill="none" stroke="var(--primary)" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`;
    case 'chart-area-linear':
      return wrap(`${grad}${grid}<path d="M16,98 L68,72 L120,80 L172,38 L220,52 L268,22 L268,110 L16,110 Z" fill="url(#cGrad)"/><path d="M16,98 L68,72 L120,80 L172,38 L220,52 L268,22" fill="none" stroke="var(--primary)" stroke-width="2.4"/>`);
    case 'chart-area-step':
      return wrap(`${grad}${grid}<path d="M16,95 H70 V68 H130 V78 H190 V38 H268 V110 H16 Z" fill="url(#cGrad)"/><path d="M16,95 H70 V68 H130 V78 H190 V38 H268" fill="none" stroke="var(--primary)" stroke-width="2.4"/>`);
    case 'chart-area-stacked':
      return wrap(`${grid}<path d="M16,110 L16,74 C80,68 150,48 268,36 L268,110 Z" fill="var(--primary-soft)"/><path d="M16,110 L16,92 C90,82 160,72 268,58 L268,110 Z" fill="var(--primary)"/>`);
    case 'chart-bar':
      return wrap(`${grid}<g fill="var(--primary)"><rect x="28" y="64" width="24" height="46" rx="6"/><rect x="70" y="42" width="24" height="68" rx="6"/><rect x="112" y="54" width="24" height="56" rx="6"/><rect x="154" y="24" width="24" height="86" rx="6"/><rect x="196" y="46" width="24" height="64" rx="6"/><rect x="238" y="34" width="24" height="76" rx="6"/></g>`);
    case 'chart-bar-h':
      return wrap(`<g fill="var(--primary)"><rect x="20" y="18" width="180" height="16" rx="5"/><rect x="20" y="44" width="230" height="16" rx="5" opacity="0.85"/><rect x="20" y="70" width="140" height="16" rx="5" opacity="0.7"/><rect x="20" y="96" width="205" height="16" rx="5" opacity="0.55"/></g>`);
    case 'chart-bar-multi':
      return wrap(`${grid}<g><rect x="26" y="54" width="14" height="56" rx="4" fill="var(--primary)"/><rect x="42" y="72" width="14" height="38" rx="4" fill="var(--primary-soft)"/><rect x="92" y="34" width="14" height="76" rx="4" fill="var(--primary)"/><rect x="108" y="56" width="14" height="54" rx="4" fill="var(--primary-soft)"/><rect x="158" y="42" width="14" height="68" rx="4" fill="var(--primary)"/><rect x="174" y="28" width="14" height="82" rx="4" fill="var(--primary-soft)"/><rect x="224" y="26" width="14" height="84" rx="4" fill="var(--primary)"/><rect x="240" y="48" width="14" height="62" rx="4" fill="var(--primary-soft)"/></g>`);
    case 'chart-bar-stacked':
      return wrap(`${grid}<g><rect x="36" y="68" width="28" height="42" rx="4" fill="var(--primary)"/><rect x="36" y="44" width="28" height="22" rx="4" fill="#60A5FA"/><rect x="96" y="54" width="28" height="56" rx="4" fill="var(--primary)"/><rect x="96" y="26" width="28" height="26" rx="4" fill="#60A5FA"/><rect x="156" y="62" width="28" height="48" rx="4" fill="var(--primary)"/><rect x="156" y="38" width="28" height="22" rx="4" fill="#60A5FA"/><rect x="216" y="46" width="28" height="64" rx="4" fill="var(--primary)"/><rect x="216" y="20" width="28" height="24" rx="4" fill="#60A5FA"/></g>`);
    case 'chart-bar-neg':
      return wrap(`<line x1="16" y1="68" x2="268" y2="68" stroke="var(--border-strong)" stroke-width="1.5"/><rect x="34" y="34" width="24" height="34" rx="4" fill="var(--primary)"/><rect x="82" y="68" width="24" height="28" rx="4" fill="var(--destructive)" opacity="0.8"/><rect x="130" y="20" width="24" height="48" rx="4" fill="var(--primary)"/><rect x="178" y="68" width="24" height="38" rx="4" fill="var(--destructive)" opacity="0.8"/><rect x="226" y="42" width="24" height="26" rx="4" fill="var(--primary)"/>`);
    case 'chart-line':
    case 'chart-line-smooth':
    case 'chart-line-step':
    case 'chart-line-dots':
    case 'chart-line-multi': {
      const d = kind === 'chart-line-step'
        ? 'M16,94 H76 V64 H136 V74 H196 V34 H264'
        : kind === 'chart-line-smooth'
          ? 'M16,92 C66,80 98,38 140,56 C182,74 218,22 264,28'
          : 'M16,92 L76,66 L136,74 L196,34 L264,46';
      const dots = kind === 'chart-line-dots'
        ? `<g fill="var(--primary)" stroke="#fff" stroke-width="2"><circle cx="16" cy="92" r="4.5"/><circle cx="76" cy="66" r="4.5"/><circle cx="136" cy="74" r="4.5"/><circle cx="196" cy="34" r="4.5"/><circle cx="264" cy="46" r="4.5"/></g>`
        : '';
      const extra = kind === 'chart-line-multi'
        ? `<path d="M16,74 L76,84 L136,48 L196,62 L264,24" fill="none" stroke="#60A5FA" stroke-width="2.2" stroke-dasharray="4 4"/>`
        : '';
      return wrap(`${grid}<path d="${d}" fill="none" stroke="var(--primary)" stroke-width="2.6" stroke-linecap="round"/>${extra}${dots}`);
    }
    case 'chart-pie':
      return wrap(`<g transform="translate(140,65)"><circle r="48" fill="var(--primary-soft)"/><path d="M0,0 L0,-48 A48,48 0 0,1 46,13 Z" fill="var(--primary)"/><path d="M0,0 L46,13 A48,48 0 0,1 -28,39 Z" fill="#3B82F6"/></g>`);
    case 'chart-donut':
    case 'chart-donut-total':
      return wrap(`<g transform="translate(140,65)"><circle r="44" fill="none" stroke="var(--surface-2)" stroke-width="16"/><circle r="44" fill="none" stroke="var(--primary)" stroke-width="16" stroke-dasharray="190 276" transform="rotate(-90)" stroke-linecap="round"/>${kind === 'chart-donut-total' ? '<text text-anchor="middle" y="6" fill="var(--fg)" font-size="18" font-weight="800">1,284</text>' : ''}</g>`);
    case 'chart-radar':
      return wrap(`<g transform="translate(140,65)" fill="none" stroke="var(--border-strong)"><polygon points="0,-46 44,-14 28,38 -28,38 -44,-14"/><polygon points="0,-24 22,-7 14,19 -14,19 -22,-7"/><polygon points="0,-38 34,-8 18,30 -24,22 -30,-10" fill="var(--primary)" fill-opacity="0.22" stroke="var(--primary)" stroke-width="2"/></g>`);
    case 'chart-radial':
      return wrap(`<g transform="translate(140,65)"><circle r="46" fill="none" stroke="var(--surface-2)" stroke-width="10"/><circle r="46" fill="none" stroke="var(--primary)" stroke-width="10" stroke-dasharray="215 290" stroke-linecap="round" transform="rotate(-90)"/><circle r="31" fill="none" stroke="var(--surface-2)" stroke-width="10"/><circle r="31" fill="none" stroke="#60A5FA" stroke-width="10" stroke-dasharray="128 195" stroke-linecap="round" transform="rotate(-90)"/></g>`);
    case 'chart-tooltip':
      return wrap(`<rect x="78" y="24" width="124" height="74" rx="12" fill="var(--bg)" stroke="var(--border-strong)"/><circle cx="98" cy="48" r="5" fill="var(--primary)"/><text x="112" y="52" fill="var(--fg)" font-size="13" font-weight="600">방문자 4,280</text><circle cx="98" cy="74" r="5" fill="#60A5FA"/><text x="112" y="78" fill="var(--muted)" font-size="13" font-weight="500">전환율 12.4%</text>`);
    default:
      return wrap(`${grid}<path d="M16,90 L80,62 L144,70 L208,34 L264,44" fill="none" stroke="var(--primary)" stroke-width="2.6"/>`);
  }
}

export function renderComponentPreview(item, lang = 'ko') {
  const isKo = lang === 'ko';
  if (item.kind.startsWith('chart-')) return svgChart(item.kind);

  switch (item.slug) {
    case 'button':
      return `<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
        <button class="btn btn-primary" data-toast="${isKo ? '기본 버튼 클릭' : 'Primary clicked'}">${isKo ? '저장하기' : 'Save'}</button>
        <button class="btn btn-secondary">${isKo ? '보조 액션' : 'Secondary'}</button>
        <button class="btn btn-outline">${isKo ? '취소' : 'Cancel'}</button>
      </div>`;
    case 'switch':
      return `<div style="display:flex;align-items:center;gap:16px">
        <button type="button" class="ds-switch on" data-toggle-switch aria-label="on"></button>
        <button type="button" class="ds-switch" data-toggle-switch aria-label="off"></button>
      </div>`;
    case 'slosh-slider':
      return `<div class="wide-slider-wrap" data-wide-slider>
        <div class="wide-slider-fill" style="width:68%"></div>
        <input class="wide-slider-input" type="range" min="10" max="100" value="68" aria-label="Wide slider" />
      </div>`;
    case 'slider':
      return `<div style="width:100%;max-width:240px">
        <input type="range" class="range-slider" min="0" max="100" value="64" />
      </div>`;
    case 'radio-group':
      return `<div style="display:flex;flex-direction:column;gap:8px;font-size:14px">
        <label style="display:flex;align-items:center;gap:8px"><input type="radio" name="rg-${item.slug}" checked /> ${isKo ? '기본 딥 블루' : 'Default Deep Blue'}</label>
        <label style="display:flex;align-items:center;gap:8px"><input type="radio" name="rg-${item.slug}" /> ${isKo ? '슬레이트 네이비' : 'Slate Navy'}</label>
      </div>`;
    case 'checkbox':
      return `<div style="display:flex;flex-direction:column;gap:8px;font-size:14px">
        <label style="display:flex;align-items:center;gap:8px"><input type="checkbox" checked /> Pretendard Variable</label>
        <label style="display:flex;align-items:center;gap:8px"><input type="checkbox" checked /> ${isKo ? '다크모드 지원' : 'Dark mode support'}</label>
      </div>`;
    case 'select':
      return `<select class="select" style="max-width:220px"><option>Pretendard Variable</option><option>IBM Plex Sans KR</option><option>Noto Sans KR</option></select>`;
    case 'toolbar':
      return `<div style="display:inline-flex;gap:4px;padding:6px;border:1px solid var(--border);border-radius:12px;background:var(--bg)">
        <button class="btn btn-ghost btn-sm"><b>B</b></button>
        <button class="btn btn-ghost btn-sm"><i>I</i></button>
        <button class="btn btn-ghost btn-sm"><u>U</u></button>
        <button class="btn btn-primary btn-sm">${isKo ? '적용' : 'Apply'}</button>
      </div>`;
    case 'input':
      return `<input class="input" style="max-width:250px" placeholder="${isKo ? '이메일 주소 입력' : 'Enter email address'}" />`;
    case 'search':
      return `<div class="search-input-wrap" style="width:100%;max-width:250px">${icon('search', 15)}<input class="input" placeholder="${isKo ? '컴포넌트 검색...' : 'Search...'}" /></div>`;
    case 'password-input':
      return `<div style="position:relative;width:100%;max-width:240px">
        <input class="input" type="password" value="meridian2026" style="padding-right:38px" />
        <button type="button" style="position:absolute;right:10px;top:9px;color:var(--muted)" data-toggle-pw>${icon('eye', 18)}</button>
      </div>`;
    case 'phone-input':
      return `<div style="display:flex;gap:8px;width:100%;max-width:250px">
        <select class="select" style="width:82px"><option>+82</option><option>+1</option></select>
        <input class="input" placeholder="010-1234-5678" />
      </div>`;
    case 'code-input':
      return `<div style="display:flex;gap:6px">${['4','8','2','','',''].map((v) => `<input class="input tabular-nums" maxlength="1" value="${v}" style="width:38px;height:44px;text-align:center;font-weight:700;padding:0" />`).join('')}</div>`;
    case 'number-stepper':
      return `<div style="display:inline-flex;align-items:center;border:1px solid var(--border-strong);border-radius:10px;overflow:hidden;background:var(--bg)">
        <button class="btn btn-ghost btn-sm" data-step="-1">${icon('minus', 15)}</button>
        <span class="tabular-nums" style="min-width:42px;text-align:center;font-weight:700" data-step-val>3</span>
        <button class="btn btn-ghost btn-sm" data-step="1">${icon('plus', 15)}</button>
      </div>`;
    case 'date-picker':
      return `<input class="input" type="date" value="2026-12-28" style="max-width:200px" />`;
    case 'time-picker':
      return `<input class="input" type="time" value="14:30" style="max-width:160px" />`;
    case 'voice-recorder':
      return `<button type="button" class="btn btn-primary btn-pill voice-btn recording" data-toggle-voice><span class="eq-bars"><span></span><span></span><span></span><span></span></span> ${isKo ? '녹음 중 · 00:14' : 'Recording · 00:14'}</button>`;
    case 'signature-input':
      return `<div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end">
        <canvas width="260" height="104" data-sig-pad style="border:1.5px dashed var(--border-strong);border-radius:14px;background:var(--bg);cursor:crosshair;touch-action:none"></canvas>
        <button type="button" class="btn btn-ghost btn-sm" data-sig-clear>${isKo ? '서명 지우기' : 'Clear'}</button>
      </div>`;
    case 'file-drop':
      return `<div style="width:100%;max-width:260px;padding:22px;border:1.5px dashed var(--primary);border-radius:16px;background:var(--primary-tint);text-align:center;font-size:13px;color:var(--primary)">
        ${icon('upload', 22)}
        <div style="margin-top:6px;font-weight:600">${isKo ? '파일을 끌어다 놓으세요' : 'Drop files here'}</div>
      </div>`;
    case 'classic-tabs':
      return `<div class="underline-tabs" style="margin:0"><span class="underline-tab active">${isKo ? '개요' : 'Overview'}</span><span class="underline-tab">${isKo ? '토큰' : 'Tokens'}</span><span class="underline-tab">${isKo ? '가이드' : 'Guide'}</span></div>`;
    case 'tabs':
      return `<div class="segmented"><button class="active">${isKo ? '월간' : 'Monthly'}</button><button>${isKo ? '연간' : 'Yearly'}</button></div>`;
    case 'filter':
      return `<div style="display:flex;gap:6px;flex-wrap:wrap"><span class="pill-tab active">${isKo ? '전체' : 'All'}</span><span class="pill-tab">UI</span><span class="pill-tab">UX</span></div>`;
    case 'navigation-bar':
      return `<div style="width:100%;max-width:280px;display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-radius:12px;border:1px solid var(--border);background:var(--bg);font-size:13px;font-weight:600">
        <span style="color:var(--primary)">MERIDIAN</span>
        <span style="color:var(--muted);font-weight:500">${isKo ? '브랜드 · 블록' : 'Brand · Blocks'}</span>
      </div>`;
    case 'breadcrumb':
      return `<div class="breadcrumb" style="margin:0"><span>${isKo ? '홈' : 'Home'}</span><span>/</span><span>${isKo ? '컴포넌트' : 'Components'}</span><span>/</span><strong style="color:var(--fg)">${isKo ? '버튼' : 'Button'}</strong></div>`;
    case 'table-of-contents':
      return `<div style="display:flex;flex-direction:column;gap:6px;font-size:13px;border-left:2px solid var(--border);padding-left:12px">
        <span style="color:var(--primary);font-weight:600">${isKo ? '1. 색상 토큰' : '1. Color tokens'}</span>
        <span style="color:var(--muted)">${isKo ? '2. 타이포그래피' : '2. Typography'}</span>
        <span style="color:var(--muted)">${isKo ? '3. 간격 기준' : '3. Spacing scale'}</span>
      </div>`;
    case 'accordion':
      return `<details open style="width:100%;max-width:270px;border:1px solid var(--border);border-radius:12px;padding:10px 14px;background:var(--bg);font-size:13px">
        <summary style="font-weight:600;cursor:pointer">${isKo ? '다크모드를 지원하나요?' : 'Does it support dark mode?'}</summary>
        <p style="margin-top:8px;color:var(--muted)">${isKo ? '네, CSS 변수로 즉시 전환됩니다.' : 'Yes, via live CSS variables.'}</p>
      </details>`;
    case 'tree-view':
      return `<div style="font-size:13px;line-height:1.9">
        <div style="font-weight:600">▾ design-system</div>
        <div style="padding-left:14px;color:var(--primary)">• tokens.css</div>
        <div style="padding-left:14px;color:var(--muted)">• components.js</div>
      </div>`;
    case 'playback-pagination':
      return `<div style="display:flex;flex-direction:column;align-items:center;gap:14px">
        <div style="display:flex;gap:8px">
          <img src="./assets/sailboats.jpg" alt="Slide 1" style="width:108px;height:108px;object-fit:cover;border-radius:10px;box-shadow:var(--shadow-xs)" />
          <img src="./assets/promenade.jpg" alt="Slide 2" style="width:108px;height:108px;object-fit:cover;border-radius:10px;box-shadow:var(--shadow-xs)" />
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <div class="playback-pill">
            <span class="playback-dot-active"></span>
            <span style="width:6px;height:6px;border-radius:99px;background:var(--fg)"></span>
            <span style="width:6px;height:6px;border-radius:99px;background:var(--muted-light);opacity:0.5"></span>
            <span style="width:6px;height:6px;border-radius:99px;background:var(--muted-light);opacity:0.5"></span>
          </div>
          <span style="width:24px;height:24px;border-radius:99px;background:var(--surface-2);display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:800">II</span>
        </div>
      </div>`;
    case 'segmented-progress':
      return `<div class="story-card">
        <img src="./assets/sailboats.jpg" alt="Story card" />
        <div class="story-bars"><span class="done"></span><span class="active"></span><span></span><span></span></div>
        <div class="story-overlay-head"><span>Meridian · Art</span><span style="font-size:11px">II</span></div>
      </div>`;
    case 'pagination':
      return `<div style="display:flex;gap:6px"><span class="btn btn-primary btn-sm">1</span><span class="btn btn-outline btn-sm">2</span><span class="btn btn-outline btn-sm">3</span></div>`;
    case 'tag':
    case 'badge':
      return `<div style="display:flex;gap:6px;flex-wrap:wrap"><span class="ds-badge">${isKo ? '신규' : 'New'}</span><span class="ds-badge success">${isKo ? '완료' : 'Done'}</span><span class="ds-badge warning">${isKo ? '검토중' : 'Review'}</span></div>`;
    case 'progress':
      return `<svg width="32" height="32" viewBox="0 0 24 24" style="animation:spin 1s linear infinite"><circle cx="12" cy="12" r="9" fill="none" stroke="var(--surface-2)" stroke-width="3"/><path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round"/></svg><style>@keyframes spin{to{transform:rotate(360deg)}}</style>`;
    case 'skeleton':
      return `<div style="width:220px;display:flex;flex-direction:column;gap:8px"><div class="skeleton-bar" style="width:70%"></div><div class="skeleton-bar"></div><div class="skeleton-bar" style="width:86%"></div></div>`;
    case 'progress-bar':
      return `<div style="width:230px"><div class="ds-progress-track"><div class="ds-progress-fill" style="width:72%"></div></div></div>`;
    case 'avatar':
      return `<div style="position:relative"><div class="widget-avatar" style="width:46px;height:46px;font-size:16px">M</div><span style="position:absolute;right:1px;bottom:1px;width:11px;height:11px;border-radius:50%;background:var(--success);border:2px solid var(--bg)"></span></div>`;
    case 'avatar-group':
      return `<div style="display:flex"><div class="widget-avatar" style="border:2px solid var(--bg)">김</div><div class="widget-avatar" style="margin-left:-10px;border:2px solid var(--bg);background:var(--primary);color:#fff">박</div><div class="widget-avatar" style="margin-left:-10px;border:2px solid var(--bg);background:var(--fg);color:var(--bg)">이</div></div>`;
    case 'goal-ring':
      return `<svg width="92" height="92" viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="none" stroke="var(--surface-2)" stroke-width="10"/><circle cx="50" cy="50" r="38" fill="none" stroke="var(--primary)" stroke-width="10" stroke-dasharray="186 240" stroke-linecap="round" transform="rotate(-90 50 50)"/><text x="50" y="55" text-anchor="middle" fill="var(--fg)" font-size="18" font-weight="800">78%</text></svg>`;
    case 'challenge':
      return `<div style="display:grid;grid-template-columns:repeat(7,22px);gap:5px">${[1,1,1,0,1,1,0].map((v)=>`<span style="width:22px;height:22px;border-radius:6px;background:${v?'var(--primary)':'var(--border-strong)'}"></span>`).join('')}</div>`;
    case 'step-progress':
      return `<div style="display:flex;align-items:center;gap:8px;font-size:12px;font-weight:700"><span style="width:24px;height:24px;border-radius:50%;background:var(--primary);color:#fff;display:inline-flex;align-items:center;justify-content:center">1</span><span style="width:36px;height:2px;background:var(--primary)"></span><span style="width:24px;height:24px;border-radius:50%;background:var(--primary);color:#fff;display:inline-flex;align-items:center;justify-content:center">2</span><span style="width:36px;height:2px;background:var(--border-strong)"></span><span style="width:24px;height:24px;border-radius:50%;background:var(--surface-2);display:inline-flex;align-items:center;justify-content:center">3</span></div>`;
    case 'timeline':
      return `<div style="display:flex;flex-direction:column;gap:8px;font-size:13px;border-left:2px solid var(--primary);padding-left:12px"><div><strong>v1.0.0</strong> · Deep Blue 적용</div><div style="color:var(--muted)">v0.9.0 · 토큰 설계 완료</div></div>`;
    case 'table':
      return `<table class="ds-table" style="max-width:300px;background:var(--bg);border-radius:10px;overflow:hidden;border:1px solid var(--border)"><thead><tr><th>${isKo ? '모듈' : 'Module'}</th><th>${isKo ? '상태' : 'Status'}</th></tr></thead><tbody><tr><td>Brand</td><td><span class="ds-badge success">OK</span></td></tr><tr><td>Tokens</td><td><span class="ds-badge">v1.0</span></td></tr></tbody></table>`;
    case 'contributions':
      return `<div style="display:grid;grid-template-columns:repeat(10,14px);gap:4px">${Array.from({length:30},(_,i)=>{const lvl=(i*7)%4;const op=[0.14,0.35,0.68,1][lvl];return `<span style="width:14px;height:14px;border-radius:3px;background:var(--primary);opacity:${op}"></span>`;}).join('')}</div>`;
    case 'carousel':
    case 'dot-pagination':
      return `<div style="display:flex;align-items:center;gap:8px">
        <span style="width:22px;height:7px;border-radius:99px;background:var(--primary)"></span>
        <span style="width:7px;height:7px;border-radius:99px;background:var(--border-strong)"></span>
        <span style="width:7px;height:7px;border-radius:99px;background:var(--border-strong)"></span>
      </div>`;
    case 'gradient-bloom':
      return `<canvas class="bloom-canvas" data-bloom-canvas style="width:152px;height:176px;border-radius:20px;box-shadow:inset 0 1px 0 rgba(255,255,255,0.7),0 18px 40px rgba(30,64,175,0.16);cursor:pointer"></canvas>`;
    case 'metal-glow':
      return `<span class="metal-disc" style="width:160px" aria-hidden="true">
        <canvas class="metal-surface" data-chrome-orb width="160" height="160"></canvas>
        <svg class="metal-rim" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="49.65" fill="none" stroke="currentColor" stroke-width="0.7" />
        </svg>
      </span>`;
    case 'inline-icon-cycling':
      return `<div class="cycle-sentence">${isKo ? '작은 아이디어' : 'Small ideas'}<span class="cycle-emoji" data-emoji-cycle="a">✨</span>${isKo ? '가 모여<br>더 좋은 경험' : ' build<br>better'}<span class="cycle-emoji" data-emoji-cycle="b">💛</span>${isKo ? '을 만듭니다.' : ' craft.'}</div>`;
    case 'stamp-stickers': {
      const hSeg = 'h2 a4 4 0 0 0 8 0 h2 '.repeat(7);
      const vSeg = 'v2 a4 4 0 0 0 0 8 v2 '.repeat(9);
      const hBack = 'h-2 a4 4 0 0 0 -8 0 h-2 '.repeat(7);
      const vBack = 'v-2 a4 4 0 0 0 0 -8 v-2 '.repeat(9);
      return `<div style="position:relative;width:100%">
        <button type="button" class="stamp-surface" data-stamp-surface aria-label="${isKo ? '우표 붙이기' : 'Add a stamp'}">
          <span class="stamp-empty" data-stamp-empty aria-hidden="true">
            <svg class="stamp-outline" viewBox="0 0 100 124" fill="none">
              <path d="M8 8 ${hSeg}${vSeg}${hBack}${vBack}Z" stroke="currentColor" stroke-width="1.5" />
            </svg>
            <span class="stamp-empty-add">${icon('plus', 20)}</span>
          </span>
        </button>
        <button type="button" class="stamp-reset-btn" data-stamp-reset hidden>${isKo ? '초기화' : 'Reset'}</button>
      </div>`;
    }
    case 'action-morph':
      return `<div class="morph-stage">
        <div class="morph-panel" hidden>
          <button type="button" class="btn btn-ghost btn-sm" style="justify-content:flex-start" data-toast="${isKo ? '새 컬러 토큰 추가' : 'New color token'}">${icon('palette', 14)} ${isKo ? '새 컬러 토큰' : 'New color token'}</button>
          <button type="button" class="btn btn-ghost btn-sm" style="justify-content:flex-start" data-toast="${isKo ? '컴포넌트 복제' : 'Duplicate UI'}">${icon('layers', 14)} ${isKo ? '컴포넌트 복제' : 'Duplicate UI'}</button>
        </div>
        <button type="button" class="morph-fab" data-morph-toggle aria-label="Expand panel">${icon('plus', 22)}</button>
      </div>`;
    case 'glass-tabbar':
      return `<div class="morph-tabbar-stage">
        <div class="glass-tabbar-v2" data-glass-tabs>
          <button type="button" class="active">${icon('home', 18)}<span>${isKo ? '홈' : 'Home'}</span></button>
          <button type="button">${icon('search', 18)}<span>${isKo ? '탐색' : 'Explore'}</span></button>
          <button type="button"><span class="tab-badge-dot">3</span>${icon('folder', 18)}<span>${isKo ? '저장' : 'Saved'}</span></button>
          <button type="button">${icon('user', 18)}<span>${isKo ? '프로필' : 'Profile'}</span></button>
        </div>
      </div>`;
    case 'liquid-glass':
      return `<div class="art-liquid-card">
        <img src="./assets/sailboats.jpg" alt="Sailboats" />
        <button type="button" class="liquid-gen-pill" data-toast="${isKo ? 'Liquid Glass 생성 완료' : 'Generated!'}">Generate</button>
      </div>`;
    case 'like-burst':
      return `<button type="button" data-burst-btn="heart" style="display:inline-flex;align-items:center;gap:6px;color:var(--fg-secondary);font-size:15px;font-weight:600;padding:10px 14px" aria-label="Like">${icon('heart', 20)} <span class="tabular-nums"></span></button>`;
    case 'clap':
      return `<button type="button" data-burst-btn="clap" style="display:inline-flex;align-items:center;gap:7px;color:var(--fg-secondary);font-size:15px;font-weight:600;padding:10px 14px" aria-label="Clap">👏 <span class="tabular-nums">0</span></button>`;
    case 'heat-map':
      return `<div class="heatmap-stage" data-heatmap-stage>
        <canvas class="heatmap-canvas" data-heatmap-canvas></canvas>
        <span class="heatmap-label">MERIDIAN</span>
      </div>`;
    case 'tilt-card':
      return `<div class="tilt-wrap" data-tilt-wrap>
        <div class="tilt-card-3d" data-tilt-card>
          <div class="tilt-glare" data-tilt-glare></div>
          <div style="font-size:12px;font-weight:700;opacity:0.8">MERIDIAN · 3D</div>
          <div style="font-size:20px;font-weight:800;margin-top:6px;letter-spacing:-0.02em">${isKo ? '딥 블루 카드' : 'Deep Blue Card'}</div>
          <div style="font-size:12.5px;opacity:0.82;margin-top:auto">${isKo ? '마우스를 올려 기울여 보세요' : 'Hover to tilt in 3D'}</div>
        </div>
      </div>`;
    case 'completion':
      return `<div class="check-ring-solid">${icon('check', 26)}</div>`;
    case 'confetti':
      return `<button type="button" class="btn btn-primary btn-pill" data-confetti-btn>🎉 ${isKo ? '완료 축하 터뜨리기' : 'Launch confetti'}</button>`;
    case 'progressive-blur':
      return `<div class="pblur-art-card">
        <img src="./assets/promenade.jpg" alt="Mediterranean promenade" />
        <div class="pblur-layer" style="height:86px;backdrop-filter:blur(2px);-webkit-backdrop-filter:blur(2px);background:linear-gradient(transparent,rgba(15,23,42,0.12))"></div>
        <div class="pblur-layer" style="height:60px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);background:linear-gradient(transparent,rgba(15,23,42,0.28))"></div>
        <div class="pblur-layer" style="height:36px;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);background:linear-gradient(transparent,rgba(15,23,42,0.44))"></div>
        <div class="pblur-caption">
          <div style="font-size:14.5px;font-weight:700">${isKo ? '니스의 느린 오후' : 'Slow afternoon'}</div>
          <div style="font-size:11.5px;opacity:0.92;margin-top:2px">${isKo ? '바닷바람 따라 걷는 해안 산책.' : 'Walk along the sunlit coast.'}</div>
        </div>
      </div>`;
    default:
      return `<div class="surface-card" style="padding:18px 24px;display:flex;align-items:center;gap:10px;font-weight:600;color:var(--primary)">${icon('sparkles', 20)} <span>${isKo ? item.ko : item.en}</span></div>`;
  }
}
