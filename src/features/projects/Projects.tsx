import { useState } from 'react';
import { Code2, Github } from 'lucide-react';
import { ExternalLink, SectionHeading } from '../../shared/ui';
import { profile } from '../../shared/profile';
import { projects } from './data';
import { ProjectCard } from './ProjectCard';
import type { ProjectCategory } from './types';

const filters: readonly { value: ProjectCategory | 'all'; label: string }[] = [
  {value:'all',label:'Todos'},{value:'web',label:'Web'},{value:'mobile',label:'Móvil'},{value:'backend',label:'Backend'},
];
export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | 'all'>('all');
  const shown = projects.filter(project => filter === 'all' || project.category === filter);
  return (
    <section id="proyectos" className="section shell border-t border-border">
      <SectionHeading number="01" label="PROYECTOS DESTACADOS" title="La teoría, puesta en práctica">Problemas concretos, decisiones técnicas y aprendizajes. Cada proyecto es una oportunidad de construir mejor.</SectionHeading>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-5 border-b border-border pb-5">
        <div className="flex gap-1" role="group" aria-label="Filtrar proyectos">{filters.map(item => (
          <button key={item.value} aria-pressed={filter === item.value} onClick={() => setFilter(item.value)} className={`rounded-md border px-3 py-2 font-mono text-[10px] ${filter === item.value ? 'border-accent/30 bg-accent/10 text-accent' : 'border-transparent text-muted hover:text-ink'}`}>
            {item.label}{item.value === 'all' && <span className="ml-2 opacity-60">{String(projects.length).padStart(2,'0')}</span>}
          </button>
        ))}</div>
        <ExternalLink href={profile.github} className="font-mono text-[10px] text-muted">Explorar GitHub</ExternalLink>
      </div>
      <div aria-live="polite">{shown.length ? (
        <div className="grid gap-6 md:grid-cols-2">{shown.map((project, index) => <ProjectCard project={project} index={index} key={project.id}/>)}</div>
      ) : (
        <div className="flex flex-col items-start gap-6 rounded-xl border border-dashed border-border bg-surface/50 p-7 sm:flex-row sm:items-center sm:p-10">
          <div className="grid size-14 shrink-0 place-items-center rounded-lg border border-accent/20 bg-accent/5 text-accent"><Code2 aria-hidden size={25}/></div>
          <div className="flex-1"><p className="mb-2 font-mono text-[10px] text-accent">{filter === 'all' ? 'SELECCIÓN EN PREPARACIÓN' : `CATEGORÍA: ${filter.toUpperCase()}`}</p><h3 className="text-lg font-medium">El código es el mejor punto de partida.</h3><p className="mt-2 max-w-lg text-xs leading-6 text-muted">{filter === 'all' ? 'Estoy preparando esta selección de proyectos. Mientras tanto, puedes explorar mis repositorios en GitHub.' : 'Todavía no hay proyectos publicados en esta categoría.'}</p></div>
          <ExternalLink href={profile.github} className="secondary-button text-xs"><Github size={16} aria-hidden/>Ver GitHub</ExternalLink>
        </div>
      )}</div>
    </section>
  );
}
