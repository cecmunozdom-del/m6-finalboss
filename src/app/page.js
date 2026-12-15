// src/app/page.js
import Link from 'next/link';
import { getPlantas } from '@/lib/plantas';

export default function HomePage() {
  // Data fetching directo en Server Component
  const destacadas = getPlantas().slice(0, 3);

  return (
    <main className="mx-auto max-w-5xl px-6 py-12 space-y-16">
      {/* Hero principal */}
      <section className="rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 p-8 md:p-14 text-white shadow-lg">
        <span className="inline-block rounded-full bg-emerald-700/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-100">
          Guía Botánica Interactiva
        </span>
        <h1 className="mt-4 text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
          Cuida tus plantas sin adivinar qué necesitan.
        </h1>
        <p className="mt-4 max-w-2xl text-emerald-100 text-base md:text-lg">
          Explora nuestra colección de especies de interior y exterior, consulta sus
          necesidades exactas de luz y riego, y amplía el catálogo comunitario.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/plantas"
            className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-emerald-900 shadow hover:bg-emerald-50 transition"
          >
            Explorar catálogo completo
          </Link>
          <Link
            href="/cuidados"
            className="rounded-xl border border-emerald-400/50 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800/50 transition"
          >
            Calculadora de riego y guía
          </Link>
        </div>
      </section>

      {/* Accesos rápidos por categoría */}
      <section className="grid gap-6 md:grid-cols-2">
        <Link
          href="/plantas?tipo=interior"
          className="group rounded-2xl border border-stone-200 bg-white p-6 shadow-sm hover:border-emerald-400 transition"
        >
          <div className="text-3xl">🪴</div>
          <h2 className="mt-3 text-xl font-bold text-stone-900 group-hover:text-emerald-700">
            Plantas de Interior →
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            Especies tropicales y resistentes pensadas para salones, escritorios y rincones luminosos.
          </p>
        </Link>

        <Link
          href="/plantas?tipo=exterior"
          className="group rounded-2xl border border-stone-200 bg-white p-6 shadow-sm hover:border-emerald-400 transition"
        >
          <div className="text-3xl">☀️</div>
          <h2 className="mt-3 text-xl font-bold text-stone-900 group-hover:text-emerald-700">
            Plantas de Exterior →
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            Aromáticas, trepadoras y arbustos que aman el sol directo de balcones y terrazas.
          </p>
        </Link>
      </section>

      {/* Selección destacada */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-stone-900">Especies destacadas</h2>
          <Link href="/plantas" className="text-sm font-semibold text-emerald-700 hover:underline">
            Ver todas →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {destacadas.map((planta) => (
            <article
              key={planta.slug}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
            >
              <div>
                <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 capitalize">
                  {planta.tipo}
                </span>
                <h3 className="mt-3 text-lg font-bold text-stone-900">{planta.nombre}</h3>
                <p className="text-xs italic text-stone-500">{planta.nombreCientifico}</p>
                <p className="mt-3 text-sm text-stone-600 line-clamp-3">{planta.descripcion}</p>
              </div>

              <Link
                href={`/plantas/${planta.slug}`}
                className="mt-6 inline-block text-sm font-semibold text-emerald-700 hover:text-emerald-900"
              >
                Ver ficha de cuidados →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}