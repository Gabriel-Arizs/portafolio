import { ArrowDownRight, ArrowUpRight, Github } from 'lucide-react';
import { profile } from '../../shared/profile';

export function Hero() {
  return (
    <section id="inicio" className="hero shell">
      <div className="hero-index" aria-hidden="true"><span>GA / 26</span><span>PORTAFOLIO<br/>DE DESARROLLO</span></div>
      <div className="hero-main">
        <div className="hero-copy">
          <div className="availability"><span className="availability-dot"/> DISPONIBLE PARA OPORTUNIDADES JUNIOR</div>
          <p className="hero-intro">Hola, soy {profile.name}. Desarrollador de software.</p>
          <h1>Ideas que<br/><em>se vuelven</em><br/><span>software.</span></h1>
          <p className="hero-description">Creo experiencias web y móviles, desde la interfaz hasta la lógica que las hace funcionar. Trabajo con React, Node.js y datos; aprendo construyendo proyectos reales.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#proyectos">Explorar proyectos <ArrowDownRight size={18} aria-hidden/></a>
            <a className="hero-link" href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={17} aria-hidden/> GitHub <ArrowUpRight size={15} aria-hidden/><span className="sr-only"> (abre en otra pestaña)</span></a>
          </div>
        </div>
        <div className="hero-art" aria-label="Composición gráfica de código, interfaz y módulos">
          <div className="art-orbit art-orbit-one"/><div className="art-orbit art-orbit-two"/>
          <div className="art-cross art-cross-one">+</div><div className="art-cross art-cross-two">+</div>
          <div className="art-window">
            <div className="art-window-bar"><span><i/><i/><i/></span><b>workspace / gabriel</b><span>↗</span></div>
            <div className="art-window-body">
              <div className="art-gutter">01<br/>02<br/>03<br/>04<br/>05<br/>06<br/>07<br/>08</div>
              <div className="art-code">
                <div><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</div>
                <div className="indent"><span className="code-muted">name:</span> <span className="code-yellow">'Gabriel Ariza'</span>,</div>
                <div className="indent"><span className="code-muted">focus:</span> <span className="code-yellow">'full-stack'</span>,</div>
                <div className="indent"><span className="code-muted">tools:</span> [<span className="code-yellow">'React'</span>, <span className="code-yellow">'Node'</span>],</div>
                <div className="indent"><span className="code-muted">method:</span> <span className="code-blue">buildAndLearn</span>()</div>
                <div>{'}'}</div>
                <div className="art-code-comment">// En constante evolución</div>
                <div><span className="code-purple">export default</span> developer<span className="art-cursor">_</span></div>
              </div>
            </div>
            <div className="art-status"><span>● main</span><span>TypeScript · React</span></div>
          </div>
          <div className="art-note"><span>01 / 02</span><strong>Construir.<br/>Probar.<br/>Mejorar.</strong><span>↘</span></div>
          <div className="art-caption">DISEÑO + LÓGICA <span>—</span> CARACAS, VENEZUELA</div>
        </div>
      </div>
      <div className="hero-bottom"><span>DESLIZA PARA EXPLORAR</span><ArrowDownRight size={18} aria-hidden/><span>DISPONIBLE · REMOTO / HÍBRIDO</span></div>
    </section>
  );
}
