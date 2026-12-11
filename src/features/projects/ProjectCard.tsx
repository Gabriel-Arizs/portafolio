import { Code2, Github, Globe } from 'lucide-react';
import { Badge, ExternalLink } from '../../shared/ui';
import type { Project } from './types';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-accent/50">
      <div className="flex h-36 items-center justify-between border-b border-border bg-canvas/40 px-7 font-mono text-xs text-muted"><span>{String(index + 1).padStart(2, '0')}</span><Code2 aria-hidden className="text-accent/70 group-hover:text-accent" size={40} strokeWidth={1}/><span>{project.category}</span></div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-xl font-medium tracking-tight">{project.title}</h3><span className="rounded border border-accent/30 px-2 py-1 font-mono text-[10px] text-accent">EN DESARROLLO</span></div>
        <p className="mt-3 text-sm leading-7 text-muted">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">{project.technologies.map(technology => <Badge key={technology}>{technology}</Badge>)}</div>
        <div className="mb-7 mt-6"><p className="mb-2 font-mono text-[10px] text-accent">ENFOQUE TÉCNICO</p><p className="text-xs leading-6 text-muted">{project.approach}</p></div>
        {(project.github || project.demo) && <div className="mt-auto flex flex-wrap gap-6 border-t border-border pt-5 text-xs">{project.github && <ExternalLink href={project.github}><Github size={15} aria-hidden/>Código</ExternalLink>}{project.demo && <ExternalLink href={project.demo}><Globe size={15} aria-hidden/>Live demo</ExternalLink>}</div>}
      </div>
    </article>
  );
}

