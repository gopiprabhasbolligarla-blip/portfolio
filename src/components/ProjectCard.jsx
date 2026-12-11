import React, { useState } from 'react';
import { GithubIcon } from './Icons';
import { ExternalLink, FolderGit2 } from 'lucide-react';

export function FeaturedProjectCard({ project }) {
  const examples = project.examples || [];
  const [activeExampleIdx, setActiveExampleIdx] = useState(0);
  const currentExample = examples[activeExampleIdx];

  return (
    <div className="card-depth max-w-5xl rounded-3xl bg-[var(--bg-alt)] p-6 sm:p-9 hover:border-[var(--accent)]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* LEFT: Interactive Visual Example Preview */}
        {examples.length > 0 && (
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-neutral-950 aspect-[4/3] flex items-center justify-center">
              <img
                src={currentExample.image}
                alt={`${project.title} - ${currentExample.label}`}
                className="w-full h-full object-contain"
              />
            </div>

            {currentExample.caption && (
              <p className="text-xs font-medium text-[var(--muted)] text-center">
                {currentExample.caption}
              </p>
            )}

            {examples.length > 1 && (
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                {examples.map((ex, idx) => {
                  const isActive = idx === activeExampleIdx;
                  return (
                    <button
                      key={ex.id || ex.label}
                      type="button"
                      onClick={() => setActiveExampleIdx(idx)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[var(--accent-solid)] text-white shadow-xs'
                          : 'bg-[var(--surface)] text-[var(--muted)] border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--text)]'
                      }`}
                    >
                      {ex.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* RIGHT: Title, 3-Point Explanation, Tech Pills & GitHub Code Button */}
        <div className={examples.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="h-11 w-11 rounded-2xl bg-[var(--accent-soft)] border border-[var(--border)] flex items-center justify-center text-[var(--accent)] shrink-0">
                <FolderGit2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="fluid-card-title font-heading font-extrabold text-[var(--text)]">
                  {project.title}
                </h3>
                {project.subtitle && (
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] mt-0.5">
                    {project.subtitle}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-solid)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-[var(--accent-solid-hover)] transition-colors shadow-xs"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>Code</span>
                </a>
              )}

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {project.points && project.points.length > 0 ? (
            <ul className="mt-5 space-y-2.5 text-sm sm:text-base text-[var(--muted)] leading-relaxed list-disc pl-5">
              {project.points.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          ) : (
            project.story && (
              <p className="mt-5 text-base text-[var(--muted)] leading-relaxed">
                {project.story}
              </p>
            )
          )}

          <div className="mt-6 pt-5 border-t border-[var(--border)] flex flex-wrap items-center gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center rounded-full bg-[var(--surface)] border border-[var(--border)] px-3 py-1 text-xs font-semibold text-[var(--muted)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CompactProjectRow({ project }) {
  return <FeaturedProjectCard project={project} />;
}
