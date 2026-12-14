# nahuelfb.com · Nahuel Fernandez Beschtedt

Portfolio personal: Full Stack Developer con foco en backend.

**Stack:** Astro · TypeScript · Tailwind CSS v4

## Por qué Astro (y sin React)

Es un sitio de contenido estático, así que elegí la herramienta que mejor encaja:

- **0 KB de JavaScript** enviado al navegador: todo se renderiza a HTML en el build.
- **Sin islas de React.** No hay interactividad que las justifique; agregar el runtime solo para anclas y links sería peso sin beneficio. Si aparece algo realmente interactivo, se suma con `npx astro add react`.
- **Componentes `.astro` tipados**, con sintaxis tipo JSX y props en TypeScript.
- **Fuentes self-hosted** con Fontsource (sin requests a Google Fonts).

Mis proyectos en React / Node están en la sección de proyectos y en [GitHub](https://github.com/lnahuelfb).

## Estructura

```
src/
├── data/site.ts        # Todo el contenido del sitio (textos, links, proyectos, stack)
├── layouts/Base.astro  # <head>, SEO, Open Graph y skip link
├── components/         # Una sección por componente
├── pages/index.astro   # Composición de la página
└── styles/global.css   # Tokens de diseño (@theme) y estilos base
```

Para cambiar textos o datos, se edita solamente `src/data/site.ts`.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # astro check + build estático en dist/
npm run preview
```

## Pendientes antes de publicar

Los campos en `null` de `src/data/site.ts` (marcados con `TODO`) se ocultan o muestran un recuadro de reemplazo hasta completarse, y el build los lista por consola:

- [ ] CV en PDF dentro de `public/` (`profile.cvUrl`)
- [ ] Capturas de los proyectos en `src/assets/` (`projects[].image`)
- [ ] Un resultado concreto en la experiencia de TI Negocios

## Historial

Hasta diciembre de 2026 este repo tenía el sitio B2B en Next.js, que se muda a `services.nahuelfb.com`. Ese código quedó en la rama [`nextjs-legacy`](https://github.com/lnahuelfb/portfolio/tree/nextjs-legacy).
