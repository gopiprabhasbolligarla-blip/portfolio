import Lenis from 'lenis';

/**
 * Global Lenis Scroll Manager
 * 
 * SCROLL_SPEED: 0.75 (1 = normal; 0.6 = much slower; 0.9 = just slightly slower)
 * lerp: 0.09 for smooth deceleration
 * smoothWheel: true
 * syncTouch: false (native touch scrolling remains completely untouched)
 */
export const SCROLL_SPEED = 0.6;

let lenisInstance = null;

export function getLenis() {
  return lenisInstance;
}

export function setLenis(instance) {
  lenisInstance = instance;
}

/**
 * Smoothly scroll to a section or coordinate respecting the sticky header height
 */
export function scrollToTarget(target, options = {}) {
  const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 768;
  const headerHeight = isDesktop ? 72 : 64;

  if (lenisInstance) {
    lenisInstance.scrollTo(target, {
      offset: -headerHeight,
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      ...options,
    });
  } else {
    // Native fallback
    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else {
      const el = typeof target === 'string' ? document.querySelector(target) : target;
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }
}
