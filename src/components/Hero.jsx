import React from 'react';
import { motion } from 'framer-motion';
import { GithubIcon, LinkedinIcon } from './Icons';
import { Mail, MapPin, ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import FloatingPortrait from './FloatingPortrait';

export default function Hero() {
  const { personal } = portfolioData;
  const spring = { type: 'spring', stiffness: 140, damping: 22 };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center hero-bg-canvas overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-20 transition-colors duration-200"
    >
      {/* Subtle grid lines fading toward edges */}
      <div className="absolute inset-0 hero-grid-lines pointer-events-none" aria-hidden="true" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Clean Engineering Typography */}
          <div className="order-1 flex flex-col justify-center items-center text-center lg:items-start lg:text-left lg:col-span-7">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={spring}
              className="flex items-center gap-3 mb-5"
            >
              <span className="w-8 h-[1.5px] bg-[var(--accent)]" aria-hidden="true" />
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[var(--muted)]">
                Computer Science Student
              </span>
            </motion.div>

            {/* Single-line Horizontal Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.04 }}
              style={{ fontSize: 'clamp(1.6rem, 4.6vw, 3.6rem)', lineHeight: 1.1 }}
              className="font-heading font-bold tracking-tight whitespace-nowrap"
            >
              <span className="text-[var(--text)]">
                {personal.greeting ? `${personal.greeting} ` : ''}
              </span>
              <span
                className="bg-clip-text text-transparent font-extrabold"
                style={{
                  backgroundImage: 'var(--gradient-accent)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {personal.shortName || personal.name}.
              </span>
            </motion.h1>

            {/* Summary */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.08 }}
              className="mt-6 text-base sm:text-lg lg:text-xl text-[var(--muted)] max-w-xl leading-relaxed font-medium"
            >
              {personal.summary}
            </motion.p>

            {/* Contact Meta Row */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.12 }}
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-sm text-[var(--muted)] font-medium"
            >
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-2 hover:text-[var(--accent)] transition-colors"
              >
                <Mail className="h-4 w-4 text-[var(--accent)] shrink-0" />
                <span>{personal.email}</span>
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[var(--accent)] shrink-0" />
                <span>Tirupati, India</span>
              </span>
            </motion.div>

            {/* Outlined Pill Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.16 }}
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-bold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shadow-xs"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-bold text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shadow-xs"
              >
                <LinkedinIcon className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            </motion.div>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
            >
              <a href="#projects" className="btn-primary">
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#contact" className="btn-secondary">
                <span>Get In Touch</span>
              </a>
            </motion.div>
          </div>

          {/* RIGHT: Floating Portrait with Status Pill */}
          <div className="order-2 flex justify-center items-center lg:col-span-5 relative">
            <div className="relative w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[380px] mx-auto">
              <FloatingPortrait />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
