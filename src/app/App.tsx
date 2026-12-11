import { Header } from '../features/navigation/Header';
import { Hero } from '../features/hero/Hero';
import { Projects } from '../features/projects/Projects';
import { Stack } from '../features/stack/Stack';
import { Mindset } from '../features/mindset/Mindset';
import { Contact } from '../features/contact/Contact';

export function App() {
  return (
    <>
      <a className="fixed -top-20 left-5 z-50 rounded bg-accent px-4 py-3 text-sm text-canvas focus:top-4" href="#contenido">Saltar al contenido</a>
      <Header/>
      <main id="contenido"><Hero/><Projects/><Stack/><Mindset/></main>
      <Contact/>
    </>
  );
}
