import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { SCROLL_SPEED, setLenis } from './utils/lenis';
import GlobalParticles from './components/GlobalParticles';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollTop from './components/ScrollTop';

export default function App() {
  useEffect(() => {
    // Check prefers-reduced-motion: if enabled, keep native scrolling
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      return;
    }

    // Prevent duplicate instances during hot reload
    if (window.__lenis) {
      window.__lenis.destroy();
    }

    // Initialize Lenis with tuned scroll speed
    const lenis = new Lenis({
      wheelMultiplier: SCROLL_SPEED, // 0.75: ~25% slower distance per wheel notch
      lerp: 0.09,
      smoothWheel: true,
      syncTouch: false, // native touch scrolling untouched
      autoRaf: true,
    });

    window.__lenis = lenis;
    setLenis(lenis);

    // Global anchor click listener for smooth Lenis scrolling
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const targetEl = document.querySelector(href);
      if (!targetEl) return;

      e.preventDefault();
      const isDesktop = window.innerWidth >= 768;
      const headerHeight = isDesktop ? 88 : 76;

      lenis.scrollTo(targetEl, {
        offset: -headerHeight,
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });

      window.history.pushState(null, '', href);
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
      window.__lenis = null;
      setLenis(null);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-[var(--bg)] text-[var(--text)] font-sans antialiased selection:bg-[var(--accent)] selection:text-white transition-colors duration-200">
      <GlobalParticles />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
    </div>
  );
}
