// Smooth 60fps Canvas & Spring-Physics Motion Engine for MERIDIAN

let activeRafs = [];

export function stopMotionLoops() {
  activeRafs.forEach((id) => cancelAnimationFrame(id));
  activeRafs = [];
}

// 1. Interactive Gradient Bloom (Click Spread + Drag Blurred SVG Brush)
function initBloomInteractive(card) {
  let stroke = null;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function point(ev) {
    const r = card.getBoundingClientRect();
    return {
      x: (ev.clientX - r.left) * card.clientWidth / r.width,
      y: (ev.clientY - r.top) * card.clientHeight / r.height,
    };
  }

  function spread(x, y) {
    const layer = document.createElement('span');
    layer.className = 'bloom-drop';
    layer.setAttribute('aria-hidden', 'true');
    const d = Math.min(card.clientWidth, card.clientHeight) * 1.05;
    Object.assign(layer.style, { width: `${d}px`, height: `${d}px`, left: `${x - d / 2}px`, top: `${y - d / 2}px` });
    card.appendChild(layer);
    const dur = reduced ? 320 : 1400;
    const initOff = 100 / dur;
    if (!reduced) {
      layer.animate(
        [
          { transform: 'scale(.28)', easing: 'cubic-bezier(.2, .6, .6, .83)' },
          { transform: 'scale(.42)', offset: initOff, easing: 'cubic-bezier(.25, .4, .65, 1)' },
          { transform: 'scale(1)' },
        ],
        { duration: dur },
      );
    }
    const fade = layer.animate(
      [
        { opacity: 0 },
        { opacity: 1, offset: reduced ? 0.08 : initOff },
        { opacity: 0.9, offset: reduced ? 0.48 : 0.72, easing: 'ease-in-out' },
        { opacity: 0 },
      ],
      { duration: dur },
    );
    fade.onfinish = fade.oncancel = () => layer.remove();
  }

  card.addEventListener('pointerdown', (ev) => {
    if (!ev.isPrimary || ev.button !== 0) return;
    const { x, y } = point(ev);
    card.setPointerCapture(ev.pointerId);
    stroke = { id: ev.pointerId, x, y, data: `M ${x} ${y}`, path: null, halo: null };
  });

  card.addEventListener('pointermove', (ev) => {
    if (!ev.isPrimary) return;
    const { x, y } = point(ev);
    if (ev.pointerType !== 'touch') {
      card.style.setProperty('--bloom-x', `${x}px`);
      card.style.setProperty('--bloom-y', `${y}px`);
    }
    if (!stroke || stroke.id !== ev.pointerId || Math.hypot(x - stroke.x, y - stroke.y) < 3) return;
    if (!stroke.path) {
      const ns = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('class', 'bloom-brush');
      svg.setAttribute('aria-hidden', 'true');
      const bw = Math.min(card.clientWidth, card.clientHeight) * 0.14;
      svg.style.setProperty('--brush-width', `${bw}px`);
      const p = document.createElementNS(ns, 'path');
      p.setAttribute('stroke-width', String(bw));
      const h = document.createElementNS(ns, 'path');
      h.setAttribute('class', 'bloom-brush-halo');
      svg.append(h, p);
      card.appendChild(svg);
      stroke.path = p;
      stroke.halo = h;
    }
    stroke.data += ` Q ${stroke.x} ${stroke.y} ${(stroke.x + x) / 2} ${(stroke.y + y) / 2}`;
    const d = `${stroke.data} L ${x} ${y}`;
    stroke.path.setAttribute('d', d);
    stroke.halo?.setAttribute('d', d);
    stroke.x = x;
    stroke.y = y;
  });

  function stop(ev) {
    if (!stroke || stroke.id !== ev.pointerId) return;
    const s = stroke;
    stroke = null;
    const svg = s.path?.ownerSVGElement;
    if (svg) {
      const fade = svg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: reduced ? 240 : 950, easing: 'ease-out' });
      fade.onfinish = fade.oncancel = () => svg.remove();
    } else if (ev.type === 'pointerup') {
      spread(s.x, s.y);
    }
  }
  card.addEventListener('pointerup', stop);
  card.addEventListener('pointercancel', stop);
  card.addEventListener('lostpointercapture', stop);
  card.addEventListener('click', (ev) => {
    if (ev.detail === 0) spread(card.clientWidth / 2, card.clientHeight / 2);
  });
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

// 6. Grey-to-Thermal Palette Word Heat Map (256-step Neon Lookup Table)
function initHeatMap(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const W = 340, H = 160;
  canvas.width = W;
  canvas.height = H;

  const off = document.createElement('canvas');
  off.width = W; off.height = H;
  const octx = off.getContext('2d');
  octx.fillStyle = '#000';
  octx.fillRect(0, 0, W, H);
  octx.filter = 'blur(9px)';
  octx.fillStyle = '#fff';
  octx.font = '800 84px "Pretendard Variable", sans-serif';
  octx.textAlign = 'center';
  octx.textBaseline = 'middle';
  octx.fillText('BEND', W / 2, H / 2 + 4);
  const baseData = octx.getImageData(0, 0, W, H).data;

  const stops = [
    [0.0, [255, 150, 225]], [0.14, [255, 90, 190]], [0.24, [255, 50, 60]],
    [0.36, [255, 150, 40]], [0.46, [255, 228, 100]], [0.58, [120, 215, 255]],
    [0.72, [40, 120, 245]], [0.88, [12, 44, 150]], [1.0, [6, 18, 80]],
  ];
  const lut = new Uint8ClampedArray(256 * 4);
  for (let i = 0; i < 256; i++) {
    if (i < 34) { lut[i * 4 + 3] = 0; continue; }
    const v = 1 - (i - 34) / (255 - 34);
    let a = stops[0], b = stops[stops.length - 1];
    for (let s = 0; s < stops.length - 1; s++) {
      if (v >= stops[s][0] && v <= stops[s + 1][0]) { a = stops[s]; b = stops[s + 1]; break; }
    }
    const f = (v - a[0]) / Math.max(0.001, b[0] - a[0]);
    lut[i * 4] = a[1][0] + (b[1][0] - a[1][0]) * f;
    lut[i * 4 + 1] = a[1][1] + (b[1][1] - a[1][1]) * f;
    lut[i * 4 + 2] = a[1][2] + (b[1][2] - a[1][2]) * f;
    lut[i * 4 + 3] = 255 * Math.min(1, (i - 34) / 28);
  }

  const out = ctx.createImageData(W, H);
  let mx = W / 2, my = H / 2, tx = W / 2, ty = H / 2, heat = 0, targetHeat = 0;
  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    tx = (e.clientX - r.left) * W / r.width;
    ty = (e.clientY - r.top) * H / r.height;
    targetHeat = 1;
  });
  canvas.addEventListener('pointerleave', () => { targetHeat = 0; });

  function render() {
    if (!canvas.isConnected) return;
    mx += (tx - mx) * 0.14;
    my += (ty - my) * 0.14;
    heat += (targetHeat - heat) * 0.08;
    const d = out.data;
    const reach2 = 82 * 82;
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4;
        const gVal = baseData[i];
        const dx = x - mx, dy = y - my;
        const wgt = heat * Math.exp(-(dx * dx + dy * dy) / reach2);
        if (wgt > 0.04) {
          const idx = Math.min(255, Math.round(gVal * (0.88 + 0.35 * wgt)));
          const mix = Math.min(1, wgt * 1.4);
          const ga = Math.min(255, Math.max(0, 255 * (gVal - 70) / 45));
          d[i] = 150 * (1 - mix) + lut[idx * 4] * mix;
          d[i + 1] = 150 * (1 - mix) + lut[idx * 4 + 1] * mix;
          d[i + 2] = 154 * (1 - mix) + lut[idx * 4 + 2] * mix;
          d[i + 3] = ga * (1 - mix) + lut[idx * 4 + 3] * mix;
        } else {
          d[i] = 150; d[i + 1] = 150; d[i + 2] = 154;
          d[i + 3] = gVal > 70 ? Math.min(255, (gVal - 70) * 5.6) : 0;
        }
      }
    }
    ctx.putImageData(out, 0, 0);
    activeRafs.push(requestAnimationFrame(render));
  }
  activeRafs.push(requestAnimationFrame(render));
}

// 7. Frame-rate-independent Damped Spring 3D Tilt Card (Sinks Under Pointer)
function initTiltCards() {
  document.querySelectorAll('[data-tilt-card]').forEach((card) => {
    const glare = card.querySelector('[data-tilt-glare]');
    const k = 0.16, d = 0.72;
    let tx = 0, ty = 0, tl = 0, sx = 0, sy = 0, sl = 0, vx = 0, vy = 0, vl = 0, px = 50, py = 50;
    let running = false, prev = 0;

    function tick(now) {
      if (!card.isConnected) { running = false; return; }
      const dt = prev ? Math.min(2.5, (now - prev) / 16.67) : 1;
      prev = now;
      vx = (vx + (tx - sx) * k * dt) * Math.pow(d, dt);
      vy = (vy + (ty - sy) * k * dt) * Math.pow(d, dt);
      vl = (vl + (tl - sl) * k * dt) * Math.pow(d, dt);
      sx += vx * dt; sy += vy * dt; sl += vl * dt;

      // Sinks under pointer (edge moves away)
      const rx = -sy * 12;
      const ry = sx * 12;
      const z = -14 * Math.min(1, Math.max(0, sl));
      card.style.transform = `perspective(800px) translateZ(${z}px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      if (glare) {
        glare.style.opacity = String(Math.min(1, Math.max(0, sl)));
        glare.style.background = `radial-gradient(circle at ${px}% ${py + 6}%, rgba(0,0,0,0.18), transparent 46%), radial-gradient(circle at ${px}% ${Math.max(0, py - 18)}%, rgba(255,255,255,0.28), transparent 55%)`;
      }
      if (Math.abs(tx - sx) < 0.002 && Math.abs(ty - sy) < 0.002 && Math.abs(tl - sl) < 0.004 && Math.abs(vx) < 0.002) {
        running = false; prev = 0; return;
      }
      activeRafs.push(requestAnimationFrame(tick));
    }

    function kick() {
      if (!running) { running = true; prev = 0; activeRafs.push(requestAnimationFrame(tick)); }
    }

    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      px = ((tx + 1) / 2) * 100;
      py = ((ty + 1) / 2) * 100;
      tl = 1;
      kick();
    });
    card.addEventListener('pointerleave', () => { tx = 0; ty = 0; tl = 0; kick(); });
  });
}

export function initMotion() {
  stopMotionLoops();
  document.querySelectorAll('[data-bloom-btn]').forEach(initBloomInteractive);
  document.querySelectorAll('[data-chrome-orb]').forEach(initChromeOrb);
  document.querySelectorAll('[data-heatmap-canvas]').forEach(initHeatMap);
  initSlidingTabbars();
  initLiquidGlassSpec();
  initSpringSliders();
  initTiltCards();
}
