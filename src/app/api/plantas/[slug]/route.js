// src/app/api/plantas/[slug]/route.js
import { NextResponse } from 'next/server';
import { getPlantaPorSlug, eliminarPlanta } from '@/lib/plantas';

// GET /api/plantas/[slug]
export async function GET(request, { params }) {
  // En Next.js 16 params es asíncrono (Promise)
  const { slug } = await params;

  const planta = getPlantaPorSlug(slug);

  if (!planta) {
    return NextResponse.json(
      { error: `No se encontró ninguna planta con el slug "${slug}"` },
      { status: 404 }
    );
  }

  return NextResponse.json(planta, { status: 200 });
}

// DELETE /api/plantas/[slug]
export async function DELETE(request, { params }) {
  const { slug } = await params;

  const borrada = eliminarPlanta(slug);

  if (!borrada) {
    return NextResponse.json(
      { error: `No se puede eliminar: la planta "${slug}" no existe` },
      { status: 404 }
    );
  }

  return NextResponse.json(
    { mensaje: `Planta "${slug}" eliminada correctamente` },
    { status: 200 }
  );
}