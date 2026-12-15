// src/components/FormularioNuevaPlanta.js
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function FormularioNuevaPlanta() {
  const router = useRouter();
  const [abierto, setAbierto] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');

  // Estados del formulario
  const [nombre, setNombre] = useState('');
  const [nombreCientifico, setNombreCientifico] = useState('');
  const [tipo, setTipo] = useState('interior');
  const [dificultad, setDificultad] = useState('Fácil');
  const [riego, setRiego] = useState('');
  const [luz, setLuz] = useState('');
  const [descripcion, setDescripcion] = useState('');

  async function manejarEnvio(e) {
    e.preventDefault();
    setEnviando(true);
    setError('');

    try {
      // Consumimos nuestro propio Route Handler (POST /api/plantas)
      const res = await fetch('/api/plantas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre,
          nombreCientifico,
          tipo,
          dificultad,
          riego,
          luz,
          descripcion,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Error al guardar la planta');
        setEnviando(false);
        return;
      }

      // Limpiamos el formulario, cerramos y refrescamos los Server Components
      setNombre('');
      setNombreCientifico('');
      setRiego('');
      setLuz('');
      setDescripcion('');
      setAbierto(false);
      router.refresh();
    } catch (err) {
      setError('No se pudo conectar con la API');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-emerald-950">
            ¿Conoces una especie que falte en la guía?
          </h2>
          <p className="text-xs text-emerald-800">
            Añádela al catálogo comunitario mediante nuestro endpoint POST /api/plantas.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAbierto(!abierto)}
          className="rounded-xl bg-emerald-700 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-800 transition"
        >
          {abierto ? 'Cerrar formulario' : '+ Añadir nueva planta'}
        </button>
      </div>

      {abierto && (
        <form onSubmit={manejarEnvio} className="mt-6 grid gap-4 border-t border-emerald-200 pt-5 md:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-stone-700">Nombre común *</label>
            <input
              type="text"
              required
              placeholder="Ej: Potos Dorado"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700">Nombre científico</label>
            <input
              type="text"
              placeholder="Ej: Epipremnum aureum"
              value={nombreCientifico}
              onChange={(e) => setNombreCientifico(e.target.value)}
              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700">Ubicación *</label>
            <select
              value={tipo}
              onChange={(e) => setTipo(e.target.value)}
              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
            >
              <option value="interior">Interior</option>
              <option value="exterior">Exterior</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700">Dificultad</label>
            <select
              value={dificultad}
              onChange={(e) => setDificultad(e.target.value)}
              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
            >
              <option value="Fácil">Fácil</option>
              <option value="Media">Media</option>
              <option value="Experto">Experto</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700">Riego *</label>
            <input
              type="text"
              required
              placeholder="Ej: 1 vez por semana"
              value={riego}
              onChange={(e) => setRiego(e.target.value)}
              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700">Luz *</label>
            <input
              type="text"
              required
              placeholder="Ej: Luz indirecta media"
              value={luz}
              onChange={(e) => setLuz(e.target.value)}
              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-stone-700">Descripción breve *</label>
            <textarea
              required
              rows={2}
              placeholder="Cuenta por qué es especial y cómo cuidarla..."
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm"
            />
          </div>

          {error && (
            <p className="md:col-span-2 text-xs font-semibold text-red-600">{error}</p>
          )}

          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              disabled={enviando}
              className="rounded-xl bg-emerald-800 px-6 py-2.5 text-sm font-bold text-white hover:bg-emerald-900 disabled:opacity-50"
            >
              {enviando ? 'Guardando en API...' : 'Guardar planta'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}