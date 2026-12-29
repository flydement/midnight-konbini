// ============================================================================
// Panoramic Konbini Window Canvas Scene (Time-of-day + Weather)
// ============================================================================

const SKY_PALETTES = {
  dawn: {
    top: '#4c6582',
    mid: '#9f8786',
    bottom: '#e6b18a',
    building: '#2e3340',
    windowGlow: 'rgba(255, 224, 165, 0.35)',
    lampAlpha: 0.28,
    stars: 0.1
  },
  afternoon: {
    top: '#4f7ea6',
    mid: '#87afc9',
    bottom: '#d7dfd6',
    building: '#48596b',
    windowGlow: 'rgba(255, 250, 235, 0.2)',
    lampAlpha: 0.08,
    stars: 0
  },
  dusk: {
    top: '#2a304d',
    mid: '#8a5258',
    bottom: '#e08955',
    building: '#22212d',
    windowGlow: 'rgba(255, 207, 128, 0.72)',
    lampAlpha: 0.65,
    stars: 0.25
  },
  night: {
    top: '#0c1220',
    mid: '#151e31',
    bottom: '#25283a',
    building: '#111520',
    windowGlow: 'rgba(255, 206, 122, 0.82)',
    lampAlpha: 0.9,
    stars: 0.75
  },
  predawn: {
    top: '#090d17',
    mid: '#141a2b',
    bottom: '#2a3042',
    building: '#0d111a',
    windowGlow: 'rgba(235, 198, 134, 0.5)',
    lampAlpha: 0.85,
    stars: 0.55
  }
};

// Cheap deterministic pseudo-random so the skyline is stable across redraws
const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const WINDOW_TINTS = ['255, 206, 122', '255, 188, 104', '255, 232, 188', '176, 214, 230'];
const STREET_H = 24;

export class WindowScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.period = 'night';
    this.weather = 'rain';
    this.width = 0;
    this.height = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.buildings = [];
    this.blinkWindows = [];
    this.splashes = [];
    this.layers = { key: '', sky: null, city: null }; // static art, redrawn only when time/weather/size changes
    this.streetY = 0;
    this.stars = [];
    this.particles = [];
    this.mistBands = [];
    this.cars = [
      { x: -80, speed: 2.2, dir: 1, color: 'rgba(255, 226, 170, 0.35)' },
      { x: 900, speed: 1.7, dir: -1, color: 'rgba(225, 92, 74, 0.32)' }
    ];
    this.ripples = [];
    this.steamWisps = Array.from({ length: 8 }, (_, i) => ({
      xOffset: (i % 4) * 18 + Math.random() * 10,
      yOffset: Math.random() * 48,
      speed: 0.28 + Math.random() * 0.25,
      phase: i * 1.1
    }));
    this.shootingStar = null;
    this.hasNeonSign = false;
    this.hasCopperPot = false;
    this.hasStarProjector = false;
    this.hasAwningLights = false;
    this.projectedStars = Array.from({ length: 18 }, (_, i) => ({
      rx: ((i * 61 + 13) % 92 + 4) / 100,
      ry: ((i * 37 + 7) % 44 + 8) / 100,
      r: 1.1 + (i % 3) * 0.65,
      phase: i * 0.7
    }));
    this.rafId = null;
    this.time = 0;
    this.lastFrameTs = 0;
    this.resizeTimer = null;
    this.onScreen = true;
    this.reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    this.reducedMotion = Boolean(this.reducedMotionQuery && this.reducedMotionQuery.matches);

    this.handleResize = () => {
      if (this.resizeTimer) clearTimeout(this.resizeTimer);
      this.resizeTimer = setTimeout(() => {
        this.resizeTimer = null;
        this.resize();
      }, 120);
    };
    this.handleVisibility = () => {
      if (document.hidden) {
        this.stop();
      } else {
        this.start();
      }
    };
    this.handleReducedMotion = (e) => {
      this.reducedMotion = Boolean(e.matches);
      if (this.reducedMotion) {
        this.stop();
        this.render(0);
      } else {
        this.start();
      }
    };
    if ('ResizeObserver' in window) {
      this.stageObserver = new ResizeObserver(() => {
        if (this.canvas.parentElement.clientWidth) this.handleResize();
      });
      this.stageObserver.observe(this.canvas.parentElement);
    } else {
      window.addEventListener('resize', this.handleResize);
    }
    document.addEventListener('visibilitychange', this.handleVisibility);
    // Pause while scrolled out of view or hidden behind the almanac
    if ('IntersectionObserver' in window) {
      this.viewObserver = new IntersectionObserver((entries) => {
        this.onScreen = entries[entries.length - 1].isIntersecting;
        if (this.onScreen) this.start();
        else this.stop();
      });
      this.viewObserver.observe(this.canvas);
    }
    this.reducedMotionQuery?.addEventListener?.('change', this.handleReducedMotion);
    this.resize();
    this.seedWeatherParticles();
  }

  addRipple(x, y) {
    this.ripples.push({ x, y, r: 4, alpha: 0.65 });
    for (let i = 0; i < 4; i++) {
      const ang = (Math.PI * 2 * i) / 4 + Math.random() * 0.6;
      this.ripples.push({
        isSpark: true,
        x,
        y,
        vx: Math.cos(ang) * (0.7 + Math.random() * 0.8),
        vy: Math.sin(ang) * (0.7 + Math.random() * 0.8) - 0.35,
        alpha: 0.85
      });
    }
    if (this.ripples.length > 40) {
      this.ripples.splice(0, this.ripples.length - 40);
    }
  }

  triggerShootingStar(x, y) {
    if (this.period !== 'night' && this.period !== 'predawn') return false;
    this.shootingStar = {
      x: Math.max(40, Math.min(this.width - 40, x)),
      y: Math.max(24, Math.min(this.height * 0.45, y)),
      vx: 5.8,
      vy: 2.2,
      life: 1.0
    };
    return true;
  }

  setState({ period, weather, hasNeonSign, hasCopperPot, hasStarProjector, hasAwningLights }) {
    if (period) this.period = period;
    if (typeof hasNeonSign === 'boolean') this.hasNeonSign = hasNeonSign;
    if (typeof hasCopperPot === 'boolean') this.hasCopperPot = hasCopperPot;
    if (typeof hasStarProjector === 'boolean') this.hasStarProjector = hasStarProjector;
    if (typeof hasAwningLights === 'boolean') this.hasAwningLights = hasAwningLights;
    if (weather && weather !== this.weather) {
      this.weather = weather;
      this.seedWeatherParticles();
    }
    if (this.reducedMotion) {
      this.render(0);
    }
  }

  resize() {
    const prevW = this.width;
    const prevH = this.height;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = Math.max(320, rect.width);
    this.height = Math.max(300, rect.height);
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.seedStaticElements();
    if (prevW > 0 && prevH > 0 && this.particles.length > 0) {
      if (Math.abs(this.width - prevW) > 40 || Math.abs(this.height - prevH) > 40) {
        this.seedWeatherParticles();
      } else {
        const sx = this.width / prevW;
        const sy = this.height / prevH;
        this.particles.forEach((p) => {
          p.x *= sx;
          p.y *= sy;
        });
      }
    }
    if (this.reducedMotion) {
      this.render(0);
    }
  }

  seedStaticElements() {
    this.layers.key = '';
    // The street sits right above the wooden counter bar (hidden in focus mode)
    const bar = this.canvas.parentElement.querySelector('.wooden-counter-bar');
    this.streetY = this.height - (bar ? bar.offsetHeight : 0) - STREET_H;

    // Deterministic-feel neighborhood skyline
    this.buildings = [];
    this.blinkWindows = [];
    let x = -10;
    let idx = 0;
    while (x < this.width + 80) {
      const w = 54 + Math.floor(hash(idx) * 56);
      const h = Math.min(this.streetY * 0.62, 58 + hash(idx + 40) * 100);
      const top = this.streetY - h;
      const windows = [];
      const cols = Math.max(2, Math.floor((w - 14) / 14));
      const rows = Math.max(2, Math.floor((h - 20) / 17));
      const inset = (w - cols * 14 + 6) / 2;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const seed = idx * 101 + r * 17 + c * 5;
          const win = {
            x: x + inset + c * 14,
            y: top + 13 + r * 17,
            w: 8,
            h: 9,
            lit: hash(seed) < 0.34,
            tint: WINDOW_TINTS[Math.floor(hash(seed + 9) * WINDOW_TINTS.length)],
            alpha: 0.55 + hash(seed + 21) * 0.45
          };
          windows.push(win);
          if (win.lit && hash(seed + 33) < 0.14) this.blinkWindows.push({ ...win, phase: hash(seed + 55) * 40 });
        }
      }
      this.buildings.push({ x, w, h, top, windows, roof: Math.floor(hash(idx + 80) * 4) });
      x += w + (hash(idx + 7) < 0.3 ? 8 : -2);
      idx++;
    }

    // Stars
    this.stars = Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 97) % 100) / 100 * this.width,
      y: ((i * 53) % 55) / 100 * this.height,
      r: 0.7 + (i % 3) * 0.45,
      phase: i * 0.8
    }));

    // Mist bands
    this.mistBands = Array.from({ length: 4 }, (_, i) => ({
      x: i * 260,
      y: this.height * (0.45 + i * 0.11),
      w: 320 + i * 60,
      h: 48 + i * 12,
      speed: 0.18 + i * 0.08
    }));
  }

  seedWeatherParticles() {
    this.particles = [];
    if (this.weather === 'rain') {
      for (let i = 0; i < 95; i++) {
        this.particles.push({
          x: Math.random() * (this.width + 120),
          y: Math.random() * this.height,
          len: 10 + Math.random() * 14,
          speed: 7 + Math.random() * 6,
          alpha: 0.16 + Math.random() * 0.28
        });
      }
    } else if (this.weather === 'snow') {
      for (let i = 0; i < 75; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: 1.2 + Math.random() * 2.2,
          speedY: 0.55 + Math.random() * 0.9,
          sway: Math.random() * Math.PI * 2,
          alpha: 0.35 + Math.random() * 0.45
        });
      }
    } else {
      // Gentle floating dust motes / night fireflies
      for (let i = 0; i < 28; i++) {
        this.particles.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          r: 1 + Math.random() * 1.6,
          vx: (Math.random() - 0.5) * 0.25,
          vy: -0.1 - Math.random() * 0.22,
          phase: Math.random() * Math.PI * 2
        });
      }
    }
  }

  start() {
    if (this.reducedMotion) {
      this.render(0);
      return;
    }
    if (this.rafId || document.hidden || !this.onScreen) return;
    this.lastFrameTs = 0;
    const loop = (ts) => {
      this.rafId = requestAnimationFrame(loop);
      // Ambient scenery: ~30fps looks the same and halves the paint cost (more on 120Hz screens)
      if (this.lastFrameTs && ts - this.lastFrameTs < 30) return;
      const dt = this.lastFrameTs ? Math.min(0.05, Math.max(0.001, (ts - this.lastFrameTs) / 1000)) : 1 / 60;
      this.lastFrameTs = ts;
      this.time += dt;
      this.render(dt * 60);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.lastFrameTs = 0;
  }

  // Sky and skyline never change between frames, so paint them once and blit
  ensureLayers(pal) {
    const key = [this.period, this.weather, this.width, this.height, this.streetY].join('|');
    if (this.layers.key === key) return;
    this.layers.key = key;
    ['sky', 'city'].forEach((name) => {
      const layer = this.layers[name] || document.createElement('canvas');
      layer.width = this.canvas.width;
      layer.height = this.canvas.height;
      const ctx = layer.getContext('2d');
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      if (name === 'sky') this.paintSky(ctx, pal);
      else this.paintCity(ctx, pal);
      this.layers[name] = layer;
    });
  }

  paintSky(ctx, pal) {
    const w = this.width;
    const h = this.height;
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, pal.top);
    sky.addColorStop(0.55, pal.mid);
    sky.addColorStop(1, pal.bottom);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    if (this.period === 'night' || this.period === 'predawn') {
      const mx = w * 0.84;
      const my = h * 0.24;
      const halo = ctx.createRadialGradient(mx, my, 6, mx, my, 48);
      halo.addColorStop(0, 'rgba(255, 244, 214, 0.32)');
      halo.addColorStop(1, 'rgba(255, 244, 214, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(mx, my, 48, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 246, 222, 0.85)';
      ctx.beginPath();
      ctx.arc(mx, my, 12, 0, Math.PI * 2);
      ctx.fill();
    } else if (this.period === 'dusk' || this.period === 'dawn') {
      const sx = w * 0.78;
      const sy = h * 0.52;
      const sunHalo = ctx.createRadialGradient(sx, sy, 8, sx, sy, 90);
      sunHalo.addColorStop(0, 'rgba(255, 215, 152, 0.45)');
      sunHalo.addColorStop(1, 'rgba(255, 160, 100, 0)');
      ctx.fillStyle = sunHalo;
      ctx.beginPath();
      ctx.arc(sx, sy, 90, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  paintCity(ctx, pal) {
    const w = this.width;
    const h = this.height;
    const base = this.streetY;

    // Far skyline fading into the haze
    ctx.globalAlpha = 0.42;
    ctx.fillStyle = pal.building;
    for (let x = -20, i = 0; x < w + 40; i++) {
      const bw = 34 + hash(i + 200) * 46;
      const bh = Math.min(base * 0.78, 96 + hash(i + 260) * 104);
      ctx.fillRect(x, base - bh, bw, bh);
      x += bw + hash(i + 300) * 14;
    }
    ctx.globalAlpha = 1;
    const haze = ctx.createLinearGradient(0, base - 150, 0, base);
    haze.addColorStop(0, 'rgba(255, 214, 150, 0)');
    haze.addColorStop(1, `rgba(255, 196, 128, ${0.05 + pal.lampAlpha * 0.13})`);
    ctx.fillStyle = haze;
    ctx.fillRect(0, base - 150, w, 150);

    // Near buildings with rooftops
    const glow = Number(pal.windowGlow.match(/([\d.]+)\)$/)[1]);
    this.buildings.forEach((b) => {
      ctx.fillStyle = pal.building;
      ctx.fillRect(b.x, b.top, b.w, b.h);
      if (b.roof === 0) {
        // Water tank on legs
        ctx.fillRect(b.x + b.w * 0.58, b.top - 15, 16, 10);
        ctx.fillRect(b.x + b.w * 0.58 + 2, b.top - 6, 2, 6);
        ctx.fillRect(b.x + b.w * 0.58 + 12, b.top - 6, 2, 6);
      } else if (b.roof === 1) {
        // TV antenna
        ctx.fillRect(b.x + b.w * 0.3, b.top - 20, 1.5, 20);
        ctx.fillRect(b.x + b.w * 0.3 - 6, b.top - 17, 13, 1.5);
        ctx.fillRect(b.x + b.w * 0.3 - 4, b.top - 12, 9, 1.5);
      } else if (b.roof === 2) {
        // Stairwell hut
        ctx.fillRect(b.x + b.w * 0.18, b.top - 9, 20, 9);
      }
      ctx.fillStyle = 'rgba(255, 236, 206, 0.07)';
      ctx.fillRect(b.x, b.top, b.w, 1.5);
      b.windows.forEach((win) => {
        ctx.fillStyle = win.lit ? `rgba(${win.tint}, ${glow * win.alpha})` : 'rgba(255, 240, 220, 0.035)';
        ctx.fillRect(win.x, win.y, win.w, win.h);
      });
    });

    // Street: wet asphalt mirrors the lights when it rains
    ctx.fillStyle = pal.building;
    ctx.fillRect(0, base, w, h - base);
    ctx.fillStyle = 'rgba(255, 236, 206, 0.05)';
    ctx.fillRect(0, base, w, h - base);
    ctx.fillStyle = 'rgba(255, 236, 206, 0.14)';
    ctx.fillRect(0, base, w, 1);
    const wet = { rain: 0.5, snow: 0.2, mist: 0.24 }[this.weather] || 0.1;
    this.buildings.forEach((b) => {
      b.windows.forEach((win, i) => {
        if (!win.lit || i % 2) return;
        const streak = ctx.createLinearGradient(0, base, 0, base + STREET_H);
        streak.addColorStop(0, `rgba(${win.tint}, ${glow * wet * 0.55})`);
        streak.addColorStop(1, `rgba(${win.tint}, 0)`);
        ctx.fillStyle = streak;
        ctx.fillRect(win.x, base + 1, win.w - 2, STREET_H);
      });
    });
    if (this.weather === 'snow') {
      ctx.fillStyle = 'rgba(244, 244, 248, 0.5)';
      this.buildings.forEach((b) => ctx.fillRect(b.x, b.top - 2, b.w, 3));
      ctx.fillRect(0, base, w, 3);
    }

    // Streetlamp on the left side
    const lampX = w * 0.14;
    const lampTop = h * 0.38;
    ctx.strokeStyle = 'rgba(22, 19, 18, 0.72)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lampX, this.streetY + 4);
    ctx.lineTo(lampX, lampTop);
    ctx.lineTo(lampX + 26, lampTop);
    ctx.stroke();

    if (pal.lampAlpha > 0) {
      const cone = ctx.createRadialGradient(
        lampX + 26, lampTop + 4, 2,
        lampX + 26, lampTop + 4, 125
      );
      cone.addColorStop(0, `rgba(255, 212, 134, ${0.52 * pal.lampAlpha})`);
      cone.addColorStop(0.35, `rgba(244, 178, 92, ${0.2 * pal.lampAlpha})`);
      cone.addColorStop(1, 'rgba(244, 178, 92, 0)');
      ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.arc(lampX + 26, lampTop + 4, 125, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = `rgba(255, 238, 198, ${pal.lampAlpha})`;
      ctx.beginPath();
      ctx.arc(lampX + 26, lampTop + 3, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    if (pal.lampAlpha > 0) {
      const pool = ctx.createRadialGradient(lampX + 26, 0, 2, lampX + 26, 0, 70);
      pool.addColorStop(0, `rgba(255, 214, 140, ${(0.2 + wet * 0.5) * pal.lampAlpha})`);
      pool.addColorStop(1, 'rgba(255, 214, 140, 0)');
      ctx.save();
      ctx.translate(0, base + STREET_H / 2);
      ctx.scale(1, 0.2);
      ctx.fillStyle = pool;
      ctx.fillRect(lampX - 50, -70, 152, 140);
      ctx.restore();
    }
  }

  render(scale = 1) {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    const pal = SKY_PALETTES[this.period] || SKY_PALETTES.night;

    this.ensureLayers(pal);

    // 1. Sky with moon / sun
    ctx.drawImage(this.layers.sky, 0, 0, w, h);

    // 2. Stars & occasional shooting star
    if (pal.stars > 0) {
      this.stars.forEach((s) => {
        const twinkle = 0.55 + 0.45 * Math.sin(this.time * 1.6 + s.phase);
        ctx.fillStyle = `rgba(255, 245, 224, ${pal.stars * twinkle})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (this.weather === 'clear' && !this.shootingStar && Math.random() < 0.0025) {
        this.shootingStar = {
          x: w * (0.25 + Math.random() * 0.55),
          y: h * (0.08 + Math.random() * 0.22),
          vx: 5.5,
          vy: 2.1,
          life: 1.0
        };
      }
      if (this.shootingStar) {
        const st = this.shootingStar;
        const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * 8, st.y - st.vy * 8);
        grad.addColorStop(0, `rgba(255, 245, 214, ${st.life * 0.85})`);
        grad.addColorStop(1, 'rgba(255, 245, 214, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.vx * 8, st.y - st.vy * 8);
        ctx.stroke();
        st.x += st.vx * scale;
        st.y += st.vy * scale;
        st.life -= 0.032 * scale;
        if (st.life <= 0) this.shootingStar = null;
      }
    }

    // 3. Skyline, street and lamp; a few windows switch off and on
    ctx.drawImage(this.layers.city, 0, 0, w, h);
    ctx.fillStyle = pal.building;
    this.blinkWindows.forEach((win) => {
      if (Math.sin(this.time * 0.22 + win.phase) > 0.35) ctx.fillRect(win.x - 0.5, win.y - 0.5, win.w + 1, win.h + 1);
    });

    // 3b. Subtle passing distant street car bokeh at dusk/night/predawn
    if (pal.lampAlpha > 0.4) {
      this.cars.forEach((car) => {
        car.x += car.speed * car.dir * scale;
        if (car.dir === 1 && car.x > w + 260) car.x = -220;
        if (car.dir === -1 && car.x < -260) car.x = w + 240;

        const cy = this.streetY + 9;
        const grad = ctx.createRadialGradient(car.x, cy, 2, car.x, cy, 32);
        grad.addColorStop(0, car.color);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(car.x, cy, 36, 10, 0, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // 5. Weather overlay
    if (this.weather === 'rain') {
      ctx.lineWidth = 1.1;
      ctx.lineCap = 'round';
      this.particles.forEach((p) => {
        ctx.strokeStyle = `rgba(224, 235, 248, ${p.alpha})`;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.len * 0.22, p.y + p.len);
        ctx.stroke();

        p.x -= p.speed * 0.22 * scale;
        p.y += p.speed * scale;
        if (p.y > h + 20) {
          p.y = -20;
          p.x = Math.random() * (w + 120);
        }
      });

      // Raindrops landing on the street
      if (this.splashes.length < 22) {
        this.splashes.push({ x: Math.random() * w, y: this.streetY + 3 + Math.random() * (STREET_H - 5), r: 0.5, life: 1 });
      }
      ctx.lineWidth = 0.9;
      this.splashes = this.splashes.filter((sp) => {
        sp.r += 0.28 * scale;
        sp.life -= (0.035 + (sp.x % 5) * 0.006) * scale;
        if (sp.life <= 0) return false;
        ctx.strokeStyle = `rgba(226, 236, 248, ${sp.life * 0.42})`;
        ctx.beginPath();
        ctx.ellipse(sp.x, sp.y, sp.r, sp.r * 0.34, 0, 0, Math.PI * 2);
        ctx.stroke();
        return true;
      });
    } else if (this.weather === 'snow') {
      this.particles.forEach((p) => {
        p.sway += 0.02 * scale;
        p.x += Math.sin(p.sway) * 0.45 * scale;
        p.y += p.speedY * scale;
        if (p.y > h + 8) {
          p.y = -8;
          p.x = Math.random() * w;
        }
        ctx.fillStyle = `rgba(248, 246, 242, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (this.weather === 'mist') {
      this.mistBands.forEach((m) => {
        m.x += m.speed * scale;
        if (m.x > w + m.w) m.x = -m.w;
        const grad = ctx.createRadialGradient(m.x, m.y, 10, m.x, m.y, m.w * 0.6);
        grad.addColorStop(0, 'rgba(232, 230, 224, 0.16)');
        grad.addColorStop(1, 'rgba(232, 230, 224, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(m.x - m.w, m.y - m.h, m.w * 2, m.h * 2);
      });
    } else {
      // Clear gentle motes
      this.particles.forEach((p) => {
        p.x += p.vx * scale;
        p.y += p.vy * scale;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        const alpha = 0.2 + 0.25 * Math.sin(this.time * 1.8 + p.phase);
        ctx.fillStyle = `rgba(255, 224, 168, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // 6. Subtle warm glass interior vignette + optional neon sign reflection
    const warmWash = ctx.createLinearGradient(0, h * 0.55, 0, h);
    warmWash.addColorStop(0, 'rgba(230, 168, 79, 0)');
    warmWash.addColorStop(1, 'rgba(230, 168, 79, 0.14)');
    ctx.fillStyle = warmWash;
    ctx.fillRect(0, h * 0.55, w, h * 0.45);

    if (this.hasNeonSign) {
      const pulse = 0.14 + 0.05 * Math.sin(this.time * 2.2);
      const neonGrad = ctx.createRadialGradient(w * 0.88, h * 0.28, 6, w * 0.88, h * 0.28, 120);
      neonGrad.addColorStop(0, `rgba(242, 118, 92, ${pulse})`);
      neonGrad.addColorStop(0.5, `rgba(230, 168, 79, ${pulse * 0.45})`);
      neonGrad.addColorStop(1, 'rgba(230, 168, 79, 0)');
      ctx.fillStyle = neonGrad;
      ctx.fillRect(w * 0.55, 0, w * 0.45, h * 0.7);
    }

    // 6b. Gentle oden copper-pot steam wisps along lower-left counter
    if (this.hasCopperPot) {
      this.steamWisps.forEach((wisp) => {
        wisp.yOffset += wisp.speed * scale;
        if (wisp.yOffset > 62) wisp.yOffset = 0;
        const progress = wisp.yOffset / 62;
        const sx = 28 + wisp.xOffset + Math.sin(this.time * 1.4 + wisp.phase) * 5;
        const sy = h - 42 - wisp.yOffset;
        const alpha = Math.sin(progress * Math.PI) * 0.16;
        const r = 7 + progress * 10;
        const grad = ctx.createRadialGradient(sx, sy, 1, sx, sy, r);
        grad.addColorStop(0, `rgba(255, 244, 224, ${alpha})`);
        grad.addColorStop(1, 'rgba(255, 244, 224, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // 6c. Soft starlight projector shimmer on storefront glass
    if (this.hasStarProjector) {
      this.projectedStars.forEach((ps) => {
        const px = ps.rx * w + Math.sin(this.time * 0.6 + ps.phase) * 6;
        const py = ps.ry * h + Math.cos(this.time * 0.5 + ps.phase) * 4;
        const alpha = 0.16 + 0.24 * (0.5 + 0.5 * Math.sin(this.time * 2.1 + ps.phase));
        ctx.fillStyle = `rgba(255, 228, 150, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, ps.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // 6d. Soft warm ambient eave wash when awning fairy lights are installed
    if (this.hasAwningLights) {
      const pulse = 0.14 + 0.04 * Math.sin(this.time * 2.1);
      const topGlow = ctx.createLinearGradient(0, 0, 0, h * 0.38);
      topGlow.addColorStop(0, `rgba(255, 224, 150, ${pulse})`);
      topGlow.addColorStop(1, 'rgba(255, 224, 150, 0)');
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, w, h * 0.38);
    }

    // 7. Interactive tap ripples & warm sparks
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const rp = this.ripples[i];
      if (rp.isSpark) {
        rp.x += rp.vx * scale;
        rp.y += rp.vy * scale;
        rp.alpha -= 0.022 * scale;
        if (rp.alpha <= 0) {
          this.ripples.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(255, 226, 166, ${rp.alpha})`;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        rp.r += 1.45 * scale;
        rp.alpha -= 0.018 * scale;
        if (rp.alpha <= 0) {
          this.ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(255, 228, 178, ${rp.alpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }
}
