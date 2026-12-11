/**
 * Unified Theme Switcher:
 * 1. View Transitions API with circular reveal from toggle button center (550ms)
 * 2. Smooth fallback crossfade with registered @property animatable variables
 * 3. Handles prefers-reduced-motion, keyboard activation, and debouncing
 */

let isTransitioning = false;

export function applyTheme(theme) {
  const isLight = theme === 'light';
  const root = document.documentElement;

  if (isLight) {
    root.classList.remove('dark-theme');
    root.classList.add('light-theme');
    root.setAttribute('data-theme', 'light');
  } else {
    root.classList.remove('light-theme');
    root.classList.add('dark-theme');
    root.setAttribute('data-theme', 'dark');
  }

  try {
    localStorage.setItem('selected-theme', theme);
  } catch (e) {}

  // Update browser meta theme-color
  const color = isLight ? '#FCFBFF' : '#0B0B12';
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', color);
  }
}

export function toggleThemeWithTransition(currentIsDark, event, onThemeChanged) {
  // Prevent rapid double-click race conditions
  if (isTransitioning) return;
  isTransitioning = true;

  const nextTheme = currentIsDark ? 'light' : 'dark';
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsViewTransitions = typeof document !== 'undefined' && typeof document.startViewTransition === 'function';

  // Compute origin coordinates for circular reveal
  let x = typeof window !== 'undefined' ? window.innerWidth / 2 : 0;
  let y = 0;

  if (event) {
    const target = event.currentTarget || event.target;
    if (target && typeof target.getBoundingClientRect === 'function') {
      const rect = target.getBoundingClientRect();
      const hasPointerCoords = typeof event.clientX === 'number' && (event.clientX !== 0 || event.clientY !== 0);
      x = hasPointerCoords ? event.clientX : rect.left + rect.width / 2;
      y = hasPointerCoords ? event.clientY : rect.top + rect.height / 2;
    } else if (typeof event.clientX === 'number') {
      x = event.clientX;
      y = event.clientY;
    }
  }

  // Radius to the farthest viewport corner
  const endRadius = typeof window !== 'undefined'
    ? Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
    : 1000;

  // PATH 1: View Transitions API (Circular Reveal)
  if (supportsViewTransitions && !prefersReducedMotion) {
    try {
      const transition = document.startViewTransition(() => {
        applyTheme(nextTheme);
        if (onThemeChanged) onThemeChanged(!currentIsDark);
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`
              ]
            },
            {
              duration: 850,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)'
            }
          );
        })
        .catch(() => {
          // Silently handle if transition was rejected or aborted
        });

      transition.finished
        .catch(() => {})
        .finally(() => {
          setTimeout(() => {
            isTransitioning = false;
          }, 80);
        });

      return;
    } catch (e) {
      // Fallback if startViewTransition threw an unexpected error
    }
  }

  // PATH 2: Reduced Motion Mode (Instant clean switch)
  if (prefersReducedMotion) {
    applyTheme(nextTheme);
    if (onThemeChanged) onThemeChanged(!currentIsDark);
    setTimeout(() => {
      isTransitioning = false;
    }, 120);
    return;
  }

  // PATH 3: Graceful Crossfade Fallback (Firefox / Safari without View Transitions)
  const root = document.documentElement;
  root.classList.add('theme-transition');
  applyTheme(nextTheme);
  if (onThemeChanged) onThemeChanged(!currentIsDark);

  setTimeout(() => {
    root.classList.remove('theme-transition');
    isTransitioning = false;
  }, 600);
}
