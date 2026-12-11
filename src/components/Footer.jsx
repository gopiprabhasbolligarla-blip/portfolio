import React from 'react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

export default function Footer() {
  const { personal } = portfolioData;

  return (
    <footer className="bg-[var(--bg)] border-t border-[var(--border)] pt-10 pb-16 sm:pb-10 transition-colors duration-200">
      <div className="container-custom relative z-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
            &copy; 2026 {personal.name}
          </span>

          <div className="flex items-center gap-4 text-[var(--muted)]">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:text-[var(--accent)] transition-colors p-1.5"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:text-[var(--accent)] transition-colors p-1.5"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email"
              className="hover:text-[var(--accent)] transition-colors p-1.5"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
