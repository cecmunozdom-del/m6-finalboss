// src/app/plantas/layout.js
import Link from 'next/link';

export default function PlantasLayout({ children }) {
  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      {/* Barra de sección compartida por todo /plantas y /plantas/[slug] */}
      <div className="mb-8 flex flex-col gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Catálogo Botánico</h1>
          <p className="text-sm text-stone-500">
            Filtra por ubicación o entra en cada ficha para ver sus cuidados detallados.
          </p>
        </div>

        {/* Navegación rápida que mantiene este layout montado sin parpadeos */}
        <div className="flex flex-wrap gap-2">
          <Link
            href="/plantas"
            className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
          >
            Todas
          </Link>
          <Link
            href="/plantas?tipo=interior"
            className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
          >
            🪴 Interior
          </Link>
          <Link
            href="/plantas?tipo=exterior"
            className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800 hover:bg-amber-100"
          >
            ☀️ Exterior
          </Link>
        </div>
      </div>

      {/* Aquí se renderiza /plantas/page.js o /plantas/[slug]/page.js */}
      {children}
    </div>
  );
}