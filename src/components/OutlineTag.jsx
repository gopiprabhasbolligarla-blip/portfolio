import React from 'react';

/**
 * Single neutral tag style used everywhere:
 * small rounded rectangle, 1px --border, --muted text hover to --text, no dots, no per-category colors.
 */
export default function OutlineTag({ text, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-xs font-normal text-[var(--muted)] hover:text-[var(--text)] transition-colors cursor-default ${className}`}
    >
      {text}
    </span>
  );
}
