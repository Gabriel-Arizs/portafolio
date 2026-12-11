import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { profile } from '../../shared/profile';
import { ExternalLink } from '../../shared/ui';

export function Contact() {
  return (
    <footer id="contacto" data-page className="book-page border-t border-border bg-surface/40"><div className="shell py-14">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
        <div><p className="eyebrow"><span className="text-accent">04 /</span>CONTACTO</p><h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Una buena conversación empieza con un <span className="text-accent">hola.</span></h2><p className="mt-3 text-sm leading-7 text-muted">¿Un equipo donde aprender y aportar? Me encantará conocerte.</p></div>
        <div className="flex shrink-0 flex-wrap gap-5 text-xs text-muted"><ExternalLink href={profile.github}><Github aria-hidden size={17}/>GitHub</ExternalLink><ExternalLink href={profile.linkedin}><Linkedin aria-hidden size={17}/>LinkedIn</ExternalLink>{profile.email && <a className="inline-flex items-center gap-2 hover:text-accent" href={`mailto:${profile.email}`}><Mail aria-hidden size={17}/>Correo</a>}</div>
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-6 font-mono text-[10px] text-muted"><p>© {new Date().getFullYear()} {profile.name} <span className="px-1 text-accent">/</span> Hecho con intención.</p><a className="flex items-center gap-2 hover:text-accent" href="#inicio">Volver arriba<ArrowUp aria-hidden size={13}/></a></div>
    </div></footer>
  );
}
