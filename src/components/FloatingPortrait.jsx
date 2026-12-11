import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * FloatingPortrait
 *
 * Renders the single hero profile photo inside a 4:5 rounded-rectangle frame
 * with a floating "Open to Internships" pill that moves in sync with the photo,
 * plus a synchronized ground shadow.
 */
export default function FloatingPortrait() {
  const containerRef = useRef(null);
  const portraitRef = useRef(null);
  const shadowRef = useRef(null);

  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const onMotionChange = (e) => {
      if (e.matches) {
        if (portraitRef.current) portraitRef.current.style.transform = 'none';
        if (shadowRef.current) {
          shadowRef.current.style.transform = 'scale(0.9, 0.9)';
          shadowRef.current.style.opacity = '0.45';
        }
      }
    };
    motionQuery.addEventListener('change', onMotionChange);

    let isVisible = true;
    let isInViewport = true;

    const onVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewport = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    let isDesktop = window.innerWidth >= 768;
    const onResize = () => {
      isDesktop = window.innerWidth >= 768;
    };
    window.addEventListener('resize', onResize);

    // Desktop cursor tilt tracking
    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;

    const onPointerMove = (e) => {
      if (!isDesktop || motionQuery.matches) return;
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;

      const maxDistance = 600;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < maxDistance) {
        const factor = 1 - dist / maxDistance;
        targetTiltX = Math.max(-3, Math.min(3, (dx / (rect.width / 2)) * 3 * factor));
        targetTiltY = Math.max(-3, Math.min(3, -(dy / (rect.height / 2)) * 3 * factor));
      } else {
        targetTiltX = 0;
        targetTiltY = 0;
      }
    };

    const onPointerLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    let rafId = null;
    let lastTime = performance.now();
    let accumulatedTime = 0;

    const tick = (now) => {
      rafId = requestAnimationFrame(tick);

      const delta = (now - lastTime) / 1000;
      lastTime = now;

      if (!isVisible || !isInViewport || motionQuery.matches) {
        return;
      }

      const safeDelta = Math.min(delta, 0.1);
      accumulatedTime += safeDelta;

      const ampY = isDesktop ? 15 : 8;
      const ampX = isDesktop ? 5 : 3;
      const ampRot = isDesktop ? 1.3 : 0.7;

      const periodY = 5.8;
      const periodX = 9.4;
      const periodRot = 7.2;

      const yVal = Math.sin(accumulatedTime * ((2 * Math.PI) / periodY)) * ampY;
      const xVal = Math.sin(accumulatedTime * ((2 * Math.PI) / periodX) + 1.4) * ampX;
      const rotVal = Math.sin(accumulatedTime * ((2 * Math.PI) / periodRot) + 2.8) * ampRot;

      currentTiltX += (targetTiltX - currentTiltX) * 0.08;
      currentTiltY += (targetTiltY - currentTiltY) * 0.08;

      if (portraitRef.current) {
        portraitRef.current.style.transform = `translate3d(${xVal.toFixed(2)}px, ${yVal.toFixed(2)}px, 0) rotate(${rotVal.toFixed(2)}deg) rotateX(${currentTiltY.toFixed(2)}deg) rotateY(${currentTiltX.toFixed(2)}deg)`;
      }

      const normY = (-yVal + ampY) / (2 * ampY);
      const shadowScale = 1.0 - normY * 0.2;
      const shadowOpacity = 0.55 - normY * 0.27;

      const shadowX = (xVal + currentTiltX * 1.5) * 0.6;
      const shadowScaleX = shadowScale * (1.0 - Math.abs(rotVal) * 0.035);
      const shadowScaleY = shadowScale;

      if (shadowRef.current) {
        shadowRef.current.style.transform = `translate3d(${shadowX.toFixed(2)}px, 0, 0) scale(${shadowScaleX.toFixed(3)}, ${shadowScaleY.toFixed(3)})`;
        shadowRef.current.style.opacity = shadowOpacity.toFixed(3);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      motionQuery.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 20, delay: 0.15 }}
      className="relative w-full flex flex-col items-center select-none"
    >
      {/* Floating Portrait + Synced Badge */}
      <div
        ref={portraitRef}
        className="relative z-10 w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[390px] xl:max-w-[420px] will-change-transform"
        style={{
          transformStyle: 'preserve-3d',
          perspective: 1000,
        }}
      >
        {/* Floating Open to Internships Pill (floats in sync with the picture) */}
        <div className="absolute top-4 left-4 z-30 inline-flex items-center gap-2 rounded-full bg-[var(--accent-solid)]/90 px-3.5 py-1.5 text-[10px] font-bold tracking-wider uppercase text-white shadow-lg pointer-events-none">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
          <span>Open to Internships</span>
        </div>

        {/* Subtle accent outline ring */}
        <div
          className="p-[1.5px] rounded-[34px]"
          style={{
            backgroundImage: 'var(--gradient-accent)',
          }}
        >
          {/* Single static photo frame (4:5 aspect ratio) */}
          <div className="relative aspect-[4/5] w-full rounded-[32px] border border-[var(--border)] bg-[var(--surface-2)] overflow-hidden">
            {!imageFailed ? (
              <img
                src="/profile.jpg"
                alt="Portrait of B. Gopi Prabhas"
                width={420}
                height={525}
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                onError={() => setImageFailed(true)}
                style={{
                  objectPosition: '50% 30%',
                }}
                className="w-full h-full object-cover block"
              />
            ) : (
              <div
                className="w-full h-full flex flex-col items-center justify-center bg-[var(--surface-2)]"
                aria-label="Portrait placeholder with initials"
              >
                <span className="font-heading font-bold text-7xl sm:text-8xl text-[var(--accent)] select-none tracking-tight">
                  G
                </span>
                <span className="mt-2 text-xs font-medium text-[var(--muted)]">
                  B. Gopi Prabhas
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Synchronized Ground Shadow */}
      <div
        className="w-full flex justify-center items-center pointer-events-none mt-8 sm:mt-9"
        aria-hidden="true"
      >
        <div
          ref={shadowRef}
          className="w-[68%] sm:w-[64%] h-[16px] sm:h-[18px] rounded-[50%] will-change-transform"
          style={{
            background: 'radial-gradient(ellipse at center, var(--float-shadow) 0%, var(--float-shadow-tint) 42%, transparent 72%)',
            opacity: 0.45,
            transform: 'scale(1, 1)',
          }}
        />
      </div>
    </motion.div>
  );
}
