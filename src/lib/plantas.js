// src/lib/plantas.js

// Datos iniciales para que la web tenga contenido nada más arrancar
const PLANTAS_INICIALES = [
  {
    slug: 'monstera-deliciosa',
    nombre: 'Monstera Deliciosa',
    nombreCientifico: 'Monstera deliciosa',
    tipo: 'interior',
    riego: 'Moderado (1 vez por semana en verano, cada 10-12 días en invierno)',
    luz: 'Luz indirecta brillante; evita el sol directo o quemará sus hojas',
    dificultad: 'Fácil',
    descripcion:
      'Conocida como Costilla de Adán, es la reina indiscutible de las plantas de interior gracias a sus hojas grandes y perforadas.',
    consejos: [
      'Pulveriza sus hojas con agua sin cal si el ambiente está muy seco.',
      'Limpia el polvo de las hojas con un paño húmedo para que haga bien la fotosíntesis.',
      'Colócale un tutor de musgo cuando crezca para guiar sus raíces aéreas.',
    ],
  },
  {
    slug: 'sansevieria',
    nombre: 'Lengua de Suegra',
    nombreCientifico: 'Dracaena trifasciata',
    tipo: 'interior',
    riego: 'Escaso (solo cuando el sustrato esté completamente seco)',
    luz: 'Se adapta a casi todo, desde rincones con poca luz hasta luz brillante',
    dificultad: 'Fácil',
    descripcion:
      'Prácticamente indestructible y purificadora del aire. Ideal para principiantes o personas que viajan mucho.',
    consejos: [
      'El exceso de agua es su único enemigo real: pudre el rizoma rápido.',
      'Usa maceta con buen drenaje y sustrato para cactus o suculentas.',
    ],
  },
  {
    slug: 'lavanda',
    nombre: 'Lavanda',
    nombreCientifico: 'Lavandula angustifolia',
    tipo: 'exterior',
    riego: 'Bajo (riego ligero cuando la tierra lleve varios días seca)',
    luz: 'Sol directo (necesita al menos 6 horas diarias de sol)',
    dificultad: 'Fácil',
    descripcion:
      'Arbusto aromático mediterráneo resistente al calor y a la sequía, perfecto para balcones soleados y jardines.',
    consejos: [
      'Pódala ligeramente después de la floración para que no se vuelva leñosa.',
      'No mojes sus flores al regar para evitar hongos.',
    ],
  },
  {
    slug: 'ficus-lyrata',
    nombre: 'Ficus Lyrata',
    nombreCientifico: 'Ficus lyrata',
    tipo: 'interior',
    riego: 'Regular (cuando los primeros 3-4 cm de tierra estén secos)',
    luz: 'Mucha luz natural indirecta cerca de una ventana',
    dificultad: 'Media',
    descripcion:
      'Famoso por sus enormes hojas en forma de violín. Aporta un toque arquitectónico espectacular a cualquier salón.',
    consejos: [
      'No lo cambies de sitio constantemente: le estresa y tira hojas.',
      'Evita las corrientes de aire frío y la cercanía directa a radiadores.',
    ],
  },
  {
    slug: 'jazmin-comun',
    nombre: 'Jazmín Común',
    nombreCientifico: 'Jasminum officinale',
    tipo: 'exterior',
    riego: 'Frecuente en primavera y verano (mantener humedad sin encharcar)',
    luz: 'Pleno sol o semisombra muy luminosa',
    dificultad: 'Media',
    descripcion:
      'Trepadora clásica de terrazas que regala flores blancas muy aromáticas desde la primavera hasta finales del verano.',
    consejos: [
      'Aporta abono rico en potasio durante la época de floración.',
      'Guía sus tallos sobre una celosía o barandilla.',
    ],
  },
];

// Patrón globalThis, comparte la memoria entre Server Components y Route Handlers
if (!globalThis.__plantas) {
  globalThis.__plantas = [...PLANTAS_INICIALES];
}

// Leer todas las plantas o filtrar por 'interior' / 'exterior'
export function getPlantas(tipo) {
  const lista = globalThis.__plantas;
  if (tipo === 'interior' || tipo === 'exterior') {
    return lista.filter((p) => p.tipo === tipo);
  }
  return lista;
}

// Buscar una planta concreta por su slug
export function getPlantaPorSlug(slug) {
  return globalThis.__plantas.find((p) => p.slug === slug);
}

// Añadir una nueva planta al principio de la lista
export function crearPlanta(nueva) {
  globalThis.__plantas.unshift(nueva);
  return nueva;
}

// Eliminar una planta por su slug (devuelve true si existía y se borró)
export function eliminarPlanta(slug) {
  const longitudInicial = globalThis.__plantas.length;
  globalThis.__plantas = globalThis.__plantas.filter((p) => p.slug !== slug);
  return globalThis.__plantas.length < longitudInicial;
}