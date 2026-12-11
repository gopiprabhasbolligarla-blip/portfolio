import React from 'react';
import { portfolioData } from '../data/portfolio';
import SectionReveal from './SectionReveal';

export default function About() {
  const { about } = portfolioData;

  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 lg:py-28 bg-[var(--bg)] transition-colors duration-200"
    >
      <div className="container-custom relative z-10">
        <SectionReveal className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: Narrative Bio & Focus Pills */}
          <div className="lg:col-span-7">
            <h2 className="fluid-h2 font-heading font-extrabold text-[var(--text)]">
              About <span className="text-[var(--accent)]">Me</span>
            </h2>

            <div className="mt-6 space-y-4 fluid-body text-[var(--muted)] max-w-2xl">
              {about.paragraphs.map((p, index) => (
                <p key={index} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {['Java', 'Python', 'MySQL', 'LeetCode DSA'].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full bg-[var(--accent-soft)] border border-[var(--border)] px-3.5 py-1.5 text-xs font-bold text-[var(--accent)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT: Rounded-3xl Quick Facts Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl bg-[var(--bg-alt)] border border-[var(--border)] p-7 sm:p-8 shadow-xs">
              <div
                className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[var(--accent-faint)]"
                aria-hidden="true"
              />
              <div className="relative divide-y divide-[var(--border)]">
                {about.facts.map((item) => (
                  <div key={item.label} className="py-3.5 first:pt-0 last:pb-0 flex flex-col gap-0.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                      {item.label}
                    </span>
                    <span className="text-base font-bold text-[var(--text)]">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
