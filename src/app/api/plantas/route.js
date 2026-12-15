// src/app/api/plantas/route.js
import { NextResponse } from 'next/server';
import { getPlantas, getPlantaPorSlug, crearPlanta } from '@/lib/plantas';

// GET /api/plantas (opcionalmente ?tipo=interior o ?tipo=exterior)
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const tipo = searchParams.get('tipo');

  const plantas = getPlantas(tipo);
  return NextResponse.json(plantas, { status: 200 });
}

// POST /api/plantas
export async function POST(request) {
  try {
    const body = await request.json();

    // Validación básica de campos obligatorios
    if (!body.nombre || !body.tipo || !body.riego || !body.luz || !body.descripcion) {
      return NextResponse.json(
        { error: 'Faltan campos obligatorios (nombre, tipo, riego, luz, descripcion)' },
        { status: 400 }
      );
    }

    // Generar un slug amigable para la URL a partir del nombre
    const slugBase = body.nombre
      .toLowerCase()
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // quita tildes
      .replace(/[^a-z0-9]+/g, '-')     // cambia espacios/símbolos por guiones
      .replace(/^-|-$/g, '');          // quita guiones al inicio o final

    // Evitamos duplicados añadiendo un sufijo corto si ya existe ese slug
    const slug = getPlantaPorSlug(slugBase)
      ? `${slugBase}-${Date.now().toString().slice(-4)}`
      : slugBase;

    const nuevaPlanta = {
      slug,
      nombre: body.nombre.trim(),
      nombreCientifico: body.nombreCientifico?.trim() || 'Especie sin clasificar',
      tipo: body.tipo === 'exterior' ? 'exterior' : 'interior',
      riego: body.riego.trim(),
      luz: body.luz.trim(),
      dificultad: ['Fácil', 'Media', 'Experto'].includes(body.dificultad)
        ? body.dificultad
        : 'Fácil',
      descripcion: body.descripcion.trim(),
      consejos: Array.isArray(body.consejos) && body.consejos.length > 0
        ? body.consejos
        : ['Vigila la humedad del sustrato antes de volver a regar.'],
    };

    const creada = crearPlanta(nuevaPlanta);

    // 201 Created: código HTTP estándar cuando se crea un recurso nuevo
    return NextResponse.json(creada, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'El cuerpo de la petición no es un JSON válido' },
      { status: 400 }
    );
  }
}