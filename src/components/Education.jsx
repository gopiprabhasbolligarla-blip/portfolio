import React from 'react';
import { portfolioData } from '../data/portfolio';
import SectionReveal from './SectionReveal';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      className="relative py-20 sm:py-24 lg:py-28 bg-[var(--bg)] transition-colors duration-200"
    >
      <div className="container-custom relative z-10">
        <SectionReveal className="w-full">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="fluid-h2 font-heading font-extrabold text-[var(--text)]">
              My <span className="text-[var(--accent)]">Education</span>
            </h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="card-depth rounded-3xl bg-[var(--bg-alt)] p-7 sm:p-9 hover:border-[var(--accent)]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-20 rounded-2xl bg-white border border-[var(--border)] p-1.5 flex items-center justify-center shrink-0 shadow-xs overflow-hidden">
                    <img
                      src="/mbu-logo.png"
                      alt="Mohan Babu University logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[var(--text)]">
                      {education.degree}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-[var(--muted)] mt-1">
                      {education.school}, {education.location}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 shrink-0">
                  <span className="inline-flex items-center rounded-full bg-[var(--accent-soft)] border border-[var(--border)] px-3.5 py-1 text-xs font-bold text-[var(--accent)]">
                    {education.period}
                  </span>
                  {education.cgpa && (
                    <span className="inline-flex items-center rounded-full bg-[var(--surface)] border border-[var(--border)] px-3.5 py-1 text-xs font-bold text-[var(--text)]">
                      CGPA: {education.cgpa}
                    </span>
                  )}
                </div>
              </div>

              {education.coursework && education.coursework.length > 0 && (
                <div className="mt-6 pt-5 border-t border-[var(--border)] flex flex-wrap gap-2">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="inline-flex items-center rounded-full bg-[var(--surface)] border border-[var(--border)] px-3 py-1 text-xs font-semibold text-[var(--muted)]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
