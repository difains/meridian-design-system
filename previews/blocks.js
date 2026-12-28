import { icon } from '../icons.js';

export function renderBlockMarkup(id, lang = 'ko') {
  const isKo = lang === 'ko';
  switch (id) {
    case 'hero':
      return `<div style="padding:64px 36px;text-align:center;background:radial-gradient(circle at 50% 0%, var(--primary-tint), var(--bg) 62%)">
        <h2 style="font-size:clamp(30px,4vw,48px);font-weight:800;letter-spacing:-0.04em;line-height:1.1">${isKo ? '일관된 제품을 만드는' : 'Build consistent products'}<br><span style="color:var(--primary)">${isKo ? '가장 빠른 디자인 기반' : 'with deep blue clarity'}</span></h2>
        <p style="color:var(--muted);max-width:48ch;margin:16px auto 26px;font-size:16px">${isKo ? 'Pretendard Variable과 체계적인 시맨틱 토큰으로 기획부터 개발까지 하나의 언어로 연결합니다.' : 'Unify design and engineering with Pretendard Variable and semantic tokens.'}</p>
        <div style="display:inline-flex;gap:10px;flex-wrap:wrap;justify-content:center">
          <button class="btn btn-primary btn-pill">${isKo ? '지금 시작하기' : 'Get started'}</button>
          <button class="btn btn-outline btn-pill">${isKo ? '문서 살펴보기' : 'Read docs'}</button>
        </div>
      </div>`;

    case 'social-proof':
      return `<div style="padding:48px 32px;background:var(--bg)">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:16px;text-align:center;margin-bottom:28px">
          <div style="padding:20px;border:1px solid var(--border);border-radius:16px"><div style="font-size:30px;font-weight:800;color:var(--primary)" class="tabular-nums">83+</div><div style="font-size:13px;color:var(--muted)">${isKo ? 'UI 컴포넌트' : 'UI Components'}</div></div>
          <div style="padding:20px;border:1px solid var(--border);border-radius:16px"><div style="font-size:30px;font-weight:800;color:var(--primary)" class="tabular-nums">99.4%</div><div style="font-size:13px;color:var(--muted)">${isKo ? '접근성 준수율' : 'Accessibility'}</div></div>
          <div style="padding:20px;border:1px solid var(--border);border-radius:16px"><div style="font-size:30px;font-weight:800;color:var(--primary)" class="tabular-nums">3.2×</div><div style="font-size:13px;color:var(--muted)">${isKo ? '퍼블리싱 속도' : 'Build speed'}</div></div>
        </div>
        <blockquote style="margin:0;padding:22px;border-radius:16px;background:var(--surface);border:1px solid var(--border);font-size:15px">“${isKo ? '브랜드 토큰을 바꾸는 즉시 전 화면이 함께 바뀌어 시안 검토 시간이 절반 이하로 줄었습니다.' : 'Changing brand tokens updates every screen immediately, cutting review time in half.'}”<footer style="margin-top:10px;font-size:13px;color:var(--muted);font-weight:600">— ${isKo ? '디지털 플랫폼 기획팀' : 'Platform Design Team'}</footer></blockquote>
      </div>`;

    case 'feature-explorer':
      return `<div style="padding:40px 32px;display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:24px;align-items:center">
        <div style="display:flex;flex-direction:column;gap:10px">
          <div style="padding:16px;border-radius:14px;background:var(--primary-tint);border:1px solid var(--primary)"><strong>${isKo ? '실시간 토큰 생성' : 'Live Token Generator'}</strong><p style="font-size:13px;color:var(--muted);margin-top:4px">${isKo ? '강조색과 라운드 변경을 즉시 반영합니다.' : 'Update hue and radius live.'}</p></div>
          <div style="padding:16px;border-radius:14px;border:1px solid var(--border)"><strong>${isKo ? '반응형 블록' : 'Responsive Blocks'}</strong><p style="font-size:13px;color:var(--muted);margin-top:4px">${isKo ? '데스크톱/모바일 뷰 즉시 전환.' : 'Switch desktop and mobile views.'}</p></div>
          <div style="padding:16px;border-radius:14px;border:1px solid var(--border)"><strong>${isKo ? '다크모드 기본 내장' : 'Built-in Dark Mode'}</strong><p style="font-size:13px;color:var(--muted);margin-top:4px">${isKo ? '슬레이트 네이비 다크 팔레트 제공.' : 'Curated deep navy dark palette.'}</p></div>
        </div>
        <div style="min-height:220px;border-radius:18px;background:var(--surface);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;padding:24px">
          <div class="bloom-box">Live Preview Stage</div>
        </div>
      </div>`;

    case 'value-prop':
      return `<div style="padding:44px 32px">
        <h3 style="font-size:24px;font-weight:800;text-align:center;margin-bottom:24px">${isKo ? '왜 이 디자인 시스템인가요?' : 'Why this system?'}</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px">
          ${[
            [isKo ? '선명한 가독성' : 'Crisp readability', isKo ? 'Pretendard Variable 최적화 자간과 행간.' : 'Tuned Pretendard Variable scale.'],
            [isKo ? '신뢰의 딥 블루' : 'Deep blue trust', isKo ? '#1E40AF 중심의 안정적인 공공·엔터프라이즈 톤.' : 'Authoritative #1E40AF palette.'],
            [isKo ? '즉시 복사 사용' : 'Ready to copy', isKo ? '모든 토큰과 마크업을 잠금 없이 내보내기.' : 'Export every token with zero lock.'],
          ].map(([t, d]) => `<div style="padding:20px;border:1px solid var(--border);border-radius:16px;background:var(--surface)"><div style="font-weight:700;margin-bottom:6px">${t}</div><p style="font-size:13.5px;color:var(--muted)">${d}</p></div>`).join('')}
        </div>
      </div>`;

    case 'sign-in':
      return `<div style="padding:44px 20px;display:flex;justify-content:center">
        <div style="width:100%;max-width:380px;padding:28px;border:1px solid var(--border);border-radius:20px;background:var(--bg);display:flex;flex-direction:column;gap:14px">
          <div><h3 style="font-size:22px;font-weight:800">${isKo ? '로그인' : 'Sign in'}</h3><p style="font-size:13.5px;color:var(--muted);margin-top:4px">${isKo ? '워크스페이스 계정으로 계속하세요.' : 'Continue with your workspace account.'}</p></div>
          <div class="control-group"><label style="font-size:13px;font-weight:600">${isKo ? '이메일' : 'Email'}</label><input class="input" type="email" placeholder="name@company.com" /></div>
          <div class="control-group"><label style="font-size:13px;font-weight:600">${isKo ? '비밀번호' : 'Password'}</label><input class="input" type="password" placeholder="••••••••" /></div>
          <button class="btn btn-primary" style="width:100%;margin-top:4px">${isKo ? '로그인하기' : 'Sign in'}</button>
        </div>
      </div>`;

    case 'sign-up':
      return `<div style="padding:44px 20px;display:flex;justify-content:center">
        <div style="width:100%;max-width:380px;padding:28px;border:1px solid var(--border);border-radius:20px;background:var(--bg);display:flex;flex-direction:column;gap:14px">
          <div><h3 style="font-size:22px;font-weight:800">${isKo ? '계정 만들기' : 'Create account'}</h3><p style="font-size:13.5px;color:var(--muted);margin-top:4px">${isKo ? '1분 만에 팀 워크스페이스를 시작합니다.' : 'Start your workspace in under a minute.'}</p></div>
          <input class="input" placeholder="${isKo ? '이름' : 'Full name'}" />
          <input class="input" type="email" placeholder="${isKo ? '업무 이메일' : 'Work email'}" />
          <input class="input" type="password" placeholder="${isKo ? '비밀번호 (8자 이상)' : 'Password (8+ chars)'}" />
          <button class="btn btn-primary" style="width:100%">${isKo ? '가입 완료' : 'Create account'}</button>
        </div>
      </div>`;

    case 'notifications':
      return `<div style="padding:36px 28px;max-width:560px;margin:0 auto">
        <h3 style="font-size:20px;font-weight:700;margin-bottom:16px">${isKo ? '알림 수신 설정' : 'Notification preferences'}</h3>
        <div style="border:1px solid var(--border);border-radius:16px;overflow:hidden">
          ${[
            [isKo ? '보안 및 로그인 알림' : 'Security alerts', true],
            [isKo ? '컴포넌트 업데이트' : 'Component updates', true],
            [isKo ? '브랜드 토큰 변경 로그' : 'Brand token changelog', false],
          ].map(([label, on]) => `<div style="display:flex;justify-content:space-between;align-items:center;padding:16px 20px;border-bottom:1px solid var(--border)"><span style="font-size:14px;font-weight:500">${label}</span><button type="button" class="ds-switch ${on ? 'on' : ''}" data-toggle-switch></button></div>`).join('')}
        </div>
      </div>`;

    case 'settings':
      return `<div style="padding:36px 28px;max-width:600px;margin:0 auto;display:flex;flex-direction:column;gap:16px">
        <h3 style="font-size:20px;font-weight:700">${isKo ? '워크스페이스 설정' : 'Workspace settings'}</h3>
        <div class="control-group"><label style="font-size:13px;font-weight:600">${isKo ? '브랜드 이름' : 'Brand name'}</label><input class="input" value="MERIDIAN" /></div>
        <div class="control-group"><label style="font-size:13px;font-weight:600">${isKo ? '기본 서체' : 'Default typeface'}</label><select class="select"><option>Pretendard Variable</option><option>IBM Plex Sans KR</option></select></div>
        <div><button class="btn btn-primary">${isKo ? '변경사항 저장' : 'Save changes'}</button></div>
      </div>`;

    case 'data-table':
      return `<div style="padding:28px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px">
          <h3 style="font-size:18px;font-weight:700">${isKo ? '컴포넌트 배포 현황' : 'Component rollout'}</h3>
          <span class="ds-badge">${isKo ? '총 83개' : '83 total'}</span>
        </div>
        <div style="overflow-x:auto;border:1px solid var(--border);border-radius:14px">
          <table class="ds-table">
            <thead><tr><th>${isKo ? '카테고리' : 'Category'}</th><th>${isKo ? '항목 수' : 'Count'}</th><th>${isKo ? '상태' : 'Status'}</th><th>${isKo ? '버전' : 'Version'}</th></tr></thead>
            <tbody>
              <tr><td>${isKo ? '입력 (Input)' : 'Input'}</td><td class="tabular-nums">19</td><td><span class="ds-badge success">${isKo ? '완료' : 'Ready'}</span></td><td class="tabular-nums">1.0.0</td></tr>
              <tr><td>${isKo ? '탐색 (Navigation)' : 'Navigation'}</td><td class="tabular-nums">13</td><td><span class="ds-badge success">${isKo ? '완료' : 'Ready'}</span></td><td class="tabular-nums">1.0.0</td></tr>
              <tr><td>${isKo ? '데이터 (Data)' : 'Data'}</td><td class="tabular-nums">28</td><td><span class="ds-badge">${isKo ? '운영중' : 'Active'}</span></td><td class="tabular-nums">1.0.0</td></tr>
            </tbody>
          </table>
        </div>
      </div>`;

    case 'dashboard':
      return `<div style="padding:28px;display:flex;flex-direction:column;gap:18px">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px">
          <div style="padding:18px;border:1px solid var(--border);border-radius:16px;background:var(--surface)"><div style="font-size:13px;color:var(--muted)">${isKo ? '일일 방문자' : 'Daily visitors'}</div><div style="font-size:26px;font-weight:800;margin-top:4px" class="tabular-nums">12,480</div></div>
          <div style="padding:18px;border:1px solid var(--border);border-radius:16px;background:var(--surface)"><div style="font-size:13px;color:var(--muted)">${isKo ? '컴포넌트 재사용률' : 'Reuse rate'}</div><div style="font-size:26px;font-weight:800;color:var(--primary);margin-top:4px" class="tabular-nums">91.2%</div></div>
          <div style="padding:18px;border:1px solid var(--border);border-radius:16px;background:var(--surface)"><div style="font-size:13px;color:var(--muted)">${isKo ? '평균 응답 속도' : 'Avg response'}</div><div style="font-size:26px;font-weight:800;margin-top:4px" class="tabular-nums">142ms</div></div>
        </div>
        <div style="padding:20px;border:1px solid var(--border);border-radius:16px;background:var(--bg)">
          <svg viewBox="0 0 600 130" width="100%" height="130"><path d="M0,110 C120,84 180,34 300,52 C420,70 480,18 600,24 L600,130 L0,130 Z" fill="var(--primary-tint)"/><path d="M0,110 C120,84 180,34 300,52 C420,70 480,18 600,24" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round"/></svg>
        </div>
      </div>`;

    case 'data-flow':
      return `<div style="padding:44px 28px;display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap">
        ${[
          [isKo ? '브랜드 토큰' : 'Brand Tokens', 'Palette & Font'],
          [isKo ? '컴포넌트' : 'Components', '83 UI Primitives'],
          [isKo ? '실전 블록' : 'UI Blocks', '12 Layouts'],
        ].map(([t, s], i) => `${i > 0 ? `<span style="color:var(--primary)">${icon('arrowRight', 22)}</span>` : ''}<div style="min-width:160px;padding:18px 20px;border-radius:16px;border:1.5px solid var(--primary);background:var(--primary-tint);text-align:center"><div style="font-weight:700">${t}</div><div style="font-size:12.5px;color:var(--muted);margin-top:3px">${s}</div></div>`).join('')}
      </div>`;

    case 'journey-flow':
      return `<div style="padding:40px 28px;display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px">
        ${[
          ['01', isKo ? '탐색' : 'Discover', isKo ? '가이드 확인' : 'Explore guide'],
          ['02', isKo ? '커스터마이징' : 'Customize', isKo ? '브랜드 생성' : 'Tune brand'],
          ['03', isKo ? '조합' : 'Compose', isKo ? '블록 배치' : 'Place blocks'],
          ['04', isKo ? '배포' : 'Ship', isKo ? '토큰 내보내기' : 'Export tokens'],
        ].map(([n, t, d]) => `<div style="padding:18px;border:1px solid var(--border);border-radius:16px;background:var(--surface)"><div style="font-size:12px;font-weight:800;color:var(--primary)" class="tabular-nums">${n}</div><div style="font-size:16px;font-weight:700;margin-top:4px">${t}</div><div style="font-size:13px;color:var(--muted);margin-top:4px">${d}</div></div>`).join('')}
      </div>`;

    default:
      return `<div style="padding:40px;text-align:center;color:var(--muted)">Preview</div>`;
  }
}
