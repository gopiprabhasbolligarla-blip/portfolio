import React from 'react';
import { portfolioData } from '../data/portfolio';
import SectionReveal from './SectionReveal';
import Certificates from './Certificates';

export default function Experience() {
  const { experience } = portfolioData;

  if (!experience || experience.length === 0) {
    return null;
  }

  return (
    <section
      id="experience"
      className="relative py-20 sm:py-24 lg:py-28 bg-[var(--bg-alt)] border-y border-[var(--border)] transition-colors duration-200"
    >
      <div className="container-custom relative z-10">
        <SectionReveal className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="fluid-h2 font-heading font-extrabold text-[var(--text)]">
            Academic <span className="text-[var(--accent)]">Experience</span>
          </h2>
        </SectionReveal>

        {/* Centered Vertical Timeline on Desktop, Left-Rail on Mobile */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Line */}
          <div
            className="absolute left-4 lg:left-1/2 top-2 bottom-2 w-[2px] -translate-x-1/2 bg-[var(--border)]"
            aria-hidden="true"
          />

          <div className="space-y-10 lg:space-y-12">
            {experience.map((entry, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={entry.id}
                  className={`relative flex flex-col lg:flex-row items-start ${
                    isLeft ? 'lg:justify-start' : 'lg:justify-end'
                  } pl-11 lg:pl-0`}
                >
                  {/* Timeline Dot */}
                  <div
                    className="absolute left-4 lg:left-1/2 top-7 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[var(--accent-solid)] ring-4 ring-[var(--bg-alt)] z-10"
                    aria-hidden="true"
                  />

                  {/* Card */}
                  <div className="card-depth w-full lg:w-[46%] rounded-3xl p-6 sm:p-7 hover:border-[var(--accent)]">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-bold text-[var(--accent)]">
                        {entry.dates}
                      </span>
                      {entry.location && (
                        <span className="text-xs font-medium text-[var(--muted)]">
                          {entry.location}
                        </span>
                      )}
                    </div>

                    <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[var(--text)] mt-2">
                      {entry.role}
                    </h3>

                    <p className="text-sm font-semibold text-[var(--accent)] mt-0.5">
                      {entry.organization}
                    </p>

                    {entry.points && entry.points.length > 0 && (
                      <ul className="mt-4 space-y-2 text-sm sm:text-base text-[var(--muted)] leading-relaxed list-disc pl-5">
                        {entry.points.map((point, pIdx) => (
                          <li key={pIdx}>{point}</li>
                        ))}
                      </ul>
                    )}

                    {entry.tech && entry.tech.length > 0 && (
                      <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap gap-2">
                        {entry.tech.map((t) => (
                          <span
                            key={t}
                            className="inline-flex items-center rounded-full bg-[var(--surface-2)] border border-[var(--border)] px-2.5 py-0.5 text-xs font-semibold text-[var(--muted)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certificates Subsection inside Experience */}
        <Certificates />
      </div>
    </section>
  );
}
