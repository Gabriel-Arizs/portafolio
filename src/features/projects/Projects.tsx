import { ArrowUpRight } from 'lucide-react';
import { projects } from './data';
import { ProjectCard } from './ProjectCard';

export function Projects() {
  return (
    <section id="proyectos" className="projects-section book-page" data-page>
      <div className="shell">
        <div className="section-heading">
          <p className="section-kicker"><span>01</span> / PROYECTOS SELECCIONADOS</p>
          <div className="section-heading-row"><h2>Trabajo en <em>progreso.</em></h2><p>Dos productos que estoy desarrollando. Muestro el enfoque técnico y el estado actual con claridad.</p></div>
        </div>
        <div className="project-list">{projects.map((project, index) => <ProjectCard project={project} index={index} key={project.id}/>)}</div>
        <a className="project-more" href="https://github.com/Gabriel-Arizs" target="_blank" rel="noopener noreferrer">Explorar mi actividad en GitHub <ArrowUpRight size={17} aria-hidden/><span className="sr-only"> (abre en otra pestaña)</span></a>
      </div>
    </section>
  );
}
