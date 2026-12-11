import { ArrowUpRight, Github, Globe } from 'lucide-react';
import type { Project } from './types';

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isAcredium = project.id === 'acredium';
  return (
    <article className={`project-entry project-entry-${project.id}`}>
      <div className="project-visual" aria-label={isAcredium ? 'Vista conceptual de una plataforma académica' : 'Vista conceptual de una aplicación móvil de fitness'}>
        <div className="project-visual-top"><span>GA / 0{index + 1}</span><span>{isAcredium ? 'PLATAFORMA WEB' : 'APLICACIÓN MÓVIL'} ↗</span></div>
        {isAcredium ? <div className="mock-dashboard-wrap"><div className="mock-dashboard">
          <div className="mock-sidebar"><div className="mock-logo">A<span>.</span></div><span>▦</span><span>◷</span><span>▤</span><span>⚙</span></div>
          <div className="mock-content"><div className="mock-caption">PANEL / RESUMEN ACADÉMICO</div><h4>Organiza lo que<br/>importa.</h4><div className="mock-stats"><div><small>PROGRAMAS</small><strong>12</strong><i/></div><div><small>ESTUDIANTES</small><strong>248</strong><i/></div><div><small>ACTIVIDAD</small><strong>86%</strong><i/></div></div><div className="mock-bars"><span/><span/><span/><span/><span/><span/><span/><span/><span/></div></div>
        </div><div className="mock-float"><span>GESTIÓN ACADÉMICA</span><strong>Todo en<br/>un lugar.</strong><i>↗</i></div></div> : <div className="mock-phone-wrap"><div className="mock-phone"><div className="phone-notch"/><div className="phone-top">TITAN<span>FIT</span><span>◉</span></div><p>Tu ritmo,<br/><strong>tu progreso.</strong></p><div className="phone-ring"><div><strong>68%</strong><small>meta semanal</small></div></div><div className="phone-activity"><span>ACTIVIDAD DE HOY</span><b>↗ +12%</b></div><div className="phone-lines"><i/><i/><i/></div></div><div className="phone-ghost">TF.</div></div>}
        <div className="project-visual-bottom"><span>{isAcredium ? 'EDUCACIÓN + GESTIÓN' : 'FITNESS + NUTRICIÓN'}</span><span>CONCEPTO EN DESARROLLO</span></div>
      </div>
      <div className="project-info">
        <div className="project-info-top"><span>0{index + 1} / {project.category.toUpperCase()}</span><span className="project-status"><i/> EN DESARROLLO</span></div>
        <h3>{project.title}<span>.</span></h3>
        <p className="project-description">{project.description}</p>
        <p className="project-approach">{project.approach}</p>
        <div className="project-tech">{project.technologies.map(technology => <span key={technology}>{technology}</span>)}</div>
        {(project.github || project.demo) && <div className="project-links">{project.github && <a href={project.github} target="_blank" rel="noopener noreferrer"><Github size={16}/> Código <ArrowUpRight size={14}/></a>}{project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer"><Globe size={16}/> Demo <ArrowUpRight size={14}/></a>}</div>}
      </div>
    </article>
  );
}
