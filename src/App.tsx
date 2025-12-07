// Tarttaria - Página principal (Next.js + Tailwind CSS)
// ✅ Versión corregida (tipada para TypeScript)
// Instrucciones rápidas:
// 1) Si usas TypeScript: coloca este archivo en `pages/index.tsx` y asegúrate de tener @types/react instalados.
// 2) Si usas JavaScript: coloca en `pages/index.jsx`. En ese caso puedes ignorar los tipos o convertirlos a JSDoc.
// 3) Pon tu logo en `public/logo.png` o cambia el `src` del <img>.

import type { JSX, ReactNode } from 'react';

// ---------------------- CONFIGURACIÓN (edita aquí) ----------------------
const shop = {
  name: 'Tarttaria',
  tagline: 'Postrería artesanal',
  addressText: 'Tu dirección aquí, Ciudad, Estado',
  addressForMap: 'Tu direccion aqui, Ciudad, Pais',
  socials: {
    instagram: 'https://instagram.com/tuusuario',
    facebook: 'https://facebook.com/tuusuario',
    whatsapp: 'https://wa.me/521XXXXXXXXXX'
  }
};

const MENU = [
  { id: 1, title: 'Salted Caramel', desc: 'Bizcocho sedoso con crema de queso', price: '$87' },
  { id: 2, title: 'Matcha', desc: 'Base crujiente y relleno cremoso', price: '$93' },
  { id: 3, title: 'Dark Chocolate Chips', desc: 'Hojaldre artesanal con almíbar', price: '$87' },
  { id: 4, title: 'Lotus Biscoff Blondie', desc: 'Intenso y húmedo, porción individual', price: '$94' }
];

// ---------------------- COMPONENTE ----------------------
export default function Home(): JSX.Element {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-amber-50 text-gray-900">

      {/* HEADER */}
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/logo.png" alt="Tarttaria logo" className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md" />
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">{shop.name}</h1>
            <p className="text-sm text-gray-600">{shop.tagline}</p>
          </div>
        </div>

        <nav className="hidden md:flex gap-6 items-center text-sm">
          <a href="#menu" className="hover:text-pink-600">Menú</a>
          <a href="#conocenos" className="hover:text-pink-600">Conócenos</a>
          <a href="#ubicacion" className="hover:text-pink-600">Ubicación</a>
          <a href="#contacto" className="bg-pink-600 text-white px-3 py-2 rounded-lg shadow hover:opacity-90">Haz tu pedido</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 transition-all duration-500">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Tartas hechas con cariño
            <span className="text-pink-600"> y receta artesanal</span>
          </h2>
          <p className="mt-4 text-gray-700 max-w-lg">En {shop.name} combinamos ingredientes de primera y técnicas tradicionales para crear postres que cuentan historias.</p>

          <div className="mt-6 flex gap-3">
            <a href="#menu" className="px-5 py-3 bg-pink-600 text-white rounded-xl shadow-lg hover:opacity-95">Ver menú</a>
            <a href="#contacto" className="px-5 py-3 border border-pink-600 text-pink-600 rounded-xl hover:bg-pink-50">Contacto</a>
          </div>

          <div className="mt-6 flex items-center gap-3 text-sm text-gray-600">
            <span>Síguenos:</span>
            <SocialIcon href={shop.socials.instagram} label="Instagram">{instagramSvg()}</SocialIcon>
            <SocialIcon href={shop.socials.facebook} label="Facebook">{facebookSvg()}</SocialIcon>
            <SocialIcon href={shop.socials.whatsapp} label="WhatsApp">{whatsappSvg()}</SocialIcon>
          </div>
        </div>

        <div className="flex-1">
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-white">
            <img src="/hero.jpg" alt="Postres Tarttaria" className="w-full h-80 object-cover" />
          </div>
        </div>
      </section>

      {/* MENÚ */}
      <section id="menu" className="max-w-6xl mx-auto px-6 py-10">
        <h3 className="text-3xl font-bold mb-6">Nuestro menú</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MENU.map(item => (
            <article key={item.id} className="bg-white rounded-2xl p-5 shadow hover:shadow-lg transition">
              <div className="h-36 bg-pink-50 rounded-xl flex items-center justify-center mb-4">
                <span className="text-pink-400 text-lg">Imagen</span>
              </div>
              <h4 className="font-semibold">{item.title}</h4>
              <p className="text-sm text-gray-600 mt-2">{item.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-bold">{item.price}</span>
                <a href="#contacto" className="text-sm bg-pink-100 text-pink-700 px-3 py-1 rounded-lg">Pedir</a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONÓCENOS */}
      <section id="conocenos" className="max-w-6xl mx-auto px-6 py-10">
        <div className="bg-gradient-to-r from-white to-pink-50 rounded-2xl p-8 shadow-lg flex flex-col md:flex-row gap-6 items-center">
          <div className="flex-1">
            <h3 className="text-2xl font-bold">Conócenos</h3>
            <p className="mt-3 text-gray-700">Somos una postrería artesanal enfocada en recetas caseras, productos hechos con ingredientes de calidad y opciones personalizadas para tus celebraciones.</p>
          </div>
        </div>
      </section>

      {/* UBICACIÓN */}
      <section id="ubicacion" className="max-w-6xl mx-auto px-6 py-10">
        <h3 className="text-3xl font-bold mb-6">Ubicación</h3>
        <iframe
          title="Mapa Tarttaria"
          src={`https://www.google.com/maps?q=${encodeURIComponent(shop.addressForMap)}&output=embed`}
          className="w-full h-64 rounded-xl border-0 shadow"
          allowFullScreen
          loading="lazy"
        />
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="max-w-6xl mx-auto px-6 py-10">
        <h3 className="text-3xl font-bold mb-6">Contacto / Pedidos</h3>
        <div className="bg-white rounded-2xl p-6 shadow">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input placeholder="Nombre" className="p-3 border rounded-lg" />
            <input placeholder="Teléfono / WhatsApp" className="p-3 border rounded-lg" />
            <textarea placeholder="Tu pedido" className="md:col-span-2 p-3 border rounded-lg h-28" />
            <div className="md:col-span-2 flex justify-end">
              <button type="button" className="px-6 py-3 bg-pink-600 text-white rounded-lg">Enviar</button>
            </div>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-10 bg-gradient-to-r from-pink-100 to-yellow-50">
        <div className="max-w-6xl mx-auto p-6 flex items-center justify-between">
          <div className="font-semibold">© {new Date().getFullYear()} {shop.name}</div>
        </div>
      </footer>
    </div>
  );
}

// ------------------------------------------------
// Componentes tipados (evitan `implicitly has an 'any'`)
// ------------------------------------------------
function SocialIcon({ href, children, label }: { href: string; children: ReactNode; label?: string }): JSX.Element {
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label={label} className="w-9 h-9 rounded-full bg-white shadow flex items-center justify-center">
      <span className="w-5 h-5 inline-block">{children}</span>
    </a>
  );
}

function instagramSvg(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="#E1306C" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="3" stroke="#E1306C" strokeWidth="1.5" />
      <circle cx="18" cy="6" r="0.8" fill="#E1306C" />
    </svg>
  );
}

function facebookSvg(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="#1877F2" strokeWidth="1.5" />
      <path d="M15 8h-2c-.6 0-1 .4-1 1v1h3l-.5 3h-2.5v6h-3v-6H8v-3h1.5V9a3 3 0 013-3h2.5v2z" fill="#1877F2" />
    </svg>
  );
}

function whatsappSvg(): JSX.Element {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <circle cx="12" cy="12" r="9" stroke="#25D366" strokeWidth="1.5" />
      <path d="M9.5 9.5c.4-.2 1.1-.3 1.6-.1.6.2 1 1 1.2 1.1.2.1.7 0 1-.1.3-.1.9-.4 1.3-.2.4.2.7.7.7 1.3 0 .6-.1 1-.4 1.4-.4.6-1 1.3-2 2.1-1 0-1.8-.5-2.6-.9-.8-.4-1.6-1.1-2.2-1.8-.6-.7-1.1-1.5-1.2-2.4-.1-.9.2-1.3.6-1.5.4-.2.8-.3 1.2-.1.4.2.8.5 1.1.7z" fill="#25D366" />
    </svg>
  );
}