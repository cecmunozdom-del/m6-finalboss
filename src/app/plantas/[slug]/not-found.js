// src/app/plantas/[slug]/not-found.js
import Link from 'next/link';

export default function PlantaNoEncontrada() {
  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-12 text-center shadow-sm">
      <div className="text-5xl">🥀</div>
      <h2 className="mt-4 text-2xl font-bold text-stone-900">
        Esta planta no está en nuestro invernadero
      </h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-stone-600">
        La especie que buscas no existe o ha sido eliminada del catálogo.
      </p>
      <Link
        href="/plantas"
        className="mt-6 inline-block rounded-xl bg-emerald-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
      >
        Volver al catálogo
      </Link>
    </div>
  );
}