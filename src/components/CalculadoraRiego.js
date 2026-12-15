// src/components/CalculadoraRiego.js
'use client';

import { useState } from 'react';

export default function CalculadoraRiego() {
  const [tipo, setTipo] = useState('tropical');
  const [estacion, setEstacion] = useState('verano');
  const [luz, setLuz] = useState('media');

  // Cálculo sencillo de frecuencia recomendada en días
  let diasBase = 7;
  if (tipo === 'suculenta') diasBase = 15;
  if (tipo === 'aromatica') diasBase = 4;

  if (estacion === 'invierno') diasBase = Math.round(diasBase * 1.5);
  if (luz === 'alta') diasBase = Math.max(2, diasBase - 2);

  return (
    <section className="rounded-3xl border border-emerald-200 bg-white p-8 shadow-sm">
      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
        Herramienta interactiva (Client Component)
      </span>
      <h2 className="mt-3 text-2xl font-bold text-stone-900">
        Calculadora rápida de frecuencia de riego
      </h2>
      <p className="mt-1 text-sm text-stone-600">
        Ajusta las condiciones de tu planta para obtener una referencia orientativa.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div>
          <label className="block text-xs font-bold text-stone-700">Tipo de planta</label>
          <select
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2.5 text-sm"
          >
            <option value="tropical">Tropical de interior (Monstera, Ficus...)</option>
            <option value="suculenta">Suculenta / Lengua de suegra</option>
            <option value="aromatica">Aromática de exterior (Lavanda, Jazmín...)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-700">Estación del año</label>
          <select
            value={estacion}
            onChange={(e) => setEstacion(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2.5 text-sm"
          >
            <option value="verano">Primavera / Verano</option>
            <option value="invierno">Otoño / Invierno</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-stone-700">Exposición solar</label>
          <select
            value={luz}
            onChange={(e) => setLuz(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2.5 text-sm"
          >
            <option value="baja">Sombra / Interior poco luminoso</option>
            <option value="media">Luz indirecta brillante</option>
            <option value="alta">Sol directo varias horas</option>
          </select>
        </div>
      </div>

      <div className="mt-6 rounded-2xl bg-emerald-900 p-5 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <span className="text-sm text-emerald-100">Frecuencia recomendada:</span>
        <span className="text-xl font-extrabold">
          Regar aproximadamente cada {diasBase} días
        </span>
      </div>
    </section>
  );
}