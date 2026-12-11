import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

export function Badge({ children }: { children: ReactNode }) {
  return <span className="rounded border border-border bg-canvas/60 px-2.5 py-1.5 font-mono text-[10px] leading-relaxed text-muted">{children}</span>;
}

interface ExternalLinkProps { href: string; children: ReactNode; className?: string }
export function ExternalLink({ href, children, className = '' }: ExternalLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 hover:text-accent ${className}`}>
      {children}<ArrowUpRight aria-hidden size={15}/>
      <span className="sr-only"> (abre en otra pestaña)</span>
    </a>
  );
}

interface HeadingProps { number: string; label: string; title: string; children?: ReactNode }
export function SectionHeading({ number, label, title, children }: HeadingProps) {
  return (
    <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div>
        <p className="eyebrow"><span className="text-accent">{number} /</span>{label}</p>
        <h2 className="section-title">{title}<span className="text-accent">.</span></h2>
      </div>
      {children && <p className="max-w-sm text-sm leading-7 text-muted">{children}</p>}
    </div>
  );
}
