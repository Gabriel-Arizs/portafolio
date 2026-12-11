import { useEffect } from 'react';
import { Header } from '../features/navigation/Header';
import { Hero } from '../features/hero/Hero';
import { Projects } from '../features/projects/Projects';
import { Stack } from '../features/stack/Stack';
import { Mindset } from '../features/mindset/Mindset';
import { Contact } from '../features/contact/Contact';

export function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const pages = [...document.querySelectorAll<HTMLElement>('[data-page]')];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('page-visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -35px 0px' });
    for (const page of pages) {
      if (page.getBoundingClientRect().top < window.innerHeight * 0.85) {
        page.classList.add('page-visible');
      } else {
        page.classList.add('page-prep');
        observer.observe(page);
      }
    }
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <a className="fixed -top-20 left-5 z-50 rounded bg-accent px-4 py-3 text-sm text-canvas focus:top-4" href="#contenido">Saltar al contenido</a>
      <Header/>
      <main id="contenido"><Hero/><Projects/><Stack/><Mindset/></main>
      <Contact/>
    </>
  );
}
