// src/app/layout.js
import Link from 'next/link';
import './globals.css';

// Metadatos SEO globales
export const metadata = {
  title: {
    default: 'VerdeVivo | Guía Botánica de Interior y Exterior',
    template: '%s | VerdeVivo',
  },
  description:
    'Descubre fichas de plantas de interior y exterior, consejos de riego, luz y cuidados prácticos.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-stone-50 text-stone-800 flex flex-col">
        {/* Navegación principal con <Link> para transición cliente sin recarga */}
        <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/90 backdrop-blur">
          <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <Link
              href="/"
              className="flex items-center gap-2 text-xl font-bold text-emerald-800"
            >
              <span>🌿</span>
              <span>Verde que te quiero verde</span>
            </Link>

            <div className="flex items-center gap-6 text-sm font-medium text-stone-600">
              <Link href="/" className="hover:text-emerald-700 transition-colors">
                Inicio
              </Link>
              <Link href="/plantas" className="hover:text-emerald-700 transition-colors">
                Catálogo
              </Link>
              <Link href="/cuidados" className="hover:text-emerald-700 transition-colors">
                Guía de Cuidados
              </Link>
              <a
                href="/api/plantas"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
              >
                API JSON
              </a>
            </div>
          </nav>
        </header>

        {/* Contenido dinámico de cada ruta */}
        <div className="flex-1">{children}</div>

        {/* Footer sencillo */}
        <footer className="border-t border-stone-200 bg-white py-6 text-center text-xs text-stone-500">
          VerdeVivo · Proyecto Next.js 16 (App Router) · U-tad
        </footer>
      </body>
    </html>
  );
}