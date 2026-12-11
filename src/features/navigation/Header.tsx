import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Code2, Menu, X } from 'lucide-react';

const links = [['Proyectos', '#proyectos'], ['Stack', '#stack'], ['Filosofía', '#filosofia']] as const;
export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function close(event: KeyboardEvent) {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    }
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-border/80 bg-canvas/85 backdrop-blur-xl">
      <div className="shell flex h-20 items-center justify-between gap-4">
        <a href="#inicio" aria-label="Gabriel Ariza, inicio" className="flex items-center gap-3 font-mono text-sm font-medium">
          <Code2 aria-hidden size={22} className="text-accent"/>
          <span>gabriel<span className="text-accent">.dev</span></span>
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-8 text-xs text-muted md:flex">
          {links.map(([label, href]) => <a className="hover:text-ink" key={href} href={href}>{label}</a>)}
        </nav>
        <a href="#contacto" className="ml-auto flex items-center gap-2 rounded-md border border-border px-3 py-2 text-xs hover:border-accent/50 md:ml-0">Hablemos<ArrowUpRight aria-hidden size={14}/></a>
        <button ref={toggle} className="p-1 text-muted md:hidden" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Móvil" className="shell flex flex-col gap-1 border-t border-border py-4 md:hidden">
          {links.map(([label, href]) => <a className="rounded p-3 text-sm text-muted hover:bg-surface hover:text-ink" key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
      )}
    </header>
  );
}
