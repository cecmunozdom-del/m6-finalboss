// src/app/plantas/[slug]/page.js
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPlantaPorSlug } from '@/lib/plantas';
import BotonEliminarPlanta from '@/components/BotonEliminarPlanta';

// SEO dinámico: cambia el título de la pestaña según la planta
export async function generateMetadata({ params }) {
  const { slug } = await params; // En Next.js 16 params es una Promise
  const planta = getPlantaPorSlug(slug);

  if (!planta) {
    return {
      title: 'Planta no encontrada',
    };
  }

  return {
    title: `${planta.nombre} (${planta.nombreCientifico})`,
    description: planta.descripcion,
  };
}

// Server Component de la ruta dinámica /plantas/[slug]
export default async function FichaPlantaPage({ params, searchParams }) {
  const { slug } = await params;
  const { error } = await searchParams;

  // Simulamos un fallo controlado si entras a ?error=true (genial para demostrar error.js en la defensa)
  if (error === 'true') {
    throw new Error('Error simulado al cargar los datos botánicos de esta planta.');
  }

  const planta = getPlantaPorSlug(slug);

  // Si no existe en nuestro almacén, disparamos el not-found.js (HTTP 404)
  if (!planta) {
    notFound();
  }

  return (
    <article className="space-y-8">
      {/* Navegación de vuelta */}
      <div className="flex items-center justify-between">
        <Link
          href="/plantas"
          className="text-sm font-semibold text-emerald-700 hover:underline"
        >
          ← Volver al catálogo
        </Link>

        {/* Enlace sutil para probar el error boundary en la defensa */}
        <Link
          href={`/plantas/${planta.slug}?error=true`}
          className="text-xs text-stone-400 hover:text-red-500"
        >
          Simular fallo de carga
        </Link>
      </div>

      {/* Cabecera de la ficha */}
      <div className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
              planta.tipo === 'interior'
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-amber-100 text-amber-800'
            }`}
          >
            {planta.tipo}
          </span>
          <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
            Dificultad: {planta.dificultad}
          </span>
        </div>

        <h1 className="mt-4 text-3xl md:text-4xl font-extrabold text-stone-900">
          {planta.nombre}
        </h1>
        <p className="mt-1 text-base italic text-stone-500">{planta.nombreCientifico}</p>

        <p className="mt-6 text-base leading-relaxed text-stone-700">{planta.descripcion}</p>

        {/* Tarjetas de luz y riego */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-sky-50/70 border border-sky-100 p-5">
            <h2 className="text-sm font-bold text-sky-900">💧 Frecuencia de riego</h2>
            <p className="mt-2 text-sm text-sky-800">{planta.riego}</p>
          </div>

          <div className="rounded-2xl bg-amber-50/70 border border-amber-100 p-5">
            <h2 className="text-sm font-bold text-amber-900">☀️ Necesidad de luz</h2>
            <p className="mt-2 text-sm text-amber-800">{planta.luz}</p>
          </div>
        </div>

        {/* Lista de consejos prácticos */}
        <div className="mt-8 border-t border-stone-100 pt-6">
          <h2 className="text-lg font-bold text-stone-900">Consejos clave de cuidado</h2>
          <ul className="mt-4 space-y-2.5">
            {planta.consejos.map((consejo, index) => (
              <li key={index} className="flex items-start gap-3 text-sm text-stone-700">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-800">
                  ✓
                </span>
                <span>{consejo}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 border-t border-stone-100 pt-6 flex justify-end">
            <BotonEliminarPlanta slug={planta.slug} nombre={planta.nombre} />
        </div>


      </div>
    </article>
  );
}