import { icon } from '../icons.js';

export function renderWidgetsGrid(lang = 'ko', gridClass = 'widgets-grid') {
  const isKo = lang === 'ko';
  return `
  <div class="${gridClass}">
    <!-- 1. 프로젝트 만들기 -->
    <div class="widget-card">
      <div>
        <div class="widget-title">${isKo ? '프로젝트 만들기' : 'Create a project'}</div>
        <div class="widget-sub">${isKo ? '새 디자인 시스템 워크스페이스 이름과 공개 범위' : 'Set workspace name and visibility'}</div>
      </div>
      <div class="control-group">
        <input class="input" type="text" value="${isKo ? '차세대 포털 리뉴얼' : 'Portal Redesign'}" aria-label="Project name" />
      </div>
      <div class="widget-row">
        <span style="font-size:13px;color:var(--muted)">${isKo ? '딥 블루 토큰 자동 적용' : 'Apply deep blue tokens'}</span>
        <button type="button" class="ds-switch on" data-toggle-switch aria-label="toggle"></button>
      </div>
      <button type="button" class="btn btn-primary btn-sm" data-toast="${isKo ? '프로젝트 초안을 생성했습니다.' : 'Project draft created.'}">${icon('plus', 15)} ${isKo ? '생성하기' : 'Create'}</button>
    </div>

    <!-- 2. 알림 설정 -->
    <div class="widget-card">
      <div>
        <div class="widget-title">${isKo ? '알림 설정' : 'Notifications'}</div>
        <div class="widget-sub">${isKo ? '토큰 변경 및 배포 알림 수신 채널' : 'Manage token update alerts'}</div>
      </div>
      <div class="widget-list">
        <div class="widget-row"><span style="font-size:14px">${isKo ? '릴리즈 노트' : 'Release notes'}</span><button type="button" class="ds-switch on" data-toggle-switch></button></div>
        <div class="widget-row"><span style="font-size:14px">${isKo ? '컴포넌트 리뷰 요청' : 'Component review'}</span><button type="button" class="ds-switch on" data-toggle-switch></button></div>
        <div class="widget-row"><span style="font-size:14px">${isKo ? '주간 리포트 메일' : 'Weekly digest email'}</span><button type="button" class="ds-switch" data-toggle-switch></button></div>
      </div>
    </div>

    <!-- 3. 팀 멤버 -->
    <div class="widget-card">
      <div>
        <div class="widget-title">${isKo ? '팀 멤버' : 'Team members'}</div>
        <div class="widget-sub">${isKo ? '시스템 편집 권한 보유 인원' : 'Active editors on this workspace'}</div>
      </div>
      <div class="widget-list">
        <div class="widget-row">
          <div style="display:flex;align-items:center;gap:10px">
            <div class="widget-avatar">김</div>
            <div><div style="font-size:13.5px;font-weight:600">${isKo ? '김지훈' : 'Jihun Kim'}</div><div style="font-size:12px;color:var(--muted)">Lead Designer</div></div>
          </div>
          <span class="ds-badge">${isKo ? '관리자' : 'Admin'}</span>
        </div>
        <div class="widget-row">
          <div style="display:flex;align-items:center;gap:10px">
            <div class="widget-avatar" style="background:var(--surface-2);color:var(--fg)">박</div>
            <div><div style="font-size:13.5px;font-weight:600">${isKo ? '박서연' : 'Seoyeon Park'}</div><div style="font-size:12px;color:var(--muted)">Frontend Eng</div></div>
          </div>
          <span class="ds-badge neutral">${isKo ? '편집자' : 'Editor'}</span>
        </div>
      </div>
    </div>

    <!-- 4. 프로젝트 활동 -->
    <div class="widget-card">
      <div class="widget-row">
        <div>
          <div class="widget-title">${isKo ? '프로젝트 활동' : 'Project activity'}</div>
          <div class="widget-sub">${isKo ? '최근 7일 컴포넌트 커밋' : 'Component updates (7d)'}</div>
        </div>
        <span style="font-size:20px;font-weight:800;color:var(--primary)" class="tabular-nums">+24%</span>
      </div>
      <svg viewBox="0 0 280 86" width="100%" height="86" aria-hidden="true">
        <defs>
          <linearGradient id="miniBlueGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="var(--primary)" stop-opacity="0.02"/>
          </linearGradient>
        </defs>
        <path d="M0,70 C40,62 60,34 100,42 C140,50 170,18 210,24 C240,29 260,12 280,10 L280,86 L0,86 Z" fill="url(#miniBlueGrad)"/>
        <path d="M0,70 C40,62 60,34 100,42 C140,50 170,18 210,24 C240,29 260,12 280,10" fill="none" stroke="var(--primary)" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="210" cy="24" r="4" fill="var(--primary)" stroke="#fff" stroke-width="2"/>
      </svg>
    </div>

    <!-- 5. 출시 준비 -->
    <div class="widget-card">
      <div>
        <div class="widget-title">${isKo ? '출시 준비' : 'Launch checklist'}</div>
        <div class="widget-sub">${isKo ? '배포 전 필수 점검 항목' : 'Pre-release verification items'}</div>
      </div>
      <div class="widget-list">
        <label class="widget-check-item done" data-check-item>
          <input type="checkbox" checked />
          <span>${isKo ? 'Pretendard Variable 웹폰트 로드' : 'Load Pretendard Variable'}</span>
        </label>
        <label class="widget-check-item done" data-check-item>
          <input type="checkbox" checked />
          <span>${isKo ? '딥 블루 라이트/다크 대비율 검증' : 'Check AA contrast ratio'}</span>
        </label>
        <label class="widget-check-item" data-check-item>
          <input type="checkbox" />
          <span>${isKo ? '모바일 반응형 390px 최종 검수' : 'Verify 390px mobile layout'}</span>
        </label>
      </div>
    </div>

    <!-- 6. 내 프로젝트 -->
    <div class="widget-card">
      <div class="widget-row">
        <div>
          <div class="widget-title">${isKo ? '내 프로젝트' : 'My projects'}</div>
          <div class="widget-sub">${isKo ? '디자인 토큰 연동 현황' : 'Connected token sync'}</div>
        </div>
        <span class="ds-badge success">${isKo ? '정상' : 'Healthy'}</span>
      </div>
      <div class="widget-list" style="gap:12px">
        <div>
          <div class="widget-row" style="font-size:13px;margin-bottom:5px"><span>${isKo ? '공공 포털 UI' : 'Public Portal UI'}</span><span class="tabular-nums" style="font-weight:600">86%</span></div>
          <div class="ds-progress-track"><div class="ds-progress-fill" style="width:86%"></div></div>
        </div>
        <div>
          <div class="widget-row" style="font-size:13px;margin-bottom:5px"><span>${isKo ? '관리자 콘솔' : 'Admin Console'}</span><span class="tabular-nums" style="font-weight:600">62%</span></div>
          <div class="ds-progress-track"><div class="ds-progress-fill" style="width:62%"></div></div>
        </div>
      </div>
    </div>
  </div>`;
}
