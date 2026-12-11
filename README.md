# Gabriel Ariza · Terminal Elegante

React, Vite, TypeScript estricto y Tailwind CSS v4. Fuentes Inter y JetBrains Mono alojadas localmente, subconjunto latino.

## Comandos

```sh
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

## Estructura por funcionalidades

```text
src/
  app/App.tsx
  features/
    navigation/Header.tsx
    hero/{Hero,Terminal}.tsx
    projects/{Projects,ProjectCard}.tsx
    projects/{data,types}.ts
    stack/Stack.tsx
    mindset/Mindset.tsx
    contact/Contact.tsx
  shared/{ui.tsx,profile.ts}
  main.tsx
  styles.css
```

## Personalizar

- Datos y correo: `src/shared/profile.ts`. El correo solo aparece al añadir una dirección real.
- Proyectos: `src/features/projects/data.ts`. Acredium y TitanFit figuran como proyectos en desarrollo.
- Cada proyecto requiere `id`, `title`, `category` (`web`, `mobile`, `backend`), `description`, `approach` y `technologies`. `github` y `demo` son opcionales; solo añadir enlaces públicos verificables.

## Publicación

El repositorio público previsto es `Gabriel-Arizs/portafolio`, con GitHub Pages en `https://gabriel-arizs.github.io/portafolio/`. La configuración de Vite usa `/portafolio/` como ruta base. Publicar `dist/` mediante una acción de GitHub Pages tras cada push a `main`.
- Stack y filosofía se editan dentro de sus respectivas funcionalidades.

El build verifica tipos antes de generar `dist/`. La paleta y fuentes usan `@theme` de Tailwind v4. Incluye menú móvil con cierre mediante Escape, navegación por teclado, enlace de salto, estados vacíos accesibles y respeto a movimiento reducido. La terminal copia su estado sin ejecutar comandos.
