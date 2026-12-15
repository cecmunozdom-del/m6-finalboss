// src/app/plantas/[slug]/error.js
'use client';

import Link from 'next/link';

export default function ErrorFichaPlanta({ error, reset }) {
  return (
    <div className="rounded-3xl border border-red-200 bg-red-50 p-10 text-center">
      <div className="text-4xl">⚠️</div>
      <h2 className="mt-3 text-xl font-bold text-red-900">
        Algo falló al cargar la ficha botánica
      </h2>
      <p className="mt-2 text-sm text-red-700">{error.message}</p>

      <div className="mt-6 flex justify-center gap-4">
        <button
          onClick={() => reset()}
          className="rounded-xl bg-red-700 px-5 py-2 text-sm font-semibold text-white hover:bg-red-800"
        >
          Reintentar
        </button>
        <Link
          href="/plantas"
          className="rounded-xl border border-red-300 bg-white px-5 py-2 text-sm font-semibold text-red-800 hover:bg-red-100"
        >
          Ir al catálogo
        </Link>
      </div>
    </div>
  );
}