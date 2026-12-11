import type { Project } from './types';

// Proyectos en desarrollo. Añadir enlaces de código cuando los repositorios sean públicos.
export const projects: readonly Project[] = [
  {
    id: 'acredium',
    title: 'Acredium',
    category: 'web',
    description: 'Plataforma de gestión académica y deportiva para instituciones universitarias. Es mi proyecto de tesis y sigue en desarrollo.',
    approach: 'Aplicación full-stack con interfaz React y API en Express; autenticación y datos relacionales en MySQL.',
    technologies: ['React', 'TypeScript', 'Express', 'MySQL'],
  },
  {
    id: 'titanfit',
    title: 'TitanFit',
    category: 'mobile',
    description: 'Ecosistema de fitness y nutrición para móvil, web y administración. Sus módulos todavía están en desarrollo.',
    approach: 'Monorepo con aplicación React Native/Expo, backend NestJS y servicios de datos con Supabase.',
    technologies: ['React Native', 'Expo', 'NestJS', 'Supabase'],
  },
];
