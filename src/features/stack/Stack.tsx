import { Database, Layers, Terminal } from 'lucide-react';
import { Badge, SectionHeading } from '../../shared/ui';

const groups = [
  { icon: Layers, label: 'Frontend & Mobile', title: 'Interfaces con intención', description: 'Componentes reutilizables y experiencias claras, desde el navegador hasta el móvil.', tools: ['React', 'React Native (Expo)', 'TypeScript', 'Tailwind CSS'] },
  { icon: Database, label: 'Backend & Datos', title: 'Una base que sostiene', description: 'Lógica de negocio, APIs y datos bien organizados para resolver problemas concretos.', tools: ['Node.js', 'Express', 'NestJS', 'Supabase (PostgreSQL)', 'Drizzle ORM'] },
  { icon: Terminal, label: 'Herramientas & Entorno', title: 'Un flujo consciente', description: 'Cambios pequeños, entornos reproducibles y herramientas que acompañan el proceso.', tools: ['Git / GitHub Flow', 'Commits atómicos', 'Docker', 'CLI-first workflows'] },
];
export function Stack() {
  return (
    <section id="stack" className="section border-y border-border bg-surface/35"><div className="shell">
      <SectionHeading number="02" label="CORE STACK & TOOLS" title="Herramientas, no atajos">Mi base de trabajo para desarrollar, experimentar y seguir profundizando, proyecto a proyecto.</SectionHeading>
      <div className="grid gap-5 md:grid-cols-3">{groups.map(({ icon: Icon, ...group }, index) => (
        <article key={group.label} className="flex flex-col rounded-xl border border-border bg-surface p-6">
          <div className="mb-8 flex items-center justify-between"><Icon aria-hidden className="text-accent" size={23} strokeWidth={1.5}/><span className="font-mono text-[10px] text-muted/50">0{index + 1}</span></div>
          <p className="mb-3 font-mono text-[10px] text-accent">{group.label}</p><h3 className="text-lg font-medium tracking-tight">{group.title}</h3>
          <p className="mb-6 mt-3 flex-1 text-xs leading-6 text-muted">{group.description}</p>
          <div className="flex flex-wrap gap-2">{group.tools.map(tool => <Badge key={tool}>{tool}</Badge>)}</div>
        </article>
      ))}</div>
      <p className="mt-6 font-mono text-[10px] leading-5 text-muted"><span className="text-accent">↳</span> Bases sólidas. El aprendizaje sigue abierto.</p>
    </div></section>
  );
}
