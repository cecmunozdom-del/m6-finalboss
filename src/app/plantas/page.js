// src/app/plantas/page.js
import Link from 'next/link';
import { getPlantas } from '@/lib/plantas';
import FormularioNuevaPlanta from '@/components/FormularioNuevaPlanta';

export const metadata = {
  title: 'Catálogo de Plantas',
  description: 'Listado completo de plantas de interior y exterior.',
};

// En Next.js 16, searchParams es una Promise: hay que hacer await
export default async function CatalogoPage({ searchParams }) {
  const { tipo } = await searchParams;
  const plantas = getPlantas(tipo);

  return (
    <div className="space-y-8">
        <FormularioNuevaPlanta />
      {/* Indicador de filtro activo */}
      <div className="flex items-center justify-between text-sm text-stone-600">
        <p>
          Mostrando <strong>{plantas.length}</strong>{' '}
          {plantas.length === 1 ? 'especie' : 'especies'}
          {tipo ? ` de ${tipo}` : ''}
        </p>
      </div>

      {/* Grid de tarjetas (Server Component) */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {plantas.map((planta) => (
          <article
            key={planta.slug}
            className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 shadow-sm hover:shadow-md transition"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                    planta.tipo === 'interior'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {planta.tipo}
                </span>
                <span className="text-xs font-medium text-stone-500">
                  Dificultad: {planta.dificultad}
                </span>
              </div>

              <h2 className="mt-3 text-xl font-bold text-stone-900">{planta.nombre}</h2>
              <p className="text-xs italic text-stone-500">{planta.nombreCientifico}</p>

              <p className="mt-3 text-sm text-stone-600 line-clamp-3">{planta.descripcion}</p>

              <div className="mt-4 space-y-1 border-t border-stone-100 pt-3 text-xs text-stone-600">
                <p>
                  <strong>💧 Riego:</strong> {planta.riego}
                </p>
                <p>
                  <strong>☀️ Luz:</strong> {planta.luz}
                </p>
              </div>
            </div>

            <Link
              href={`/plantas/${planta.slug}`}
              className="mt-6 block rounded-xl bg-emerald-700 py-2.5 text-center text-sm font-semibold text-white hover:bg-emerald-800 transition"
            >
              Ver ficha completa
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}