import { icon, defaultBrandSymbol, BOARD_ICON_NAMES } from './icons.js';
import { I18N } from './data/i18n.js';
import { COMPONENT_CATEGORIES, COMPONENTS, getComponentPrompt, getComponentSnippet } from './data/components.js';
import { BLOCK_CATEGORIES, BLOCKS } from './data/blocks.js';
import { DOC_GET_STARTED, DOC_ELEMENTS, DOC_UX } from './data/docs.js';
import { renderWidgetsGrid } from './previews/widgets.js';
import { renderComponentPreview } from './previews/components.js?v=20261228i';
import { initMotion } from './motion.js?v=20261228i';
import { renderBlockMarkup } from './previews/blocks.js';

const STORAGE_KEY = 'meridian_ds_state_v1';

const DEFAULT_BRAND = {
  wordmark: 'MERIDIAN',
  customSymbol: '',
  hue: 224,       // Deep royal blue (#1E40AF)
  sat: 72,
  light: 40,
  tone: 0,        // -20..+20 adjustment
  radius: 14,
  stroke: 1.75,
  displayFont: 'Pretendard Variable',
  bodyFont: 'Pretendard Variable',
};

const FONT_OPTIONS = [
  'Pretendard Variable',
  'IBM Plex Sans KR',
  'Noto Sans KR',
  'Inter',
];

const BLUE_PRESETS = [
  { name: 'Royal Deep Blue', hex: '#1E40AF', hue: 224, sat: 72, light: 40 },
  { name: 'Navy Ink', hex: '#1E3A8A', hue: 224, sat: 64, light: 33 },
  { name: 'Ocean Slate', hex: '#1D4ED8', hue: 224, sat: 76, light: 48 },
  { name: 'Midnight Indigo', hex: '#312E81', hue: 243, sat: 47, light: 34 },
  { name: 'Steel Blue', hex: '#0F4C81', hue: 208, sat: 79, light: 28 },
];

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      lang: saved.lang || 'ko',
      theme: saved.theme || 'light',
      brand: { ...DEFAULT_BRAND, ...(saved.brand || {}) },
      compCat: 'all',
      compSearch: '',
      blockCat: 'all',
      docFilter: '',
      modalBlockId: null,
      modalDevice: 'desktop',
    };
  } catch {
    return {
      lang: 'ko',
      theme: 'light',
      brand: { ...DEFAULT_BRAND },
      compCat: 'all',
      compSearch: '',
      blockCat: 'all',
      docFilter: '',
      modalBlockId: null,
      modalDevice: 'desktop',
    };
  }
}

const state = loadState();

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    lang: state.lang,
    theme: state.theme,
    brand: state.brand,
  }));
}

function hslToHex(h, s, l) {
  s /= 100; l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return '#' + [f(0), f(8), f(4)].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
}

function getComputedBrandHex() {
  const b = state.brand;
  const sat = Math.max(20, Math.min(95, Number(b.sat) + Number(b.tone) * 0.5));
  const light = Math.max(24, Math.min(54, Number(b.light) + Number(b.tone) * 0.2));
  const primary = hslToHex(Number(b.hue), sat, light);
  const hover = hslToHex(Number(b.hue), Math.min(95, sat + 4), Math.max(18, light - 7));
  const soft = hslToHex(Number(b.hue), Math.min(95, Math.max(40, sat)), 90);
  const tint = hslToHex(Number(b.hue), Math.min(95, Math.max(35, sat)), 95);
  const secondary = hslToHex(Number(b.hue), Math.min(82, Math.max(30, sat - 10)), 88);
  return { primary, hover, soft, tint, secondary };
}

function applyBrandTokens() {
  const root = document.documentElement;
  root.setAttribute('data-theme', state.theme);
  const { primary, hover, soft, tint, secondary } = getComputedBrandHex();
  const isDark = state.theme === 'dark';

  root.style.setProperty('--primary', isDark ? hslToHex(Number(state.brand.hue), 85, 62) : primary);
  root.style.setProperty('--primary-hover', isDark ? hslToHex(Number(state.brand.hue), 90, 70) : hover);
  root.style.setProperty('--primary-soft', isDark ? `color-mix(in srgb, ${primary} 30%, transparent)` : soft);
  root.style.setProperty('--primary-tint', isDark ? `color-mix(in srgb, ${primary} 16%, transparent)` : tint);
  root.style.setProperty('--secondary-swatch', isDark ? '#1E3A5F' : secondary);
  root.style.setProperty('--radius-base', `${state.brand.radius}px`);
  root.style.setProperty('--radius-container', `${Math.min(30, Number(state.brand.radius) + 8)}px`);
  root.style.setProperty('--radius-sm', `${Math.max(4, Number(state.brand.radius) - 5)}px`);
  root.style.setProperty('--stroke-width', String(state.brand.stroke));

  const fallback = '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  root.style.setProperty('--font-display', `"${state.brand.displayFont}", "Pretendard Variable", ${fallback}`);
  root.style.setProperty('--font-body', `"${state.brand.bodyFont}", "Pretendard Variable", ${fallback}`);

  // Header brand sync
  const symEl = document.getElementById('header-symbol');
  const wmEl = document.getElementById('header-wordmark');
  if (symEl) symEl.innerHTML = state.brand.customSymbol ? `<img src="${state.brand.customSymbol}" alt="symbol" />` : defaultBrandSymbol();
  if (wmEl) wmEl.textContent = state.brand.wordmark || 'MERIDIAN';

  const langLbl = document.getElementById('lang-label');
  if (langLbl) langLbl.textContent = state.lang.toUpperCase();
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) themeBtn.innerHTML = icon(isDark ? 'sun' : 'moon', 18);
  const mobileBtn = document.getElementById('mobile-menu-btn');
  if (mobileBtn) mobileBtn.innerHTML = icon('menu', 20);
}

function showToast(msg) {
  const region = document.getElementById('toast-region');
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `${icon('check', 15)} <span>${msg}</span>`;
  region.appendChild(el);
  setTimeout(() => { el.remove(); }, 2400);
}

async function copyText(text, msg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(msg);
  } catch {
    showToast(msg);
  }
}

function getRoute() {
  const raw = (location.hash || '#/').slice(1);
  return raw.startsWith('/') ? raw : '/' + raw;
}

function renderNav(route) {
  const t = I18N[state.lang].nav;
  const links = [
    { href: '#/brand', match: '/brand', label: t.brand },
    { href: '#/components', match: '/components', label: t.components },
    { href: '#/blocks', match: '/blocks', label: t.blocks },
    { href: '#/docs/elements/colors', match: '/docs', label: t.docs },
  ];
  const html = links.map((l) => {
    const active = route === l.match || route.startsWith(l.match + '/');
    return `<a href="${l.href}" class="nav-link ${active ? 'active' : ''}">${l.label}</a>`;
  }).join('');
  document.getElementById('main-nav').innerHTML = html;
  document.getElementById('mobile-nav').innerHTML = html;
}

// ---------- Views ----------

function viewHome() {
  const t = I18N[state.lang].home;
  return `
    <section class="home-hero">
      <h1 class="home-h1">${t.title1}<br><span>${t.title2}</span></h1>
      <p class="home-sub">${t.desc}</p>
      <div class="home-cta-row">
        <a href="#/brand" class="btn btn-primary btn-pill">${t.ctaPrimary} ${icon('arrowRight', 16)}</a>
        <a href="#/components" class="btn btn-outline btn-pill">${t.ctaSecondary}</a>
      </div>
    </section>
    <section class="home-stage">
      ${renderWidgetsGrid(state.lang, 'home-bento')}
      <div class="home-quick-grid">
        ${t.quick.map((q) => `
          <a href="${q.href}" class="quick-link-card">
            <div class="quick-link-icon">${icon(q.icon, 18)}</div>
            <h3>${q.title}</h3>
            <p>${q.desc}</p>
          </a>
        `).join('')}
      </div>
    </section>
  `;
}

function viewBrand() {
  const t = I18N[state.lang].brand;
  const b = state.brand;
  const { primary, secondary } = getComputedBrandHex();
  const neutrals = [
    { idx: '01', hex: '#F8FAFC', ink: '#0F172A' },
    { idx: '02', hex: '#CBD5E1', ink: '#0F172A' },
    { idx: '03', hex: '#64748B', ink: '#FFFFFF' },
    { idx: '04', hex: '#334155', ink: '#FFFFFF' },
    { idx: '05', hex: '#0F172A', ink: '#FFFFFF' },
  ];

  return `
  <section class="brand-workspace">
    <div class="brand-board">
      <div class="board-row-2">
        <div class="board-card board-symbol-card" id="board-symbol">
          ${b.customSymbol ? `<img src="${b.customSymbol}" alt="Brand Symbol" />` : defaultBrandSymbol()}
        </div>
        <div class="board-card board-wordmark-card">
          <div class="board-wordmark-text" id="board-wordmark">${b.wordmark || 'MERIDIAN'}</div>
        </div>
      </div>

      <div class="board-card">
        <div class="board-icons-grid">
          ${BOARD_ICON_NAMES.map((n) => `<div class="board-icon-cell" title="${n}">${icon(n, 22)}</div>`).join('')}
        </div>
      </div>

      <div class="board-colors-row">
        <div class="color-swatch-card" style="background:${primary};color:#FFFFFF" data-copy-hex="${primary}">
          <span class="color-swatch-label">Primary</span>
          <span class="color-swatch-hex" id="swatch-primary-hex">${primary}</span>
        </div>
        <div class="color-swatch-card" style="background:${secondary};color:#0F172A" data-copy-hex="${secondary}">
          <span class="color-swatch-label">Secondary</span>
          <span class="color-swatch-hex" id="swatch-secondary-hex">${secondary}</span>
        </div>
        <div class="color-swatch-card" style="background:#0F172A;color:#FFFFFF" data-copy-hex="#0F172A">
          <span class="color-swatch-label">Tertiary</span>
          <span class="color-swatch-hex">#0F172A</span>
        </div>
      </div>

      <div class="board-card">
        <div class="board-type-list">
          <div class="type-row"><span style="font-family:var(--font-display);font-size:40px;font-weight:800;letter-spacing:-0.03em">Display · ${b.displayFont}</span><span class="type-meta">40 / 800</span></div>
          <div class="type-row"><span style="font-family:var(--font-display);font-size:30px;font-weight:700">Heading 1 · 가나다 ABC</span><span class="type-meta">30 / 700</span></div>
          <div class="type-row"><span style="font-family:var(--font-display);font-size:22px;font-weight:700">Heading 2 · 명확한 정보 계층</span><span class="type-meta">22 / 700</span></div>
          <div class="type-row"><span style="font-family:var(--font-body);font-size:15px;color:var(--fg-secondary)">Paragraph · ${b.bodyFont} 기반 본문은 긴 한국어 문단에서도 편안한 가독성을 유지합니다.</span><span class="type-meta">15 / 400</span></div>
          <div class="type-row"><span style="font-family:var(--font-body);font-size:13px;color:var(--muted)">Caption · 보조 설명, 날짜, 메타데이터 123,456</span><span class="type-meta">13 / 400</span></div>
        </div>
      </div>

      <div class="neutral-scale">
        ${neutrals.map((n) => `<div class="neutral-step" style="background:${n.hex};color:${n.ink}" data-copy-hex="${n.hex}"><span>${n.idx}</span><span>${n.hex}</span></div>`).join('')}
      </div>

      ${renderWidgetsGrid(state.lang, 'widgets-grid')}
    </div>

    <aside class="brand-panel" aria-label="Brand settings">
      <div class="panel-header">
        <h2 class="panel-title">${t.settings}</h2>
        <span class="ds-badge">${state.lang === 'ko' ? '실시간' : 'Live'}</span>
      </div>

      <div class="control-group">
        <div class="control-label-row"><span>${t.appearance}</span></div>
        <div class="segmented" style="width:100%">
          <button type="button" style="flex:1;justify-content:center" class="${state.theme === 'light' ? 'active' : ''}" data-set-theme="light">${icon('sun', 14)} ${t.light}</button>
          <button type="button" style="flex:1;justify-content:center" class="${state.theme === 'dark' ? 'active' : ''}" data-set-theme="dark">${icon('moon', 14)} ${t.dark}</button>
        </div>
      </div>

      <div class="control-group">
        <div class="control-label-row"><span>${t.symbol}</span></div>
        <div class="upload-row">
          <label class="btn btn-outline btn-sm" style="flex:1;cursor:pointer">
            ${icon('upload', 14)} ${t.upload}
            <input type="file" id="symbol-upload" accept="image/*,.svg" hidden />
          </label>
          <button type="button" class="btn btn-ghost btn-sm" id="symbol-reset">${t.resetSymbol}</button>
        </div>
      </div>

      <div class="control-group">
        <div class="control-label-row"><label for="wordmark-input">${t.wordmark}</label></div>
        <input id="wordmark-input" class="input" type="text" value="${b.wordmark}" maxlength="24" />
      </div>

      <div class="control-group">
        <div class="control-label-row"><span>${t.presets}</span></div>
        <div class="preset-swatches">
          ${BLUE_PRESETS.map((p) => `<button type="button" class="preset-dot ${Math.abs(b.hue - p.hue) < 3 && Math.abs(b.light - p.light) < 3 ? 'active' : ''}" style="background:${p.hex}" title="${p.name} (${p.hex})" data-preset="${p.hue},${p.sat},${p.light}"></button>`).join('')}
        </div>
      </div>

      <div class="control-group">
        <div class="control-label-row"><label for="hue-range">${t.accent}</label><span class="control-value" id="val-hex">${primary}</span></div>
        <input id="hue-range" class="hue-slider" type="range" min="0" max="360" value="${b.hue}" />
      </div>

      <div class="control-group">
        <div class="control-label-row"><label for="tone-range">${t.tone}</label><span class="control-value" id="val-tone">${b.tone}%</span></div>
        <input id="tone-range" class="range-slider" type="range" min="-20" max="20" value="${b.tone}" />
      </div>

      <div class="control-group">
        <div class="control-label-row"><label for="display-font">${t.displayFont}</label></div>
        <select id="display-font" class="select">
          ${FONT_OPTIONS.map((f) => `<option value="${f}" ${b.displayFont === f ? 'selected' : ''}>${f}</option>`).join('')}
        </select>
      </div>

      <div class="control-group">
        <div class="control-label-row"><label for="body-font">${t.bodyFont}</label></div>
        <select id="body-font" class="select">
          ${FONT_OPTIONS.map((f) => `<option value="${f}" ${b.bodyFont === f ? 'selected' : ''}>${f}</option>`).join('')}
        </select>
      </div>

      <div class="control-group">
        <div class="control-label-row"><label for="radius-range">${t.radius}</label><span class="control-value" id="val-radius">${b.radius}px</span></div>
        <input id="radius-range" class="range-slider" type="range" min="4" max="22" value="${b.radius}" />
      </div>

      <div class="control-group">
        <div class="control-label-row"><label for="stroke-range">${t.stroke}</label><span class="control-value" id="val-stroke">${b.stroke}px</span></div>
        <input id="stroke-range" class="range-slider" type="range" min="1.25" max="2.5" step="0.25" value="${b.stroke}" />
      </div>

      <div class="panel-divider"></div>

      <div class="panel-actions">
        <button type="button" class="btn btn-primary" id="export-css">${icon('copy', 15)} ${t.exportCss}</button>
        <button type="button" class="btn btn-outline" id="export-json">${icon('download', 15)} ${t.exportJson}</button>
        <button type="button" class="btn btn-ghost btn-sm" id="reset-brand">${icon('refresh', 14)} ${t.resetAll}</button>
      </div>
    </aside>
  </section>`;
}

function viewComponents() {
  const t = I18N[state.lang].components;
  const isKo = state.lang === 'ko';
  const q = state.compSearch.trim().toLowerCase();
  const filtered = COMPONENTS.filter((c) => {
    const matchCat = state.compCat === 'all' || c.cat === state.compCat;
    const matchQ = !q || c.ko.toLowerCase().includes(q) || c.en.toLowerCase().includes(q) || c.slug.includes(q);
    return matchCat && matchQ;
  });

  return `
  <section class="page-container">
    <div class="page-head">
      <div>
        <h1 class="page-title">${t.title}</h1>
        <p class="page-desc">${t.desc}</p>
      </div>
      <div class="search-input-wrap">
        ${icon('search', 15)}
        <input id="comp-search" class="input" type="search" value="${state.compSearch}" placeholder="${t.searchPlaceholder}" />
      </div>
    </div>

    <div class="toolbar-row">
      <div class="pill-tabs" role="tablist">
        <button type="button" class="pill-tab ${state.compCat === 'all' ? 'active' : ''}" data-comp-cat="all">${t.all} <span class="pill-count">${COMPONENTS.length}</span></button>
        ${COMPONENT_CATEGORIES.map((cat) => {
          const count = COMPONENTS.filter((x) => x.cat === cat.id).length;
          return `<button type="button" class="pill-tab ${state.compCat === cat.id ? 'active' : ''}" data-comp-cat="${cat.id}">${isKo ? cat.ko : cat.en} <span class="pill-count">${count}</span></button>`;
        }).join('')}
      </div>
    </div>

    ${filtered.length === 0 ? `<div class="surface-card" style="padding:48px;text-align:center;color:var(--muted)">${t.empty}</div>` : `
    <div class="gallery-grid">
      ${filtered.map((item) => `
        <article class="gallery-card">
          <div class="gallery-preview">${renderComponentPreview(item, state.lang)}</div>
          <div class="gallery-card-foot">
            <div>
              <a href="#/components/${item.slug}" class="gallery-card-title">${isKo ? item.ko : item.en}</a>
              <div class="gallery-card-meta">${isKo ? item.en : item.ko} · ${item.cat}</div>
            </div>
            <div class="gallery-card-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-copy-prompt="${item.slug}" title="${t.copyPrompt}">${icon('copy', 13)} ${t.copyPrompt}</button>
              <a href="#/components/${item.slug}" class="btn btn-ghost btn-sm">${t.viewDoc}</a>
            </div>
          </div>
        </article>
      `).join('')}
    </div>`}
  </section>`;
}

function renderSidebar(activeRoute) {
  const t = I18N[state.lang].docs;
  const isKo = state.lang === 'ko';
  const f = state.docFilter.trim().toLowerCase();
  const match = (ko, en) => !f || ko.toLowerCase().includes(f) || en.toLowerCase().includes(f);

  const link = (href, label) => `<a href="${href}" class="sidebar-link ${activeRoute === href.slice(1) ? 'active' : ''}">${label}</a>`;

  return `
  <aside class="docs-sidebar" aria-label="Documentation sidebar">
    <div class="search-input-wrap" style="min-width:0">
      ${icon('search', 14)}
      <input id="doc-filter" class="input" type="search" value="${state.docFilter}" placeholder="${t.filterPlaceholder}" style="height:34px;font-size:13px" />
    </div>

    <div class="sidebar-group">
      <div class="sidebar-section-title">${t.getStarted}</div>
      ${DOC_GET_STARTED.filter((d) => match(d.ko, d.en)).map((d) => link(`#/docs/${d.slug}`, isKo ? d.ko : d.en)).join('')}
    </div>

    <div class="sidebar-group">
      <div class="sidebar-section-title">${t.elements}</div>
      ${DOC_ELEMENTS.filter((d) => match(d.ko, d.en)).map((d) => link(`#/docs/elements/${d.slug}`, isKo ? d.ko : d.en)).join('')}
    </div>

    <div class="sidebar-group">
      <div class="sidebar-section-title">${t.components}</div>
      ${COMPONENT_CATEGORIES.map((cat) => {
        const items = COMPONENTS.filter((c) => c.cat === cat.id && match(c.ko, c.en));
        if (!items.length) return '';
        return `
          <div style="margin-bottom:6px">
            <div style="padding:5px 10px;font-size:12.5px;font-weight:700;color:var(--fg-secondary)">${isKo ? cat.ko : cat.en} (${items.length})</div>
            <div class="sidebar-links">
              ${items.map((c) => link(`#/components/${c.slug}`, isKo ? c.ko : c.en)).join('')}
            </div>
          </div>`;
      }).join('')}
    </div>

    <div class="sidebar-group">
      <div class="sidebar-section-title">${t.ux}</div>
      ${DOC_UX.filter((d) => match(d.ko, d.en)).map((d) => link(`#/docs/ux/${d.slug}`, isKo ? d.ko : d.en)).join('')}
    </div>
  </aside>`;
}

function viewComponentDetail(slug) {
  const item = COMPONENTS.find((c) => c.slug === slug) || COMPONENTS[0];
  const isKo = state.lang === 'ko';
  const t = I18N[state.lang].components;
  const catObj = COMPONENT_CATEGORIES.find((c) => c.id === item.cat);
  const snippet = getComponentSnippet(item);

  return `
  <section class="docs-layout">
    ${renderSidebar(`/components/${item.slug}`)}
    <div class="docs-main">
      <div class="breadcrumb">
        <a href="#/components">${I18N[state.lang].nav.components}</a>
        <span>/</span>
        <span>${isKo ? catObj.ko : catObj.en}</span>
        <span>/</span>
        <strong style="color:var(--fg)">${isKo ? item.ko : item.en}</strong>
      </div>
      <h1 class="docs-h1">${isKo ? item.ko : item.en}</h1>
      <p class="docs-lead">${isKo ? item.descKo : item.descEn}</p>

      <div class="docs-section">
        <h2 class="docs-h2">${t.preview}</h2>
        <div class="detail-stage">${renderComponentPreview(item, state.lang)}</div>
      </div>

      <div class="docs-section">
        <h2 class="docs-h2">${t.guidelines}</h2>
        <div class="dodont-grid">
          <div class="dodont-card do">
            <div class="dodont-label">Do</div>
            <p style="font-size:14px;color:var(--fg-secondary)">${item.doKo}</p>
          </div>
          <div class="dodont-card dont">
            <div class="dodont-label">Don't</div>
            <p style="font-size:14px;color:var(--fg-secondary)">${item.dontKo}</p>
          </div>
        </div>
      </div>

      <div class="docs-section">
        <h2 class="docs-h2">${t.code}</h2>
        <div class="code-block-wrap">
          <div class="code-block-head">
            <span>HTML</span>
            <button type="button" class="btn btn-ghost btn-sm" style="color:#E2E8F0" data-copy-raw="${encodeURIComponent(snippet)}">${icon('copy', 13)} Copy</button>
          </div>
          <pre><code>${snippet.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>
        </div>
      </div>
    </div>
  </section>`;
}

function viewBlocks() {
  const t = I18N[state.lang].blocks;
  const isKo = state.lang === 'ko';
  const filtered = BLOCKS.filter((b) => state.blockCat === 'all' || b.cat === state.blockCat);

  return `
  <section class="page-container">
    <div class="page-head">
      <div>
        <h1 class="page-title">${t.title}</h1>
        <p class="page-desc">${t.desc}</p>
      </div>
    </div>

    <div class="toolbar-row">
      <div class="pill-tabs">
        <button type="button" class="pill-tab ${state.blockCat === 'all' ? 'active' : ''}" data-block-cat="all">${t.all} <span class="pill-count">${BLOCKS.length}</span></button>
        ${BLOCK_CATEGORIES.map((cat) => {
          const count = BLOCKS.filter((x) => x.cat === cat.id).length;
          return `<button type="button" class="pill-tab ${state.blockCat === cat.id ? 'active' : ''}" data-block-cat="${cat.id}">${isKo ? cat.ko : cat.en} <span class="pill-count">${count}</span></button>`;
        }).join('')}
      </div>
    </div>

    <div class="gallery-grid">
      ${filtered.map((b) => `
        <article class="gallery-card">
          <div class="block-card-preview" data-open-block="${b.id}">
            <div class="block-mini-scaler">${renderBlockMarkup(b.id, state.lang)}</div>
          </div>
          <div class="gallery-card-foot">
            <div>
              <div class="gallery-card-title">${isKo ? b.ko : b.en}</div>
              <div class="gallery-card-meta">${isKo ? b.descKo : b.descEn}</div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-open-block="${b.id}">${icon('external', 13)} ${isKo ? '미리보기' : 'Preview'}</button>
          </div>
        </article>
      `).join('')}
    </div>
  </section>`;
}

function viewDocs(route) {
  const isKo = state.lang === 'ko';
  let body = '';

  if (route === '/docs/elements/colors') {
    const { primary, hover, soft, tint, secondary } = getComputedBrandHex();
    const tokens = [
      ['Primary', primary], ['Primary Hover', hover], ['Primary Soft', soft],
      ['Primary Tint', tint], ['Secondary', secondary], ['Tertiary / Ink', '#0F172A'],
      ['Background', '#FFFFFF'], ['Surface', '#F8FAFC'], ['Muted Text', '#475569'],
      ['Success', '#0F766E'], ['Warning', '#B45309'], ['Destructive', '#DC2626'],
    ];
    body = `
      <h1 class="docs-h1">${isKo ? '색상 (Colors)' : 'Colors'}</h1>
      <p class="docs-lead">${isKo ? '살짝 어두운 블루(#1E40AF)를 중심으로 신뢰감과 가독성을 확보한 컬러 팔레트입니다. 카드를 클릭하면 HEX 코드가 복사됩니다.' : 'Curated deep blue (#1E40AF) palette with accessible contrast ratios.'}</p>
      <div class="docs-section">
        <div class="token-grid">
          ${tokens.map(([name, hex]) => `<div class="token-card" data-copy-hex="${hex}"><div class="token-chip" style="background:${hex}"></div><div class="token-info"><div class="token-name">${name}</div><div class="token-val">${hex}</div></div></div>`).join('')}
        </div>
      </div>`;
  } else if (route === '/docs/elements/typography') {
    body = `
      <h1 class="docs-h1">${isKo ? '문자 (Typography)' : 'Typography'}</h1>
      <p class="docs-lead">Pretendard Variable 단일 패밀리로 한글과 영문, 숫자(tabular-nums)의 조화를 유지합니다.</p>
      <div class="docs-section board-card">
        <div class="board-type-list">
          <div class="type-row"><span style="font-size:42px;font-weight:800;letter-spacing:-0.03em">Display 42px</span><span class="type-meta">Weight 800 · -0.03em</span></div>
          <div class="type-row"><span style="font-size:32px;font-weight:700">Heading 1 · 32px</span><span class="type-meta">Weight 700 · -0.025em</span></div>
          <div class="type-row"><span style="font-size:24px;font-weight:700">Heading 2 · 24px</span><span class="type-meta">Weight 700 · -0.02em</span></div>
          <div class="type-row"><span style="font-size:16px;font-weight:400">Body · 16px 가나다라마바사 ABCDE 0123456789</span><span class="type-meta">Weight 400 · 1.55</span></div>
          <div class="type-row"><span style="font-size:13px;color:var(--muted)">Caption · 13px 보조 라벨 및 메타 정보</span><span class="type-meta">Weight 400 · 1.45</span></div>
        </div>
      </div>`;
  } else if (route.startsWith('/docs/elements/')) {
    const slug = route.split('/').pop();
    const el = DOC_ELEMENTS.find((x) => x.slug === slug) || DOC_ELEMENTS[0];
    body = `
      <h1 class="docs-h1">${isKo ? el.ko : el.en}</h1>
      <p class="docs-lead">${el.descKo}</p>
      <div class="docs-section board-card">
        ${slug === 'icons' ? `<div class="board-icons-grid">${BOARD_ICON_NAMES.map((n) => `<div class="board-icon-cell">${icon(n, 24)}</div>`).join('')}</div>` :
          slug === 'spacing' ? `<div style="display:flex;flex-direction:column;gap:10px">${[4,8,12,16,24,32,48,64].map((px)=>`<div style="display:flex;align-items:center;gap:12px"><span style="width:44px;font-size:12px;font-family:var(--font-mono)">${px}px</span><div style="height:16px;width:${px*3}px;background:var(--primary);border-radius:4px"></div></div>`).join('')}</div>` :
          `<p style="font-size:15px;color:var(--fg-secondary);line-height:1.7">${el.descKo} 브랜드 생성기(<code>#/brand</code>)에서 변경한 토큰은 이 가이드 문서와 모든 컴포넌트에 실시간으로 반영됩니다.</p>`}
      </div>`;
  } else if (route.startsWith('/docs/ux/')) {
    const slug = route.split('/').pop();
    const ux = DOC_UX.find((x) => x.slug === slug) || DOC_UX[0];
    body = `
      <div class="breadcrumb"><span>${ux.group}</span><span>/</span><strong style="color:var(--fg)">${isKo ? ux.ko : ux.en}</strong></div>
      <h1 class="docs-h1">${isKo ? ux.ko : ux.en}</h1>
      <p class="docs-lead">${ux.descKo}</p>
      <div class="docs-section board-card">
        <p style="font-size:15px;color:var(--fg-secondary);line-height:1.7">MERIDIAN 디자인 시스템은 시각적 완성도뿐 아니라 사용자의 <strong>${ux.ko}</strong> 과정을 존중해 예측 가능하고 피로도가 낮은 인터페이스를 지향합니다.</p>
      </div>`;
  } else {
    const slug = route.split('/').pop();
    const gs = DOC_GET_STARTED.find((x) => x.slug === slug) || DOC_GET_STARTED[0];
    body = `
      <h1 class="docs-h1">${isKo ? gs.ko : gs.en}</h1>
      <p class="docs-lead">${gs.descKo}</p>
      ${gs.code ? `<div class="docs-section code-block-wrap"><div class="code-block-head"><span>Tokens</span><button type="button" class="btn btn-ghost btn-sm" style="color:#E2E8F0" data-copy-raw="${encodeURIComponent(gs.code)}">${icon('copy', 13)} Copy</button></div><pre><code>${gs.code}</code></pre></div>` : ''}
      ${gs.items ? `<div class="docs-section" style="display:flex;flex-direction:column;gap:12px">${gs.items.map((it)=>`<div class="board-card"><div style="font-weight:800;color:var(--primary)">${it.ver} <span style="color:var(--muted);font-weight:500;font-size:13px">· ${it.date}</span></div><p style="margin-top:6px;font-size:14.5px;color:var(--fg-secondary)">${it.note}</p></div>`).join('')}</div>` : ''}`;
  }

  return `<section class="docs-layout">${renderSidebar(route)}<div class="docs-main">${body}</div></section>`;
}

// ---------- Modal ----------
function renderModal() {
  const backdrop = document.getElementById('modal-backdrop');
  const dialog = document.getElementById('modal-dialog');
  if (!state.modalBlockId) {
    backdrop.hidden = true;
    return;
  }
  const idx = BLOCKS.findIndex((b) => b.id === state.modalBlockId);
  const block = BLOCKS[idx] || BLOCKS[0];
  const t = I18N[state.lang].blocks;
  const isKo = state.lang === 'ko';
  const htmlMarkup = renderBlockMarkup(block.id, state.lang);

  backdrop.hidden = false;
  dialog.innerHTML = `
    <div class="modal-head">
      <div style="display:flex;align-items:center;gap:10px">
        <strong>${isKo ? block.ko : block.en}</strong>
        <span class="ds-badge neutral">${block.cat}</span>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
        <div class="segmented">
          <button type="button" class="${state.modalDevice === 'desktop' ? 'active' : ''}" data-modal-device="desktop">${icon('monitor', 14)} ${t.desktop}</button>
          <button type="button" class="${state.modalDevice === 'mobile' ? 'active' : ''}" data-modal-device="mobile">${icon('smartphone', 14)} ${t.mobile}</button>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-copy-raw="${encodeURIComponent(htmlMarkup)}">${icon('copy', 13)} ${t.copyHtml}</button>
        <button type="button" class="btn btn-ghost btn-sm" data-modal-nav="-1">${icon('chevronLeft', 15)}</button>
        <button type="button" class="btn btn-ghost btn-sm" data-modal-nav="1">${icon('chevronRight', 15)}</button>
        <button type="button" class="icon-btn" id="modal-close" aria-label="${t.close}">${icon('x', 18)}</button>
      </div>
    </div>
    <div class="modal-body">
      <div class="preview-frame ${state.modalDevice === 'mobile' ? 'mobile' : ''}">${htmlMarkup}</div>
    </div>`;
}

// ---------- Export CSS/JSON ----------
function buildCssTokens() {
  const { primary, hover, soft, tint, secondary } = getComputedBrandHex();
  return `:root {
  --font-display: "${state.brand.displayFont}", "Pretendard Variable", sans-serif;
  --font-body: "${state.brand.bodyFont}", "Pretendard Variable", sans-serif;
  --primary: ${primary};
  --primary-hover: ${hover};
  --primary-soft: ${soft};
  --primary-tint: ${tint};
  --secondary-swatch: ${secondary};
  --radius-base: ${state.brand.radius}px;
  --stroke-width: ${state.brand.stroke};
}`;
}

function downloadJson() {
  const colors = getComputedBrandHex();
  const payload = JSON.stringify({ brand: state.brand.wordmark, colors, typography: { display: state.brand.displayFont, body: state.brand.bodyFont }, radius: state.brand.radius, stroke: state.brand.stroke }, null, 2);
  const blob = new Blob([payload], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'brand-tokens.json';
  a.click();
  URL.revokeObjectURL(a.href);
  showToast(I18N[state.lang].brand.downloadedJson);
}

// ---------- Render & Event Delegation ----------
function render() {
  applyBrandTokens();
  const route = getRoute();
  renderNav(route);
  const app = document.getElementById('app');

  if (route === '/' || route === '') app.innerHTML = viewHome();
  else if (route === '/brand') app.innerHTML = viewBrand();
  else if (route === '/components') app.innerHTML = viewComponents();
  else if (route.startsWith('/components/')) app.innerHTML = viewComponentDetail(route.split('/')[2]);
  else if (route === '/blocks') app.innerHTML = viewBlocks();
  else if (route.startsWith('/docs')) app.innerHTML = viewDocs(route);
  else app.innerHTML = viewHome();

  renderModal();
  bindDynamicControls();
  requestAnimationFrame(() => initMotion());
}

function bindDynamicControls() {
  // Brand live controls
  const wm = document.getElementById('wordmark-input');
  if (wm) wm.addEventListener('input', (e) => {
    state.brand.wordmark = e.target.value;
    saveState();
    applyBrandTokens();
    const bwm = document.getElementById('board-wordmark');
    if (bwm) bwm.textContent = e.target.value || 'MERIDIAN';
  });

  const hue = document.getElementById('hue-range');
  if (hue) hue.addEventListener('input', (e) => {
    state.brand.hue = Number(e.target.value);
    saveState();
    applyBrandTokens();
    const { primary, secondary } = getComputedBrandHex();
    const vHex = document.getElementById('val-hex');
    if (vHex) vHex.textContent = primary;
    const pHex = document.getElementById('swatch-primary-hex');
    if (pHex) { pHex.textContent = primary; pHex.parentElement.style.background = primary; }
    const sHex = document.getElementById('swatch-secondary-hex');
    if (sHex) { sHex.textContent = secondary; sHex.parentElement.style.background = secondary; }
  });

  const tone = document.getElementById('tone-range');
  if (tone) tone.addEventListener('input', (e) => {
    state.brand.tone = Number(e.target.value);
    saveState();
    applyBrandTokens();
    const el = document.getElementById('val-tone');
    if (el) el.textContent = `${state.brand.tone}%`;
    const { primary } = getComputedBrandHex();
    const vHex = document.getElementById('val-hex');
    if (vHex) vHex.textContent = primary;
    const pHex = document.getElementById('swatch-primary-hex');
    if (pHex) { pHex.textContent = primary; pHex.parentElement.style.background = primary; }
  });

  const rad = document.getElementById('radius-range');
  if (rad) rad.addEventListener('input', (e) => {
    state.brand.radius = Number(e.target.value);
    saveState();
    applyBrandTokens();
    const el = document.getElementById('val-radius');
    if (el) el.textContent = `${state.brand.radius}px`;
  });

  const str = document.getElementById('stroke-range');
  if (str) str.addEventListener('input', (e) => {
    state.brand.stroke = Number(e.target.value);
    saveState();
    applyBrandTokens();
    const el = document.getElementById('val-stroke');
    if (el) el.textContent = `${state.brand.stroke}px`;
  });

  const df = document.getElementById('display-font');
  if (df) df.addEventListener('change', (e) => { state.brand.displayFont = e.target.value; saveState(); applyBrandTokens(); render(); });
  const bf = document.getElementById('body-font');
  if (bf) bf.addEventListener('change', (e) => { state.brand.bodyFont = e.target.value; saveState(); applyBrandTokens(); render(); });

  const symUp = document.getElementById('symbol-upload');
  if (symUp) symUp.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.brand.customSymbol = String(reader.result);
      saveState();
      render();
    };
    reader.readAsDataURL(file);
  });

  const symReset = document.getElementById('symbol-reset');
  if (symReset) symReset.addEventListener('click', () => { state.brand.customSymbol = ''; saveState(); render(); });

  const expCss = document.getElementById('export-css');
  if (expCss) expCss.addEventListener('click', () => copyText(buildCssTokens(), I18N[state.lang].brand.copiedCss));
  const expJson = document.getElementById('export-json');
  if (expJson) expJson.addEventListener('click', downloadJson);
  const resetBrand = document.getElementById('reset-brand');
  if (resetBrand) resetBrand.addEventListener('click', () => { state.brand = { ...DEFAULT_BRAND }; saveState(); render(); showToast(I18N[state.lang].brand.resetAll); });

  // Search filters
  const compSearch = document.getElementById('comp-search');
  if (compSearch) compSearch.addEventListener('input', (e) => {
    state.compSearch = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const next = document.getElementById('comp-search');
    if (next) { next.focus(); next.setSelectionRange(pos, pos); }
  });

  const docFilter = document.getElementById('doc-filter');
  if (docFilter) docFilter.addEventListener('input', (e) => {
    state.docFilter = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const next = document.getElementById('doc-filter');
    if (next) { next.focus(); next.setSelectionRange(pos, pos); }
  });

  // Wide Pill Slider live fill
  document.querySelectorAll('[data-wide-slider]').forEach((wrap) => {
    const inp = wrap.querySelector('.wide-slider-input');
    const fill = wrap.querySelector('.wide-slider-fill');
    if (inp && fill) {
      inp.addEventListener('input', () => { fill.style.width = `${inp.value}%`; });
    }
  });

  // Signature Canvas Pads
  document.querySelectorAll('[data-sig-pad]').forEach((canvas) => {
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#1E40AF';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    let drawing = false;
    const pt = (ev) => {
      const r = canvas.getBoundingClientRect();
      return [ev.clientX - r.left, ev.clientY - r.top];
    };
    canvas.addEventListener('pointerdown', (ev) => {
      drawing = true;
      canvas.setPointerCapture(ev.pointerId);
      const [x, y] = pt(ev);
      ctx.beginPath();
      ctx.moveTo(x, y);
    });
    canvas.addEventListener('pointermove', (ev) => {
      if (!drawing) return;
      const [x, y] = pt(ev);
      ctx.lineTo(x, y);
      ctx.stroke();
    });
    canvas.addEventListener('pointerup', () => { drawing = false; });
  });
}

// Spawn particle burst helper
function spawnParticles(rect, count = 18, palette = ['#1E40AF', '#3B82F6', '#60A5FA', '#FFFFFF', '#F59E0B', '#93C5FD']) {
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'fx-particle';
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 48 + Math.random() * 84;
    el.style.left = `${cx}px`;
    el.style.top = `${cy}px`;
    el.style.background = palette[i % palette.length];
    el.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    el.style.setProperty('--dy', `${Math.sin(angle) * dist - 20}px`);
    el.style.setProperty('--rot', `${(Math.random() - 0.5) * 420}deg`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 800);
  }
}

// Inline emoji cycling ticker
const CYCLE_EMOJIS_A = ['✨', '💡', '🚀', '🎨', '⚡'];
const CYCLE_EMOJIS_B = ['💛', '💙', '🌟', '💎', '🔥'];
let cycleIdx = 0;
setInterval(() => {
  const ea = document.querySelectorAll('[data-emoji-cycle="a"]');
  const eb = document.querySelectorAll('[data-emoji-cycle="b"]');
  if (!ea.length && !eb.length) return;
  cycleIdx = (cycleIdx + 1) % CYCLE_EMOJIS_A.length;
  ea.forEach((p) => {
    p.textContent = CYCLE_EMOJIS_A[cycleIdx];
    p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop');
  });
  eb.forEach((p) => {
    p.textContent = CYCLE_EMOJIS_B[cycleIdx];
    p.classList.remove('pop'); void p.offsetWidth; p.classList.add('pop');
  });
}, 1700);

const CITY_STAMPS = [
  { name: 'LONDON', bg: '#1E3A8A', accent: '#DBEAFE', code: 'UK · 180', art: '<path d="M52 102 V46 L56 32 L60 46 V102 Z" fill="#F8FAFC"/><circle cx="56" cy="56" r="4.5" fill="#1E3A8A"/><path d="M22 102 Q38 82 52 102 M60 102 Q74 82 90 102" stroke="#93C5FD" stroke-width="3" fill="none"/>' },
  { name: 'BERLIN', bg: '#334155', accent: '#FDE68A', code: 'DE · 220', art: '<rect x="26" y="64" width="60" height="8" fill="#F8FAFC"/><rect x="30" y="72" width="6" height="30" fill="#F8FAFC"/><rect x="44" y="72" width="6" height="30" fill="#F8FAFC"/><rect x="58" y="72" width="6" height="30" fill="#F8FAFC"/><rect x="72" y="72" width="6" height="30" fill="#F8FAFC"/><rect x="46" y="54" width="18" height="10" rx="2" fill="#FDE68A"/>' },
  { name: 'PARIS', bg: '#0F4C81', accent: '#FCA5A5', code: 'FR · 240', art: '<path d="M56 26 L44 102 H52 L56 80 L60 102 H68 Z" fill="#F8FAFC"/><path d="M48 70 H64 M51 54 H61" stroke="#FCA5A5" stroke-width="3"/>' },
  { name: 'SEOUL', bg: '#1E40AF', accent: '#93C5FD', code: 'KR · 430', art: '<path d="M18 102 Q56 68 94 102 Z" fill="#60A5FA" opacity="0.45"/><rect x="53" y="42" width="6" height="54" fill="#F8FAFC"/><rect x="44" y="48" width="24" height="10" rx="5" fill="#F8FAFC"/><path d="M56 24 V42" stroke="#F8FAFC" stroke-width="2.5"/>' },
  { name: 'TOKYO', bg: '#991B1B', accent: '#FEE2E2', code: 'JP · 190', art: '<path d="M56 22 L42 102 H49 L56 76 L63 102 H70 Z" fill="#F8FAFC"/><path d="M46 66 H66 M50 48 H62" stroke="#FEE2E2" stroke-width="3"/>' },
  { name: 'SHANGHAI', bg: '#0F766E', accent: '#CCFBF1', code: 'CN · 260', art: '<rect x="53" y="28" width="6" height="74" fill="#F8FAFC"/><circle cx="56" cy="52" r="9" fill="#CCFBF1"/><circle cx="56" cy="76" r="11" fill="#F8FAFC"/><path d="M56 28 V18" stroke="#F8FAFC" stroke-width="2.4"/>' },
];
let stampDeck = [];

function buildCityStampSvg(city) {
  return `<svg viewBox="0 0 112 134" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="3" y="3" width="106" height="128" rx="4" fill="#FDFBF7" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="5 3"/>
    <rect x="11" y="11" width="90" height="112" rx="3" fill="${city.bg}"/>
    <g opacity="0.95">${city.art}</g>
    <circle cx="84" cy="28" r="12" fill="none" stroke="${city.accent}" stroke-width="1.4" opacity="0.85"/>
    <text x="84" y="31" text-anchor="middle" fill="${city.accent}" font-size="6" font-weight="700" font-family="sans-serif">${city.name.slice(0,3)}</text>
    <text x="16" y="26" fill="${city.accent}" font-size="7.5" font-weight="800" letter-spacing="0.06em" font-family="sans-serif">${city.code}</text>
    <text x="56" y="116" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800" letter-spacing="0.1em" font-family="sans-serif">${city.name}</text>
  </svg>`;
}

// Global Click Handler
document.addEventListener('click', (e) => {
  const t = e.target;

  // Theme & Lang
  if (t.closest('#theme-toggle')) {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    saveState();
    applyBrandTokens();
    render();
    return;
  }
  if (t.closest('#lang-toggle')) {
    state.lang = state.lang === 'ko' ? 'en' : 'ko';
    saveState();
    render();
    return;
  }
  if (t.closest('#mobile-menu-btn')) {
    const mn = document.getElementById('mobile-nav');
    mn.hidden = !mn.hidden;
    return;
  }
  if (t.closest('#mobile-nav a')) {
    document.getElementById('mobile-nav').hidden = true;
  }

  // Brand panel theme / presets
  const setTheme = t.closest('[data-set-theme]');
  if (setTheme) { state.theme = setTheme.dataset.setTheme; saveState(); render(); return; }

  const preset = t.closest('[data-preset]');
  if (preset) {
    const [h, s, l] = preset.dataset.preset.split(',').map(Number);
    state.brand.hue = h; state.brand.sat = s; state.brand.light = l; state.brand.tone = 0;
    saveState(); render(); return;
  }

  // Copy handlers
  const hexBtn = t.closest('[data-copy-hex]');
  if (hexBtn) { copyText(hexBtn.dataset.copyHex, `${hexBtn.dataset.copyHex} ${I18N[state.lang].brand.copiedHex}`); return; }

  const promptBtn = t.closest('[data-copy-prompt]');
  if (promptBtn) {
    const item = COMPONENTS.find((c) => c.slug === promptBtn.dataset.copyPrompt);
    if (item) copyText(getComponentPrompt(item), I18N[state.lang].components.copiedPrompt);
    return;
  }

  const rawBtn = t.closest('[data-copy-raw]');
  if (rawBtn) { copyText(decodeURIComponent(rawBtn.dataset.copyRaw), I18N[state.lang].components.copiedCode); return; }

  // Gallery Filters
  const compCat = t.closest('[data-comp-cat]');
  if (compCat) { state.compCat = compCat.dataset.compCat; render(); return; }
  const blockCat = t.closest('[data-block-cat]');
  if (blockCat) { state.blockCat = blockCat.dataset.blockCat; render(); return; }

  // Block Modal
  const openBlock = t.closest('[data-open-block]');
  if (openBlock) { state.modalBlockId = openBlock.dataset.openBlock; state.modalDevice = 'desktop'; renderModal(); return; }
  if (t.closest('#modal-close') || t.id === 'modal-backdrop') { state.modalBlockId = null; renderModal(); return; }
  const devBtn = t.closest('[data-modal-device]');
  if (devBtn) { state.modalDevice = devBtn.dataset.modalDevice; renderModal(); return; }
  const navBtn = t.closest('[data-modal-nav]');
  if (navBtn) {
    const idx = BLOCKS.findIndex((b) => b.id === state.modalBlockId);
    const next = (idx + Number(navBtn.dataset.modalNav) + BLOCKS.length) % BLOCKS.length;
    state.modalBlockId = BLOCKS[next].id;
    renderModal();
    return;
  }

  // Interactive micro controls
  const sw = t.closest('[data-toggle-switch]');
  if (sw) { sw.classList.toggle('on'); return; }
  const toastBtn = t.closest('[data-toast]');
  if (toastBtn) { showToast(toastBtn.dataset.toast); return; }
  const pwBtn = t.closest('[data-toggle-pw]');
  if (pwBtn) {
    const inp = pwBtn.previousElementSibling;
    inp.type = inp.type === 'password' ? 'text' : 'password';
    pwBtn.innerHTML = icon(inp.type === 'password' ? 'eye' : 'eyeOff', 18);
    return;
  }
  const stepBtn = t.closest('[data-step]');
  if (stepBtn) {
    const valEl = stepBtn.parentElement.querySelector('[data-step-val]');
    const next = Math.max(0, Number(valEl.textContent) + Number(stepBtn.dataset.step));
    valEl.textContent = String(next);
    return;
  }
  const cntBtn = t.closest('[data-counter-btn]');
  if (cntBtn) {
    const span = cntBtn.querySelector('span');
    span.textContent = String(Number(span.textContent) + 1);
    return;
  }

  // Upgraded Delight interactive handlers
  const burstBtn = t.closest('[data-burst-btn]');
  if (burstBtn) {
    const span = burstBtn.querySelector('span');
    const cur = Number(span.textContent || 0);
    span.textContent = String(cur + 1);
    if (burstBtn.dataset.burstBtn === 'heart') {
      burstBtn.style.color = '#EF4444';
      const svg = burstBtn.querySelector('svg path');
      if (svg) svg.setAttribute('fill', '#EF4444');
    }
    const r = burstBtn.getBoundingClientRect();
    spawnParticles(r, 10, burstBtn.dataset.burstBtn === 'heart' ? ['#EF4444', '#F87171', '#FCA5A5', '#1E40AF'] : ['#1E40AF', '#3B82F6', '#60A5FA', '#F59E0B']);
    const plus = document.createElement('span');
    plus.className = 'fx-plus';
    plus.textContent = '+1';
    plus.style.left = `${r.left + r.width / 2 - 8}px`;
    plus.style.top = `${r.top - 6}px`;
    document.body.appendChild(plus);
    setTimeout(() => plus.remove(), 680);
    return;
  }

  const confBtn = t.closest('[data-confetti-btn]');
  if (confBtn) {
    spawnParticles(confBtn.getBoundingClientRect(), 26);
    showToast(state.lang === 'ko' ? '🎉 축하합니다!' : '🎉 Celebration!');
    return;
  }

  const stampSurface = t.closest('[data-stamp-surface]');
  if (stampSurface) {
    const bounds = stampSurface.getBoundingClientRect();
    const width = Math.min(82 + Math.random() * 18, bounds.width * 0.25);
    const margin = width * 0.65;
    const isKb = e.detail === 0;
    const px = isKb ? bounds.width * (0.2 + Math.random() * 0.6) : e.clientX - bounds.left;
    const py = isKb ? bounds.height * (0.2 + Math.random() * 0.6) : e.clientY - bounds.top;

    if (!stampDeck.length) {
      stampDeck = CITY_STAMPS.map((_, i) => i);
      for (let i = stampDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [stampDeck[i], stampDeck[j]] = [stampDeck[j], stampDeck[i]];
      }
    }
    const city = CITY_STAMPS[stampDeck.pop()];
    const angle = (Math.random() * 34 - 17).toFixed(1);
    const xPct = (Math.max(margin, Math.min(bounds.width - margin, px)) / bounds.width) * 100;
    const yPct = (Math.max(margin, Math.min(bounds.height - margin, py)) / bounds.height) * 100;

    const empty = stampSurface.querySelector('[data-stamp-empty]');
    if (empty) empty.style.display = 'none';
    const resetBtn = stampSurface.parentElement?.querySelector('[data-stamp-reset]');
    if (resetBtn) resetBtn.hidden = false;

    const pos = document.createElement('span');
    pos.className = 'stamp-position';
    pos.style.left = `${xPct}%`;
    pos.style.top = `${yPct}%`;
    pos.style.width = `${width}px`;
    const drop = document.createElement('span');
    drop.className = 'stamp-drop';
    drop.style.setProperty('--ang', `${angle}deg`);
    drop.innerHTML = buildCityStampSvg(city);
    pos.appendChild(drop);
    stampSurface.appendChild(pos);

    const allStamps = stampSurface.querySelectorAll('.stamp-position');
    if (allStamps.length > 24) allStamps[0].remove();
    return;
  }

  const stampReset = t.closest('[data-stamp-reset]');
  if (stampReset) {
    const surface = stampReset.parentElement?.querySelector('[data-stamp-surface]');
    if (surface) {
      surface.querySelectorAll('.stamp-position').forEach((n) => n.remove());
      const empty = surface.querySelector('[data-stamp-empty]');
      if (empty) empty.style.display = '';
    }
    stampReset.hidden = true;
    return;
  }

  const morphBtn = t.closest('[data-morph-toggle]');
  if (morphBtn) {
    const panel = morphBtn.previousElementSibling;
    const isOpen = morphBtn.classList.toggle('open');
    if (panel) panel.hidden = !isOpen;
    return;
  }

  const gTab = t.closest('[data-glass-tabs] button');
  if (gTab) {
    gTab.parentElement.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
    gTab.classList.add('active');
    return;
  }

  const vBtn = t.closest('[data-toggle-voice]');
  if (vBtn) {
    vBtn.classList.toggle('recording');
    return;
  }

  const sigClear = t.closest('[data-sig-clear]');
  if (sigClear) {
    const cv = sigClear.previousElementSibling;
    cv?.getContext('2d')?.clearRect(0, 0, cv.width, cv.height);
    return;
  }
});

function evClamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

document.addEventListener('change', (e) => {
  const chk = e.target.closest('[data-check-item] input[type="checkbox"]');
  if (chk) chk.parentElement.classList.toggle('done', chk.checked);
});

window.addEventListener('scroll', () => {
  document.getElementById('site-header')?.classList.toggle('scrolled', window.scrollY > 8);
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.modalBlockId) { state.modalBlockId = null; renderModal(); }
});
window.addEventListener('hashchange', render);

render();
