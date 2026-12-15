// src/app/cuidados/page.js

import CalculadoraRiego from '@/components/CalculadoraRiego';

export const metadata = {
  title: 'Guía de Cuidados',
  description: 'Aprende las reglas básicas de riego, luz y sustrato para tus plantas.',
};

const PILARES = [
  {
    titulo: '1. La regla del dedo en el sustrato',
    icono: '💧',
    texto:
      'Mueren más plantas por exceso de agua que por sequía. Antes de regar, introduce un dedo unos 3 cm en la tierra: si notas humedad, espera un par de días más.',
  },
  {
    titulo: '2. Luz indirecta vs. Sol directo',
    icono: '🌤️',
    texto:
      'Las plantas tropicales de interior crecen bajo las copas de los árboles: necesitan mucha claridad, pero los rayos directos a través del cristal pueden quemar sus hojas.',
  },
  {
    titulo: '3. Drenaje obligatorio',
    icono: '🪴',
    texto:
      'Asegúrate de que todas tus macetas tengan agujeros en la base. El agua estancada en el fondo pudre las raíces y atrae hongos.',
  },
];

export default function CuidadosPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12 space-y-12">
      <section>
        <h1 className="text-3xl font-extrabold text-stone-900">
          Guía esencial de cuidados
        </h1>
        <p className="mt-2 max-w-2xl text-stone-600">
          Tres principios sencillos para mantener tus plantas sanas durante todo el año.
        </p>
      </section>

      {/* Pilares estáticos renderizados en servidor */}
      <section className="grid gap-6 md:grid-cols-3">
        {PILARES.map((pilar) => (
          <article
            key={pilar.titulo}
            className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
          >
            <div className="text-3xl">{pilar.icono}</div>
            <h2 className="mt-4 text-lg font-bold text-stone-900">{pilar.titulo}</h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{pilar.texto}</p>
          </article>
        ))}
      </section>

      <CalculadoraRiego />
    </main>
  );
}