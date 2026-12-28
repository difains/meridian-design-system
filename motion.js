// Smooth 60fps Canvas & Spring-Physics Motion Engine for MERIDIAN

let activeRafs = [];

export function stopMotionLoops() {
  activeRafs.forEach((id) => cancelAnimationFrame(id));
  activeRafs = [];
}

// 1. Fluid Pastel-to-Blue Mesh Bloom (Canvas 2D)
function initBloomCanvas(canvas) {
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth || 152;
  const h = canvas.clientHeight || 176;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  ctx.scale(dpr, dpr);

  const orbs = [
    { cx: 0.25, cy: 0.78, r: 0.78, speed: 0.55, ph: 0.2, color: 'rgba(96, 165, 250, 0.92)' },
    { cx: 0.80, cy: 0.16, r: 0.68, speed: 0.42, ph: 1.8, color: 'rgba(255, 224, 186, 0.92)' },
    { cx: 0.72, cy: 0.80, r: 0.72, speed: 0.48, ph: 3.1, color: 'rgba(196, 181, 253, 0.90)' },
    { cx: 0.22, cy: 0.22, r: 0.62, speed: 0.38, ph: 4.5, color: 'rgba(165, 216, 255, 0.85)' },
  ];

  let mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5;
  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width;
    ty = (e.clientY - r.top) / r.height;
  });
  canvas.addEventListener('pointerleave', () => { tx = 0.5; ty = 0.5; });

  const start = performance.now();
  function frame(now) {
    if (!canvas.isConnected) return;
    const t = (now - start) / 1000;
    mx += (tx - mx) * 0.06;
    my += (ty - my) * 0.06;

    ctx.fillStyle = '#E6E1FF';
    ctx.fillRect(0, 0, w, h);

    for (const o of orbs) {
      const x = (o.cx + Math.sin(t * o.speed + o.ph) * 0.14 + (mx - 0.5) * 0.16) * w;
      const y = (o.cy + Math.cos(t * o.speed * 0.85 + o.ph) * 0.14 + (my - 0.5) * 0.16) * h;
      const rad = o.r * Math.max(w, h);
      const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0, o.color);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }

    activeRafs.push(requestAnimationFrame(frame));
  }
  activeRafs.push(requestAnimationFrame(frame));
}

// 2. Studio Softbox Reflection Metallic Disc (Bevel + Chromatic Fringe + Rim)
function smoothStep(low, high, value) {
  const t = Math.min(1, Math.max(0, (value - low) / (high - low)));
  return t * t * (3 - 2 * t);
}

function studioReflection(angle) {
  return 0.07
    + 0.80 * smoothStep(-0.24, -0.06, angle)
    - 0.75 * smoothStep(0.33, 0.41, angle)
    + 0.82 * smoothStep(0.50, 0.62, angle);
}

function initChromeOrb(canvas) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;
  const size = 160;
  const res = Math.max(1, Math.min(384, Math.ceil(size * (window.devicePixelRatio || 1))));
  canvas.width = canvas.height = res;
  const frame = ctx.createImageData(res, res);
  const data = frame.data;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let elapsed = 0;
  let previous = 0;

  function draw() {
    const phase = elapsed * Math.PI / 6000;
    const drift = Math.sin(phase);
    const tilt = Math.cos(phase);
    for (let row = 0; row < res; row++) {
      const y = (row + 0.5) * 2 / res - 1;
      for (let col = 0; col < res; col++) {
        const x = (col + 0.5) * 2 / res - 1;
        const radius = Math.min(1, x * x + y * y);
        const bevel = smoothStep(0.68, 1, radius);
        const bend = x + 0.36 * y * y + 0.27 * drift;
        const field = 0.8 * y + 0.22 * x + 0.78 * bend * bend
          - 0.42 + 0.32 * drift + 0.34 * x * tilt + bevel * (0.38 * x - 0.46 * y);
        const fringe = 0.017 + 0.017 * (1 - radius);
        const sheen = 15 * (1 - radius) + 12 * bevel;
        const i = (row * res + col) * 4;
        data[i] = 241 * studioReflection(field + fringe) + sheen;
        data[i + 1] = 243 * studioReflection(field) + sheen;
        data[i + 2] = 249 * studioReflection(field - fringe) + sheen + 4;
        data[i + 3] = 255;
      }
    }
    ctx.putImageData(frame, 0, 0);
  }

  draw();
  if (reduceMotion.matches) return;

  function tick(now) {
    if (!canvas.isConnected) return;
    if (!previous) previous = now;
    if (now - previous >= 1000 / 30) {
      elapsed += now - previous;
      previous = now;
      if (!document.hidden) draw();
    }
    activeRafs.push(requestAnimationFrame(tick));
  }
  activeRafs.push(requestAnimationFrame(tick));
}

// 3. Sliding Spring Pill Indicator for Glass Tabbar
function initSlidingTabbars() {
  document.querySelectorAll('[data-glass-tabs]').forEach((bar) => {
    if (bar.dataset.sliderReady) return;
    bar.dataset.sliderReady = '1';
    const pill = document.createElement('span');
    pill.className = 'glass-active-pill';
    bar.prepend(pill);

    const move = (btn, instant = false) => {
      if (!btn) return;
      pill.style.transition = instant ? 'none' : 'transform 380ms cubic-bezier(0.32, 1.28, 0.56, 1), width 320ms cubic-bezier(0.22, 1, 0.36, 1)';
      pill.style.width = `${btn.offsetWidth}px`;
      pill.style.transform = `translateX(${btn.offsetLeft - 8}px)`;
    };

    const initial = bar.querySelector('button.active') || bar.querySelector('button');
    requestAnimationFrame(() => move(initial, true));

    bar.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        bar.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        move(btn, false);
      });
    });
  });
}

// 4. Cursor-reactive Optical Highlight for Liquid Glass Pill
function initLiquidGlassSpec() {
  document.querySelectorAll('.liquid-gen-pill').forEach((pill) => {
    pill.addEventListener('pointermove', (e) => {
      const r = pill.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      pill.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.48), rgba(255,255,255,0.16) 65%)`;
    });
    pill.addEventListener('pointerleave', () => {
      pill.style.background = 'rgba(255, 255, 255, 0.22)';
    });
  });
}

// 5. Spring-Smoothed Wide Slider with Slosh Inertia
function initSpringSliders() {
  document.querySelectorAll('[data-wide-slider]').forEach((wrap) => {
    const inp = wrap.querySelector('.wide-slider-input');
    const fill = wrap.querySelector('.wide-slider-fill');
    if (!inp || !fill) return;
    let cur = Number(inp.value), vel = 0, target = cur;
    inp.addEventListener('input', () => { target = Number(inp.value); });
    function tick() {
      if (!wrap.isConnected) return;
      const force = (target - cur) * 0.22;
      vel = (vel + force) * 0.72;
      cur += vel;
      fill.style.width = `${Math.max(8, Math.min(100, cur))}%`;
      const stretch = 1 + Math.min(0.06, Math.abs(vel) * 0.012);
      wrap.style.transform = `scaleX(${stretch})`;
      activeRafs.push(requestAnimationFrame(tick));
    }
    activeRafs.push(requestAnimationFrame(tick));
  });
}

// 6. Interactive Thermal Heat Map Canvas
function initHeatMap(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = 224, h = 158;
  canvas.width = w;
  canvas.height = h;
  let tx = 0.5, ty = 0.5, mx = 0.5, my = 0.5;
  const stage = canvas.parentElement;
  stage?.addEventListener('pointermove', (e) => {
    const r = stage.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width;
    ty = (e.clientY - r.top) / r.height;
  });
  stage?.addEventListener('pointerleave', () => { tx = 0.5; ty = 0.5; });

  const start = performance.now();
  function frame(now) {
    if (!canvas.isConnected) return;
    const t = (now - start) * 0.001;
    mx += (tx - mx) * 0.08;
    my += (ty - my) * 0.08;
    ctx.fillStyle = '#0B1120';
    ctx.fillRect(0, 0, w, h);

    const spots = [
      { x: mx, y: my, r: 92, stops: ['#FFFFFF', '#FDE047', '#F97316', '#3B82F6', 'rgba(11,17,32,0)'] },
      { x: 0.28 + Math.sin(t * 0.7) * 0.14, y: 0.35 + Math.cos(t * 0.6) * 0.14, r: 78, stops: ['#93C5FD', '#1E40AF', 'rgba(11,17,32,0)'] },
      { x: 0.74 + Math.cos(t * 0.5) * 0.12, y: 0.68 + Math.sin(t * 0.8) * 0.12, r: 74, stops: ['#F472B6', '#4F46E5', 'rgba(11,17,32,0)'] },
    ];
    ctx.globalCompositeOperation = 'screen';
    for (const s of spots) {
      const g = ctx.createRadialGradient(s.x * w, s.y * h, 0, s.x * w, s.y * h, s.r);
      s.stops.forEach((c, idx) => g.addColorStop(idx / (s.stops.length - 1), c));
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }
    ctx.globalCompositeOperation = 'source-over';
    activeRafs.push(requestAnimationFrame(frame));
  }
  activeRafs.push(requestAnimationFrame(frame));
}

// 7. 3D Perspective Tilt Card with Dynamic Glare
function initTiltCards() {
  document.querySelectorAll('[data-tilt-card]').forEach((card) => {
    const glare = card.querySelector('[data-tilt-glare]');
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 18;
      const ry = (px - 0.5) * 22;
      card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) scale(1.03)`;
      if (glare) {
        glare.style.opacity = '1';
        glare.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(255,255,255,0.38), transparent 60%)`;
      }
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
      if (glare) glare.style.opacity = '0';
    });
  });
}

export function initMotion() {
  stopMotionLoops();
  document.querySelectorAll('[data-bloom-canvas]').forEach(initBloomCanvas);
  document.querySelectorAll('[data-chrome-orb]').forEach(initChromeOrb);
  document.querySelectorAll('[data-heatmap-canvas]').forEach(initHeatMap);
  initSlidingTabbars();
  initLiquidGlassSpec();
  initSpringSliders();
  initTiltCards();
}
