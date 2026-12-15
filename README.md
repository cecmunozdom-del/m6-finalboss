# M6 · BOSS FINAL: VERDEVIVO — GUÍA BOTÁNICA
Misión M6 · Boss Final: Next.js («Servidor y cliente, unidos por fin.») — Web Development I.

**URL de producción (Vercel):** [Añadir aquí tu enlace de Vercel cuando lo despliegues]


## Cómo probarlo
La app es una guía botánica full-stack construida con Next.js 16 (App Router) que combina Server Components para mostrar fichas de plantas y Client Components en las partes interactivas, conectada a una API REST propia mediante Route Handlers (/api/plantas y /api/plantas/[slug]).

Para arrancarla en local, abre `http://localhost:3000` en el navegador. Desde la landing page puedes navegar por el catálogo (/plantas), filtrar por plantas de interior o exterior, entrar en la ficha detallada de cada especie (/plantas/[slug]), añadir nuevas plantas o eliminar las existentes contra la API, y probar la calculadora de riego en /cuidados.

SOBRE LA PERSISTENCIA DE DATOS:
Para no depender de una base de datos externa, los datos iniciales y las nuevas plantas creadas se almacenan en memoria del servidor utilizando el patrón globalThis.__plantas. De este modo tanto los Server Components como los Route Handlers comparten exactamente el mismo estado durante la ejecución (si se reinicia el servidor o se redespliega en Vercel, el catálogo vuelve a sus 5 especies iniciales).

COMPROBACIÓN DE ERRORES Y 404:
- Si introduces una ruta de planta que no existe (por ejemplo /plantas/cactus-inventado), el servidor ejecuta notFound() y renderiza la vista personalizada de not-found.js con estado HTTP 404.
- Dentro de cualquier ficha de planta hay un enlace discreto arriba a la derecha («Simular fallo de carga» / ?error=true) que fuerza un error en servidor para comprobar el funcionamiento del límite de errores (error.js) y su botón de reintento.


## Uso de IA
Como ayudante de IA utilicé Gemini en modo consultora para planificar la arquitectura antes de empezar a picar código y para resolver dudas concretas de Next.js 16. Al principio le pedí ayuda para estructurar el proyecto por fases y decidir qué rutas encajaban mejor con la temática de plantas, asegurando que hubiera un layout anidado en /plantas, una ruta dinámica con [slug] y un mini-API propio que tuviera sentido dentro de la aplicación.

Durante el desarrollo, me explicó la diferencia real entre React clásico (CSR) y Next.js, y sobre todo cómo trazar bien la frontera entre Server Components y Client Components: mantener la carga de datos y las vistas estáticas en el servidor por defecto, y empujar 'use client' únicamente a los componentes pequeños que necesitaban estado o eventos (FormularioNuevaPlanta.js, BotonEliminarPlanta.js y CalculadoraRiego.js). También me ayudó a generar los datos iniciales de las 5 especies en src/lib/plantas.js y a maquetar las tarjetas con Tailwind CSS.

A la hora de depurar y revisar detalles técnicos de la versión 16, me recordó que tanto params como searchParams son promesas que requieren await antes de leer sus propiedades, y me explicó por qué error.js debe llevar obligatoriamente 'use client'. También me ayudó a detectar un fallo de rutas al colocar inicialmente la carpeta lib dentro de src/app en lugar de src/lib, lo que provocaba que no resolviera el alias @/lib/plantas.

Algunos ejemplos de prompts:
- *"Cuando se dice que con React el SEO es malo porque no sale nada en el F12, ¿es porque son todo Client Components o por el SSR?"*
- *"Quiero hacer el proyecto sobre plantas de interior y exterior y sus cuidados. ¿Cómo dividimos las rutas y las fases para cumplir la rúbrica sin complicarlo de más?"*
- *"¿Por qué me da error Module not found: Can't resolve '@/lib/plantas' si tengo la carpeta creada dentro de src?"*


## Autopsia
1. Al crear la carpeta lib desde el explorador de VS Code, como src solo contenía app en ese momento, el editor los mostraba agrupados como src\app y acabé creando lib dentro de app por error. Al importar @/lib/plantas en el Route Handler saltaba un Build Error porque el alias @/ apunta a la raíz de src/. Tuve que mover la carpeta un nivel hacia afuera (src/lib/plantas.js) para que Next.js resolviera bien las importaciones y no tener que modificar la jerarquía, lo cual hubiera sido una alternativa dañina al diseño jerárquico de next.

2. En un primer momento dudé sobre cómo compartir el array de plantas entre las páginas del servidor y los endpoints de /api/plantas, ya que en Next.js se empaquetan por separado y un array normal de módulo hacía que las plantas creadas por POST no aparecieran al refrescar /plantas. Siguiendo los apuntes de la unidad, guardé el listado en globalThis.__plantas y combiné las peticiones fetch de cliente con router.refresh() tras crear o borrar una ficha para que los Server Components se actualizaran al instante.
