import { useState } from 'react';
import { Check, Copy, TerminalSquare } from 'lucide-react';
import { profile } from '../../shared/profile';

const command = '~/portfolio $ status: building software with clean architecture';
export function Terminal() {
  const [message, setMessage] = useState('');
  async function copy() {
    try { await navigator.clipboard.writeText(command); setMessage('Copiado'); }
    catch { setMessage('No se pudo copiar. Selecciona el texto para copiarlo.'); }
  }
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-2xl shadow-black/20">
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <div className="flex gap-1.5" aria-hidden>{['bg-[#f85149]', 'bg-[#d29922]', 'bg-accent'].map(color => <span className={`size-2 rounded-full ${color}`} key={color}/>)}</div>
        <span className="flex items-center gap-2 font-mono text-[10px] text-muted"><TerminalSquare size={12}/>gabriel — zsh</span>
        <button onClick={() => { void copy(); }} aria-label="Copiar estado de terminal" className="text-muted hover:text-accent">{message === 'Copiado' ? <Check size={14}/> : <Copy size={14}/>}</button>
      </div>
      <div className="space-y-6 p-5 font-mono text-[11px] leading-7 sm:p-7 sm:text-xs">
        <p><span className="text-accent">~/portfolio</span><span className="text-muted"> $ </span>whoami</p>
        <div className="border-l-2 border-accent/40 pl-4">
          <p className="text-base text-ink">{profile.name}</p><p className="text-muted">Full-Stack Developer Junior</p>
          <p className="mt-2 text-accent">React · Node.js · Supabase</p>
        </div>
        <div><p><span className="text-accent">~/portfolio</span><span className="text-muted"> $ </span>status</p><p className="mt-2 text-muted">building software with<br/><span className="text-ink">clean architecture</span></p></div>
        <div className="space-y-1 text-muted"><p><span className="mr-3 text-accent">✓</span>bases lógicas firmes</p><p><span className="mr-3 text-accent">✓</span>código tipado y modular</p><p><span className="mr-3 text-accent">↗</span>aprendizaje continuo</p></div>
        <p aria-hidden><span className="text-accent">~/portfolio</span><span className="text-muted"> $ </span><span className="inline-block h-4 w-2 translate-y-0.5 bg-accent/80"/></p>
        <p className="sr-only" role="status">{message}</p>
      </div>
      <div className="flex justify-between border-t border-border bg-canvas/40 px-5 py-2.5 font-mono text-[9px] text-muted"><span className="text-accent">⎇ main</span><span>curiosity: always on</span></div>
    </div>
  );
}
