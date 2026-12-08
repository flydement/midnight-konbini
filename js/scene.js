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
    this.hasWindowPlants = false;
    this.hasWindChime = false;
    this.projectedStars = Array.from({ length: 18 }, (_, i) => ({
      rx: ((i * 61 + 13) % 92 + 4) / 100,
      ry: ((i * 37 + 7) % 44 + 8) / 100,
      r: 1.1 + (i % 3) * 0.65,
      phase: i * 0.7
    }));
    this.rafId = null;
    this.time = 0;

    this.handleResize = this.resize.bind(this);
    this.handleVisibility = () => {
      if (document.hidden) {
        this.stop();
      } else {
        this.start();
      }
    };
    window.addEventListener('resize', this.handleResize);
    document.addEventListener('visibilitychange', this.handleVisibility);
    this.resize();
    this.seedStaticElements();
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

  setState({ period, weather, hasNeonSign, hasCopperPot, hasStarProjector, hasAwningLights, hasWindowPlants, hasWindChime }) {
    if (period) this.period = period;
    if (typeof hasNeonSign === 'boolean') this.hasNeonSign = hasNeonSign;
    if (typeof hasCopperPot === 'boolean') this.hasCopperPot = hasCopperPot;
    if (typeof hasStarProjector === 'boolean') this.hasStarProjector = hasStarProjector;
    if (typeof hasAwningLights === 'boolean') this.hasAwningLights = hasAwningLights;
    if (typeof hasWindowPlants === 'boolean') this.hasWindowPlants = hasWindowPlants;
    if (typeof hasWindChime === 'boolean') this.hasWindChime = hasWindChime;
    if (weather && weather !== this.weather) {
      this.weather = weather;
      this.seedWeatherParticles();
    }
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = Math.max(320, rect.width);
    this.height = Math.max(300, rect.height);
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.seedStaticElements();
  }

  seedStaticElements() {
    // Deterministic-feel neighborhood skyline
    this.buildings = [];
    let x = -10;
    let idx = 0;
    while (x < this.width + 80) {
      const w = 52 + ((idx * 37) % 58);
      const h = 72 + ((idx * 53) % 115);
      const windows = [];
      const cols = Math.max(2, Math.floor((w - 16) / 14));
      const rows = Math.max(2, Math.floor((h - 24) / 18));
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const lit = ((idx * 13 + r * 7 + c * 11) % 5) === 0 || ((idx + r + c) % 7 === 0);
          if (lit) {
            windows.push({
              x: x + 10 + c * 14,
              y: this.height - h + 14 + r * 18,
              w: 7,
              h: 9
            });
          }
        }
      }
      this.buildings.push({ x, w, h, windows });
      x += w - 4;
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
    if (this.rafId || document.hidden) return;
    const loop = () => {
      this.time += 0.016;
      this.render();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  render() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    const pal = SKY_PALETTES[this.period] || SKY_PALETTES.night;

    // 1. Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, pal.top);
    sky.addColorStop(0.55, pal.mid);
    sky.addColorStop(1, pal.bottom);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // 2. Stars, occasional shooting star & Celestial body (moon / sun)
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
        st.x += st.vx;
        st.y += st.vy;
        st.life -= 0.032;
        if (st.life <= 0) this.shootingStar = null;
      }
    }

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

    // 3. Distant silhouettes & warm windows
    ctx.fillStyle = pal.building;
    this.buildings.forEach((b) => {
      ctx.fillRect(b.x, h - b.h, b.w, b.h);
    });

    ctx.fillStyle = pal.windowGlow;
    this.buildings.forEach((b) => {
      b.windows.forEach((win) => {
        ctx.fillRect(win.x, win.y, win.w, win.h);
      });
    });

    // 3b. Subtle passing distant street car bokeh at dusk/night/predawn
    if (pal.lampAlpha > 0.4) {
      this.cars.forEach((car) => {
        car.x += car.speed * car.dir;
        if (car.dir === 1 && car.x > w + 260) car.x = -220;
        if (car.dir === -1 && car.x < -260) car.x = w + 240;

        const cy = h - 38;
        const grad = ctx.createRadialGradient(car.x, cy, 2, car.x, cy, 32);
        grad.addColorStop(0, car.color);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(car.x, cy, 36, 10, 0, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // 4. Streetlamp on the left side
    const lampX = w * 0.14;
    const lampTop = h * 0.38;
    ctx.strokeStyle = 'rgba(22, 19, 18, 0.72)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(lampX, h);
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

        p.x -= p.speed * 0.22;
        p.y += p.speed;
        if (p.y > h + 20) {
          p.y = -20;
          p.x = Math.random() * (w + 120);
        }
      });
    } else if (this.weather === 'snow') {
      this.particles.forEach((p) => {
        p.sway += 0.02;
        p.x += Math.sin(p.sway) * 0.45;
        p.y += p.speedY;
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
        m.x += m.speed;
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
        p.x += p.vx;
        p.y += p.vy;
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
        wisp.yOffset += wisp.speed;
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

    // 6d. Warm awning fairy string lights along top eave
    if (this.hasAwningLights) {
      const bulbCount = Math.max(8, Math.floor(w / 72));
      ctx.strokeStyle = 'rgba(42, 30, 22, 0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i <= bulbCount; i++) {
        const bx = (i / bulbCount) * w;
        const sag = Math.sin((i / bulbCount) * Math.PI * 3) * 5;
        const by = 18 + Math.abs(sag);
        if (i === 0) ctx.moveTo(bx, by);
        else ctx.lineTo(bx, by);
      }
      ctx.stroke();

      for (let i = 1; i < bulbCount; i++) {
        const bx = (i / bulbCount) * w;
        const sag = Math.sin((i / bulbCount) * Math.PI * 3) * 5;
        const by = 20 + Math.abs(sag);
        const glow = 0.55 + 0.35 * Math.sin(this.time * 2.4 + i * 0.9);
        const rad = ctx.createRadialGradient(bx, by, 1, bx, by, 13);
        rad.addColorStop(0, `rgba(255, 232, 168, ${0.72 * glow})`);
        rad.addColorStop(0.5, `rgba(240, 176, 84, ${0.24 * glow})`);
        rad.addColorStop(1, 'rgba(240, 176, 84, 0)');
        ctx.fillStyle = rad;
        ctx.beginPath();
        ctx.arc(bx, by, 13, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 246, 214, ${0.88 * glow})`;
        ctx.beginPath();
        ctx.arc(bx, by, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 6e. Cozy windowsill succulent pots on lower-right ledge
    if (this.hasWindowPlants) {
      const baseY = h - 10;
      const pots = [
        { x: w - 122, w: 18, h: 14, color: '#6f9f78' },
        { x: w - 96, w: 15, h: 12, color: '#588965' },
        { x: w - 74, w: 17, h: 13, color: '#84b082' }
      ];
      pots.forEach((pt, idx) => {
        const sway = Math.sin(this.time * 1.1 + idx) * 0.8;
        ctx.fillStyle = 'rgba(174, 102, 68, 0.78)';
        ctx.beginPath();
        ctx.moveTo(pt.x - pt.w * 0.5, baseY - pt.h);
        ctx.lineTo(pt.x + pt.w * 0.5, baseY - pt.h);
        ctx.lineTo(pt.x + pt.w * 0.38, baseY);
        ctx.lineTo(pt.x - pt.w * 0.38, baseY);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.ellipse(pt.x + sway, baseY - pt.h - 4, 6, 4.5, -0.35, 0, Math.PI * 2);
        ctx.ellipse(pt.x + 4 + sway, baseY - pt.h - 5, 5, 4, 0.4, 0, Math.PI * 2);
        ctx.ellipse(pt.x - 4 + sway, baseY - pt.h - 3.5, 5, 3.8, -0.5, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // 6f. Glass furin wind chime swaying near left awning
    if (this.hasWindChime) {
      const cx = w * 0.24;
      const cy = 22;
      const sway = Math.sin(this.time * 1.9) * 5;
      ctx.strokeStyle = 'rgba(246, 239, 226, 0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, 10);
      ctx.lineTo(cx + sway * 0.35, cy + 12);
      ctx.stroke();

      // Translucent glass bell
      const bellGrad = ctx.createRadialGradient(cx + sway * 0.35 - 2, cy + 15, 1, cx + sway * 0.35, cy + 16, 10);
      bellGrad.addColorStop(0, 'rgba(210, 240, 255, 0.52)');
      bellGrad.addColorStop(1, 'rgba(130, 198, 232, 0.18)');
      ctx.fillStyle = bellGrad;
      ctx.beginPath();
      ctx.arc(cx + sway * 0.35, cy + 17, 8, Math.PI, 0, false);
      ctx.lineTo(cx + sway * 0.35 + 8, cy + 21);
      ctx.lineTo(cx + sway * 0.35 - 8, cy + 21);
      ctx.closePath();
      ctx.fill();

      // Tanzaku paper strip fluttering below
      ctx.fillStyle = 'rgba(232, 114, 90, 0.72)';
      ctx.beginPath();
      ctx.moveTo(cx + sway * 0.45 - 2.5, cy + 23);
      ctx.lineTo(cx + sway * 0.45 + 2.5, cy + 23);
      ctx.lineTo(cx + sway + 2.5, cy + 44);
      ctx.lineTo(cx + sway - 2.5, cy + 44);
      ctx.closePath();
      ctx.fill();
    }

    // 7. Interactive tap ripples & warm sparks
    for (let i = this.ripples.length - 1; i >= 0; i--) {
      const rp = this.ripples[i];
      if (rp.isSpark) {
        rp.x += rp.vx;
        rp.y += rp.vy;
        rp.alpha -= 0.022;
        if (rp.alpha <= 0) {
          this.ripples.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(255, 226, 166, ${rp.alpha})`;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        rp.r += 1.45;
        rp.alpha -= 0.018;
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
