import React, { useRef, useEffect } from 'react';

/**
 * Continuous page-wide particle layer rising from bottom of document (Contact)
 * to top of document (Hero).
 *
 * Stacking:
 * Section background tints & gradients (level 0) -> Particle canvas (z-[1]) -> Content (z-10) -> Sticky header (z-40)
 */

export const PARTICLES_PER_UNIT = 14;
export const SPEED_MIN = 8;        // 8 px/s upward
export const SPEED_MAX = 28;       // 28 px/s upward
export const SIZE_MIN = 1.0;       // 1.0 px
export const SIZE_MAX = 2.5;       // 2.5 px (a few up to 3.0 px)
export const OPACITY_MIN = 0.15;
export const OPACITY_MAX = 0.60;
export const PARALLAX_MIN = 0.70;
export const PARALLAX_MAX = 1.00;
export const SCROLL_BOOST = 60;    // max velocity boost in px/s
export const SWAY = {
  AMP_MIN: 6,
  AMP_MAX: 18,
  PERIOD_MIN: 6,
  PERIOD_MAX: 14,
};

function createParticle(docWidth, maxDocY) {
  const depth = PARALLAX_MIN + Math.random() * (PARALLAX_MAX - PARALLAX_MIN);
  const depthRatio = (depth - PARALLAX_MIN) / (PARALLAX_MAX - PARALLAX_MIN);

  // Speed linked to depth: 8 to 28 px/s (distant = slower)
  const speed = SPEED_MIN + depthRatio * (SPEED_MAX - SPEED_MIN) * (0.85 + Math.random() * 0.3);

  // Size linked to depth: 1 to 2.5px, a few up to 3.0px
  const isLarge = Math.random() < 0.08;
  const size = isLarge
    ? 2.5 + Math.random() * 0.5
    : SIZE_MIN + depthRatio * (SIZE_MAX - SIZE_MIN);

  // Opacity: 0.15 to 0.60
  const baseOpacity = OPACITY_MIN + depthRatio * (OPACITY_MAX - OPACITY_MIN) * (0.85 + Math.random() * 0.3);

  // Sway
  const swayAmp = SWAY.AMP_MIN + Math.random() * (SWAY.AMP_MAX - SWAY.AMP_MIN);
  const swayPeriod = SWAY.PERIOD_MIN + Math.random() * (SWAY.PERIOD_MAX - SWAY.PERIOD_MIN);
  const swayPhase = Math.random() * Math.PI * 2;

  // Twinkle: 3 to 7s
  const twinklePeriod = 3 + Math.random() * 4;
  const twinklePhase = Math.random() * Math.PI * 2;

  // Dark mode colors: #E5E5E5 and #FFFFFF monochrome dots
  const isWhite = Math.random() < 0.3;
  const darkColor = isWhite ? [255, 255, 255] : [229, 229, 229];

  // Light mode colors: soft charcoal & neutral gray dots
  const lightRand = Math.random();
  const lightColor = lightRand < 0.55
    ? [38, 38, 38]
    : lightRand < 0.88
      ? [82, 82, 82]
      : [115, 115, 115];

  return {
    x_base: Math.random() * docWidth,
    y_doc: Math.random() * maxDocY,
    depth,
    speed,
    size,
    baseOpacity: Math.min(OPACITY_MAX, Math.max(OPACITY_MIN, baseOpacity)),
    swayAmp,
    swayPeriod,
    swayPhase,
    twinklePeriod,
    twinklePhase,
    darkColor,
    lightColor,
  };
}

export default function GlobalParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Guard against duplicate instances during hot reload
    if (window.__globalParticlesDestroy) {
      window.__globalParticlesDestroy();
    }

    let animationFrameId = null;
    let particles = [];
    let viewportWidth = window.innerWidth;
    let viewportHeight = window.innerHeight;
    let docWidth = document.documentElement.scrollWidth || window.innerWidth;
    let docHeight = document.documentElement.scrollHeight || window.innerHeight;

    let lastTime = performance.now();
    let lastScrollY = window.scrollY;
    let smoothedScrollVel = 0;

    // Theme weight: 1 = dark, 0 = light
    let isDark = !document.documentElement.classList.contains('light-theme');
    let themeWeight = isDark ? 1 : 0;
    let targetThemeWeight = isDark ? 1 : 0;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isPointerFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let mouse = { x: -1000, y: -1000 };

    const handleMouseMove = (e) => {
      if (!isPointerFine) return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    // Compute max_y for a given particle depth
    const getMaxY = (depth) => (docHeight - viewportHeight) * depth + viewportHeight;

    // Resize and canvas buffer sizing (only reallocate canvas buffer if viewport dimensions actually changed)
    const setCanvasDimensions = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextVW = window.innerWidth;
      const nextVH = window.innerHeight;
      const targetW = Math.floor(nextVW * dpr);
      const targetH = Math.floor(nextVH * dpr);

      viewportWidth = nextVW;
      viewportHeight = nextVH;
      docWidth = document.documentElement.scrollWidth || nextVW;
      docHeight = document.documentElement.scrollHeight || nextVH;

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
        canvas.style.width = `${viewportWidth}px`;
        canvas.style.height = `${viewportHeight}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    // Particle pool adjustment
    const updateParticleCount = () => {
      const isMobile = viewportWidth < 768;
      const ratio = docHeight / Math.max(viewportHeight, 1);
      const countFromUnits = Math.round(PARTICLES_PER_UNIT * (docHeight / 1000) * (docWidth / 1000));
      const minCount = Math.round((isMobile ? 32 : 65) * ratio);
      const maxCount = Math.round((isMobile ? 58 : 135) * ratio);
      const targetCount = Math.max(minCount, Math.min(maxCount, countFromUnits));

      if (particles.length === 0) {
        particles = [];
        for (let i = 0; i < targetCount; i++) {
          const depth = PARALLAX_MIN + Math.random() * (PARALLAX_MAX - PARALLAX_MIN);
          const p = createParticle(docWidth, getMaxY(depth));
          p.depth = depth;
          particles.push(p);
        }
      } else {
        // Add or remove difference without shifting existing particles' positions
        if (particles.length < targetCount) {
          const toAdd = targetCount - particles.length;
          for (let i = 0; i < toAdd; i++) {
            const depth = PARALLAX_MIN + Math.random() * (PARALLAX_MAX - PARALLAX_MIN);
            const p = createParticle(docWidth, getMaxY(depth));
            p.depth = depth;
            particles.push(p);
          }
        } else if (particles.length > targetCount) {
          particles.length = targetCount;
        }
      }
    };

    setCanvasDimensions();
    updateParticleCount();

    // Theme mutation observer (lerp over ~400ms without restarting particles)
    const handleThemeMutation = () => {
      const currentlyDark = !document.documentElement.classList.contains('light-theme');
      targetThemeWeight = currentlyDark ? 1 : 0;
      if (prefersReducedMotion) {
        themeWeight = targetThemeWeight;
        drawStatic();
      }
    };

    const themeObserver = new MutationObserver(handleThemeMutation);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme'],
    });

    // ResizeObserver debounced to 150ms
    let resizeTimeout = null;
    const handleResize = () => {
      if (resizeTimeout) clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        setCanvasDimensions();
        updateParticleCount();
        if (prefersReducedMotion) {
          drawStatic();
        }
      }, 150);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(document.documentElement);
    window.addEventListener('resize', handleResize);

    // Reduced motion static render
    const drawStatic = () => {
      ctx.clearRect(0, 0, viewportWidth, viewportHeight);
      const isCurrentlyDark = themeWeight > 0.5;

      for (let i = 0; i < Math.min(particles.length, 100); i++) {
        const p = particles[i];
        const x = (p.x_base % viewportWidth);
        const y = (p.y_doc % viewportHeight);
        const color = isCurrentlyDark ? p.darkColor : p.lightColor;
        const alpha = isCurrentlyDark ? 0.35 : 0.45;

        ctx.fillStyle = `rgba(${color[0]},${color[1]},${color[2]},${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (prefersReducedMotion) {
      drawStatic();
      return () => {
        themeObserver.disconnect();
        resizeObserver.disconnect();
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseleave', handleMouseLeave);
      };
    }

    // Animation loop with delta time
    const render = (now) => {
      animationFrameId = requestAnimationFrame(render);

      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      // Theme interpolation over 400ms
      if (themeWeight !== targetThemeWeight) {
        const step = dt / 0.40;
        if (targetThemeWeight > themeWeight) {
          themeWeight = Math.min(targetThemeWeight, themeWeight + step);
        } else {
          themeWeight = Math.max(targetThemeWeight, themeWeight - step);
        }
      }

      // Scroll speed calculation & smoothing
      const currentScrollY = window.scrollY || window.pageYOffset || 0;
      const scrollDelta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      const rawScrollVel = dt > 0.0001 ? scrollDelta / dt : 0;
      const clampedScrollVel = Math.max(-600, Math.min(600, rawScrollVel));
      smoothedScrollVel += (clampedScrollVel - smoothedScrollVel) * 0.08;

      // Positive upward boost when scrolling down
      const scrollBoost = Math.max(0, Math.min(SCROLL_BOOST, smoothedScrollVel * 0.1));

      ctx.clearRect(0, 0, viewportWidth, viewportHeight);

      const nowSec = now / 1000;
      const heroActive = currentScrollY < viewportHeight;
      const heroTextX = viewportWidth * 0.58;
      const heroTextY = viewportHeight * 0.85;

      // Pre-compute colors and alphas for current themeWeight
      const t = themeWeight;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const maxDocY = getMaxY(p.depth);

        // Continuous upward drift
        const totalSpeed = p.speed + scrollBoost;
        p.y_doc -= totalSpeed * dt;

        // When leaving top of document, respawn at bottom of document
        if (p.y_doc < 0) {
          p.y_doc = maxDocY + (Math.random() * 20);
          p.x_base = Math.random() * docWidth;
        } else if (p.y_doc > maxDocY + 40) {
          p.y_doc = Math.random() * maxDocY;
        }

        // Parallax projection: y_screen = y_doc - scrollY * d
        let y_screen = p.y_doc - currentScrollY * p.depth;

        // Viewport culling (draw only particles inside viewport + 40px margin)
        if (y_screen < -40 || y_screen > viewportHeight + 40) {
          continue;
        }

        // Horizontal sway
        let x_screen = p.x_base + Math.sin(nowSec / p.swayPeriod + p.swayPhase) * p.swayAmp;
        x_screen = ((x_screen % viewportWidth) + viewportWidth) % viewportWidth;

        // Optional desktop mouse repulsion (within 100px)
        if (isPointerFine && mouse.x > -500) {
          const dx = x_screen - mouse.x;
          const dy = y_screen - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 10000 && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const repel = (1 - dist / 100) * 10;
            x_screen += (dx / dist) * repel;
            y_screen += (dy / dist) * repel;
          }
        }

        // Edge fade: fade in over first 60px after bottom spawn, fade out over last 60px before document top
        let edgeFade = 1;
        if (p.y_doc < 60) {
          edgeFade = Math.max(0, p.y_doc / 60);
        } else if (p.y_doc > maxDocY - 60) {
          edgeFade = Math.max(0, (maxDocY - p.y_doc) / 60);
        }

        // Twinkle (3 to 7s cycle)
        const twinkle = 0.75 + 0.25 * Math.sin(nowSec / p.twinklePeriod + p.twinklePhase);

        // Behind Hero text column, reduce opacity by 30%
        let heroTextDim = 1.0;
        if (heroActive && x_screen < heroTextX && y_screen < heroTextY) {
          heroTextDim = 0.70;
        }

        // Color interpolation between darkColor and lightColor
        const r = Math.round(p.lightColor[0] + (p.darkColor[0] - p.lightColor[0]) * t);
        const g = Math.round(p.lightColor[1] + (p.darkColor[1] - p.lightColor[1]) * t);
        const b = Math.round(p.lightColor[2] + (p.darkColor[2] - p.lightColor[2]) * t);

        // Opacity multiplier: higher in light theme so dots remain crisp on light backgrounds
        const opacityMult = 1.25 + (1.0 - 1.25) * t;
        const alpha = Math.min(0.70, Math.max(0.08, p.baseOpacity * opacityMult * twinkle * edgeFade * heroTextDim));

        ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
        ctx.beginPath();
        ctx.arc(x_screen, y_screen, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    // Handle tab visibilitychange
    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      } else {
        lastTime = performance.now();
        lastScrollY = window.scrollY;
        smoothedScrollVel = 0;
        if (!animationFrameId && !prefersReducedMotion) {
          animationFrameId = requestAnimationFrame(render);
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    animationFrameId = requestAnimationFrame(render);

    const cleanup = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      if (resizeTimeout) clearTimeout(resizeTimeout);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };

    window.__globalParticlesDestroy = cleanup;
    return cleanup;
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1] w-full h-[100dvh]"
    />
  );
}
