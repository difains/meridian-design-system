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

// 2. Smooth Liquid-Chrome Metallic Orb (Procedural Perlin-like Sine Field)
function initChromeOrb(canvas) {
  const ctx = canvas.getContext('2d');
  const size = 148;
  // Render at crisp internal resolution scaled smoothly
  const res = 112;
  canvas.width = res;
  canvas.height = res;
  const img = ctx.createImageData(res, res);
  const data = img.data;

  let tx = 0, ty = 0, mx = 0, my = 0;
  canvas.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 1.4;
    ty = ((e.clientY - r.top) / r.height - 0.5) * 1.4;
  });
  canvas.addEventListener('pointerleave', () => { tx = 0; ty = 0; });

  const start = performance.now();
  function frame(now) {
    if (!canvas.isConnected) return;
    const t = (now - start) * 0.00075;
    mx += (tx - mx) * 0.07;
    my += (ty - my) * 0.07;

    for (let y = 0; y < res; y++) {
      const ny = (y / res) * 2 - 1;
      for (let x = 0; x < res; x++) {
        const nx = (x / res) * 2 - 1;
        const r2 = nx * nx + ny * ny;
        const idx = (y * res + x) * 4;
        if (r2 > 1.0) {
          data[idx + 3] = 0;
          continue;
        }
        const nz = Math.sqrt(Math.max(0, 1 - r2));
        // Organic warped liquid bands
        const u = nx * 1.7 + mx * 0.55;
        const v = ny * 1.7 + my * 0.55;
        const warp = Math.sin(u * 1.6 + t * 1.2 + Math.cos(v * 1.4 - t * 0.9))
                   + Math.cos(v * 1.8 - t * 0.8 + Math.sin(u * 1.3 + t));
        const band = Math.sin(warp * 2.15 + (nx - ny) * 1.6 + t * 0.7);

        // Subtle chromatic dispersion across R/G/B edges of dark obsidian liquid chrome
        const rCh = Math.smoothstep ? band : Math.tanh((band + 0.14) * 3.1) * 0.5 + 0.5;
        const gCh = Math.tanh(band * 3.3) * 0.5 + 0.5;
        const bCh = Math.tanh((band - 0.14) * 3.1) * 0.5 + 0.5;

        // Crisp spherical Fresnel rim + soft studio top specular
        const fresnel = Math.pow(1 - nz, 3.2);
        const spec = Math.pow(Math.max(0, (nx * -0.45 + ny * -0.58 + nz * 0.68)), 10);

        let R = rCh * 238 + spec * 90 + fresnel * 18;
        let G = gCh * 241 + spec * 90 + fresnel * 26;
        let B = bCh * 248 + spec * 96 + fresnel * 48;

        // Anti-aliased soft outer edge
        const edge = Math.min(1, (1 - Math.sqrt(r2)) * 28);
        data[idx] = Math.min(255, Math.max(0, R));
        data[idx + 1] = Math.min(255, Math.max(0, G));
        data[idx + 2] = Math.min(255, Math.max(0, B));
        data[idx + 3] = Math.round(edge * 255);
      }
    }
    ctx.putImageData(img, 0, 0);
    activeRafs.push(requestAnimationFrame(frame));
  }
  activeRafs.push(requestAnimationFrame(frame));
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

// 6. Magnetic Button Pointer Pull
function initMagneticButtons() {
  document.querySelectorAll('[data-mag-btn]').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.28;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.34;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}

export function initMotion() {
  stopMotionLoops();
  document.querySelectorAll('[data-bloom-canvas]').forEach(initBloomCanvas);
  document.querySelectorAll('[data-chrome-orb]').forEach(initChromeOrb);
  initSlidingTabbars();
  initLiquidGlassSpec();
  initSpringSliders();
  initMagneticButtons();
}
