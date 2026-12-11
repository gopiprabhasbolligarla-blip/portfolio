import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { toggleThemeWithTransition, applyTheme } from '../utils/themeToggle';
import { getLenis } from '../utils/lenis';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const drawerRef = useRef(null);
  const { personal } = portfolioData;

  useEffect(() => {
    const stored = localStorage.getItem('selected-theme');
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const initialDark = stored ? stored === 'dark' : mediaQuery.matches;
    setIsDark(initialDark);

    const handleSystemChange = (e) => {
      const saved = localStorage.getItem('selected-theme');
      if (!saved) {
        setIsDark(e.matches);
        applyTheme(e.matches ? 'dark' : 'light');
      }
    };
    mediaQuery.addEventListener('change', handleSystemChange);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      mediaQuery.removeEventListener('change', handleSystemChange);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    const hasExperience = Boolean(portfolioData.experience && portfolioData.experience.length > 0);
    const sectionIds = ['home', 'about', 'skills', 'projects', ...(hasExperience ? ['experience'] : []), 'education', 'contact'];

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-25% 0px -50% 0px',
      threshold: 0.08,
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    const handleScrollEnd = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50) {
        setActiveSection('contact');
      }
    };
    window.addEventListener('scroll', handleScrollEnd, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollEnd);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      getLenis()?.stop();
    } else {
      document.body.style.overflow = '';
      getLenis()?.start();
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      getLenis()?.start();
    };
  }, [isMenuOpen]);

  const toggleTheme = (e) => {
    toggleThemeWithTransition(isDark, e, (newIsDark) => {
      setIsDark(newIsDark);
    });
  };

  const hasExperience = Boolean(portfolioData.experience && portfolioData.experience.length > 0);
  const navItems = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    ...(hasExperience ? [{ name: 'Experience', href: '#experience', id: 'experience' }] : []),
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`fixed left-0 right-0 z-50 w-full transition-all duration-300 ease-out px-4 md:px-10 pointer-events-none ${
        isScrolled ? 'top-2.5 sm:top-3.5' : 'top-4 sm:top-6'
      }`}
    >
      <div
        className={`relative z-50 mx-auto rounded-full bg-[var(--surface)]/95 border border-[var(--border)] flex items-center justify-between transition-all duration-300 ease-out pointer-events-auto ${
          isScrolled
            ? 'max-w-4xl py-1.5 px-4 md:px-6 shadow-[0_12px_32px_rgb(0,0,0,0.12)]'
            : 'max-w-7xl py-3.5 px-6 md:px-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)]'
        }`}
      >
        {/* Brand Badge + Name */}
        <a
          href="#home"
          className={`flex items-center shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-full pr-1 transition-all duration-300 ${
            isScrolled ? 'gap-2' : 'gap-3'
          }`}
        >
          <span
            className={`rounded-xl bg-[var(--accent-solid)] text-white font-bold flex items-center justify-center tracking-tight shadow-xs group-hover:bg-[var(--accent-solid-hover)] transition-all duration-300 ${
              isScrolled ? 'w-8 h-8 text-xs' : 'w-9 h-9 text-sm'
            }`}
          >
            GP
          </span>
          <span
            className={`font-bold tracking-tight text-[var(--text)] hidden sm:block transition-all duration-300 ${
              isScrolled ? 'text-[13px]' : 'text-[15px]'
            }`}
          >
            {personal.shortName || personal.name}
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav
          className={`hidden lg:flex items-center transition-all duration-300 ${
            isScrolled ? 'gap-5' : 'gap-7'
          }`}
          aria-label="Main Navigation"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1.5 font-semibold transition-all duration-300 ${
                  isScrolled ? 'text-xs' : 'text-[13px]'
                } ${
                  isActive
                    ? 'text-[var(--text)] font-bold'
                    : 'text-[var(--muted)] hover:text-[var(--text)]'
                }`}
              >
                {item.name}
                {isActive && (
                  <motion.span
                    layoutId="navIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[var(--accent)]"
                    transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Theme Toggle + Mobile Hamburger */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className={`flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--accent)] transition-all duration-300 cursor-pointer relative overflow-hidden ${
              isScrolled ? 'h-8 w-8' : 'h-9 w-9'
            }`}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={!isDark}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={isDark ? 'sun-btn' : 'moon-btn'}
                initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center justify-center"
              >
                {isDark ? (
                  <Sun className="h-[17px] w-[17px] text-amber-400" />
                ) : (
                  <Moon className="h-[17px] w-[17px] text-[var(--accent)]" />
                )}
              </motion.div>
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text)] hover:border-[var(--accent)] transition-all duration-300 cursor-pointer ${
              isScrolled ? 'h-8 w-8' : 'h-9 w-9'
            }`}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Floating Mobile Drawer Card */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/35 lg:hidden pointer-events-auto"
              aria-hidden="true"
            />

            <motion.div
              ref={drawerRef}
              data-lenis-prevent
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ y: -12, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -12, opacity: 0, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 240, damping: 24 }}
              className="fixed top-20 sm:top-24 left-4 right-4 z-50 rounded-3xl bg-[var(--surface)] border border-[var(--border)] p-6 shadow-2xl lg:hidden pointer-events-auto"
            >
              <ul className="flex flex-col items-center gap-2">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id} className="w-full">
                      <a
                        href={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`flex items-center justify-center min-h-[46px] px-4 py-2.5 rounded-2xl text-base font-semibold transition-colors ${
                          isActive
                            ? 'text-[var(--accent)] bg-[var(--accent-soft)] font-bold'
                            : 'text-[var(--text)] hover:text-[var(--accent)] hover:bg-[var(--surface-2)]'
                        }`}
                      >
                        {item.name}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
