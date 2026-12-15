// src/components/BotonEliminarPlanta.js
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function BotonEliminarPlanta({ slug, nombre }) {
  const router = useRouter();
  const [borrando, setBorrando] = useState(false);

  async function manejarBorrado() {
    const confirmado = window.confirm(`¿Seguro que quieres eliminar "${nombre}" del catálogo?`);
    if (!confirmado) return;

    setBorrando(true);

    const res = await fetch(`/api/plantas/${slug}`, {
      method: 'DELETE',
    });

    if (res.ok) {
      // Volvemos al catálogo y refrescamos datos del servidor
      router.push('/plantas');
      router.refresh();
    } else {
      alert('No se pudo eliminar la planta');
      setBorrando(false);
    }
  }

  return (
    <button
      type="button"
      onClick={manejarBorrado}
      disabled={borrando}
      className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50 transition"
    >
      {borrando ? 'Eliminando...' : '🗑️ Eliminar ficha'}
    </button>
  );
}