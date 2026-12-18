import type { ReactNode } from 'react';

/** Headline broken into masked lines. Each line can be animated up from its mask. */
export function Lines({ lines, className = '' }: { lines: ReactNode[]; className?: string }) {
  return (
    <span className={className}>
      {lines.map((l, i) => (
        <span className="line-mask" key={i}><span data-line>{l}</span></span>
      ))}
    </span>
  );
}
