import { useState, useEffect, useRef } from 'react';

// Global scroll direction tracker with passive listener
let globalScrollDirection = 'down';
let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
let isListenerAttached = false;

function initScrollDirectionListener() {
  if (typeof window === 'undefined' || isListenerAttached) return;
  isListenerAttached = true;

  window.addEventListener(
    'scroll',
    () => {
      const currentScrollY = window.scrollY;
      const diff = currentScrollY - lastScrollY;
      if (Math.abs(diff) >= 2) {
        globalScrollDirection = diff > 0 ? 'down' : 'up';
        lastScrollY = currentScrollY;
      }
    },
    { passive: true }
  );
}

export function useReveal(threshold = 0.15) {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [direction, setDirection] = useState('down');

  useEffect(() => {
    initScrollDirectionListener();

    const element = elementRef.current;
    if (!element) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    // Fallback if IntersectionObserver is unsupported
    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    // Check if initially in view
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < windowHeight * 0.92 && rect.bottom > 0) {
      setIsVisible(true);
      setDirection(globalScrollDirection);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Hysteresis:
        // Mark visible when ratio reaches threshold (0.15)
        // Mark hidden only when fully out of viewport (ratio <= 0)
        if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
          setDirection(globalScrollDirection);
          setIsVisible(true);
        } else if (!entry.isIntersecting || entry.intersectionRatio <= 0) {
          setIsVisible(false);
        }
      },
      {
        threshold: [0, threshold],
        rootMargin: '0px 0px -8% 0px',
      }
    );

    observer.observe(element);

    // Bottom-of-page safety trigger for footer/contact
    const handleScrollBottom = () => {
      const isBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
      if (isBottom && element) {
        const elRect = element.getBoundingClientRect();
        if (elRect.top < window.innerHeight) {
          setDirection(globalScrollDirection);
          setIsVisible(true);
        }
      }
    };
    window.addEventListener('scroll', handleScrollBottom, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollBottom);
    };
  }, [threshold]);

  return { elementRef, isVisible, direction };
}
