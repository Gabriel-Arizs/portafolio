import { ArrowDown, Github } from 'lucide-react';
import { ExternalLink } from '../../shared/ui';
import { profile } from '../../shared/profile';
import { Terminal } from './Terminal';

export function Hero() {
  return (
    <section id="inicio" className="shell grid items-center gap-12 pb-16 pt-32 sm:pb-20 sm:pt-40 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
      <div>
        <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/5 px-3 py-1.5 font-mono text-[10px] text-accent"><span className="size-1.5 rounded-full bg-accent"/>Abierto a oportunidades junior</p>
        <p className="mb-4 font-mono text-xs text-muted">Hola, soy {profile.name} <span className="text-accent">_</span></p>
        <h1 className="text-[clamp(2.5rem,6vw,4rem)] leading-[1.1] font-semibold tracking-[-0.055em]">De la lógica<br/>a una experiencia<br/><span className="text-accent">que funciona.</span></h1>
        <p className="mt-6 font-mono text-xs leading-6 text-ink">Full-Stack Developer Junior <span className="text-muted">| React, Node.js & Supabase</span></p>
        <p className="mt-5 max-w-lg text-sm leading-7 text-muted">Construyo aplicaciones web y móviles con bases firmes, código limpio y curiosidad por cada detalle. Me gusta resolver problemas, entender las herramientas y trabajar desde la terminal con un proceso claro.</p>
        <div className="mt-8 flex flex-wrap items-center gap-6"><a className="primary-button" href="#proyectos">Ver proyectos<ArrowDown size={16} aria-hidden/></a><ExternalLink href={profile.github} className="text-xs text-muted"><Github size={17} aria-hidden/>Mi GitHub</ExternalLink></div>
        <p className="mt-9 font-mono text-[10px] text-muted"><span className="text-accent">//</span> Entender. Construir. Iterar.</p>
      </div>
      <Terminal/>
    </section>
  );
}
