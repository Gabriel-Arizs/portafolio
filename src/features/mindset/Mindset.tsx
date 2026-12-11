import { Braces, FileCode2, GitCommitHorizontal, Sprout } from 'lucide-react';

const principles = [
  {icon: FileCode2, title:'Especificar antes de construir', text:'Specs-Driven Development: aclarar el problema, definir el alcance y convertirlo en pasos verificables.'},
  {icon: Braces, title:'Tipar y dividir con intención', text:'Responsabilidades claras, tipos explícitos y módulos pequeños que se puedan entender y extender.'},
  {icon: GitCommitHorizontal, title:'Avanzar en cambios pequeños', text:'Commits atómicos y GitHub Flow para mantener un historial legible y revisar cada decisión.'},
  {icon: Sprout, title:'Aprender construyendo', text:'Experimentar con arquitectura real, investigar lo que no entiendo y mejorar a partir de los resultados.'},
];
export function Mindset() {
  return (
    <section id="filosofia" data-page className="section book-page shell grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
      <div><p className="eyebrow"><span className="text-accent">03 /</span>ENGINEERING MINDSET</p><h2 className="section-title">Entender el porqué.<br/>Cuidar el cómo<span className="text-accent">.</span></h2><p className="mt-6 text-sm leading-7 text-muted">Me gusta definir el problema, construir una solución y mejorarla con lo que aprendo en el proceso.</p><div className="mindset-art" aria-hidden="true"><div className="mindset-art-path"/><span className="mindset-art-dot dot-one">01</span><span className="mindset-art-dot dot-two">02</span><span className="mindset-art-dot dot-three">03</span><strong>idea <span>→</span> código <span>→</span> producto</strong></div></div>
      <div className="grid gap-7 sm:grid-cols-2">{principles.map(({icon: Icon,title,text}) => <article key={title}><Icon aria-hidden className="mb-4 text-accent" size={21} strokeWidth={1.5}/><h3 className="mb-2 text-sm font-medium">{title}</h3><p className="text-xs leading-6 text-muted">{text}</p></article>)}</div>
    </section>
  );
}
