import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import SectionReveal from './SectionReveal';

export default function Skills() {
  const { skills } = portfolioData;
  const [activeTab, setActiveTab] = useState('All Skills');

  const categories = ['All Skills', ...skills.rows.map((r) => r.area)];

  const visibleItems = skills.rows.flatMap((row) =>
    activeTab === 'All Skills' || activeTab === row.area
      ? row.items.map((item) => ({ name: item, area: row.area }))
      : []
  );

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-24 lg:py-28 bg-[var(--bg-alt)] border-y border-[var(--border)] transition-colors duration-200"
    >
      <div className="container-custom relative z-10">
        <SectionReveal className="w-full">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="fluid-h2 font-heading font-extrabold text-[var(--text)]">
              Skills &amp; <span className="text-[var(--accent)]">Tools</span>
            </h2>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {categories.map((cat) => {
              const isActive = activeTab === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveTab(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[var(--accent-solid)] text-white shadow-md'
                      : 'bg-[var(--surface)] text-[var(--muted)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--text)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Centered Skill Cards with Smooth Tab Transition */}
          <div className="mt-10 max-w-5xl mx-auto min-h-[172px] flex items-start justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center justify-center gap-3.5"
              >
                {visibleItems.map((skill) => (
                  <div
                    key={`${skill.area}-${skill.name}`}
                    className="card-depth rounded-2xl px-4 py-4 w-[calc(50%-0.5rem)] sm:w-[176px] flex flex-col items-center justify-center text-center min-h-[78px] hover:-translate-y-0.5 hover:border-[var(--accent)]"
                  >
                    <span className="text-sm font-bold tracking-tight text-[var(--text)]">
                      {skill.name}
                    </span>
                    <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                      {skill.area}
                    </span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
