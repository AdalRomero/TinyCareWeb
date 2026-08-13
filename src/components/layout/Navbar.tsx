/**
 * Navbar.tsx — Barra de navegación principal de TinyCare.
 *
 * Diseño: Sticky con efecto glassmorphism (backdrop-blur + transparencia),
 * menú hamburguesa responsive para mobile, y botones CTA reutilizando <Button />.
 * 100% Tailwind utility classes, sin CSS custom.
 */

import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Button from '../ui/Button.tsx';
import type { NavLinkItem } from '../../types/index.ts';

const NAV_ITEMS: NavLinkItem[] = [
  { label: 'Inicio', path: '/' },
  { label: 'Productos', path: '/productos' },
  { label: 'Contacto', path: '/mensajes' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className="
        sticky top-0 z-50
        flex items-center justify-between
        px-6 py-3.5 lg:px-10
        bg-surface-glass backdrop-blur-xl
        border-b border-secondary/40
        font-heading
        transition-all duration-300
      "
    >
      {/* ── Logo ──────────────────────────────────────────────── */}
      <NavLink to="/" className="flex items-center gap-2.5 group">
        <div
          className="
            w-10 h-10 rounded-xl overflow-hidden
            flex items-center justify-center
            transition-transform duration-300 group-hover:scale-110
          "
        >
          <img
            src="/Logo.svg"
            alt="Logo TinyCare"
            className="w-full h-full object-contain mix-blend-multiply"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.parentElement!.textContent = 'TC';
            }}
          />
        </div>
        <span className="text-xl font-bold text-text-base tracking-tight">
          Tiny<span className="text-primary">Care</span>
        </span>
      </NavLink>

      {/* ── Links — Desktop ───────────────────────────────────── */}
      <div className="hidden md:flex items-center gap-8">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `relative text-base font-semibold transition-colors duration-200 
               ${isActive
                ? 'text-text-base after:absolute after:left-0 after:right-0 after:-bottom-1.5 after:h-[3px] after:rounded-full after:bg-accent'
                : 'text-text-muted hover:text-accent'
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </div>

      {/* ── CTA Buttons — Desktop ─────────────────────────────── */}
      <div className="hidden md:flex items-center gap-3">
        <Button variant="ghost" size="sm">
          Iniciar sesión
        </Button>
        <Button variant="secondary" size="sm">
          Registrarse
        </Button>
      </div>

      {/* ── Hamburguesa — Mobile ──────────────────────────────── */}
      <button
        type="button"
        className="
          md:hidden flex flex-col items-center justify-center
          w-10 h-10 gap-1.5 cursor-pointer
          rounded-lg transition-all duration-300
          hover:bg-accent-light
        "
        onClick={() => setMobileOpen((prev) => !prev)}
        aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
      >
        <span
          className={`block w-5 h-[2px] bg-text-base rounded-full transition-all duration-300 origin-center
            ${mobileOpen ? 'rotate-45 translate-y-[5px]' : ''}`}
        />
        <span
          className={`block w-5 h-[2px] bg-text-base rounded-full transition-all duration-300
            ${mobileOpen ? 'opacity-0 scale-0' : ''}`}
        />
        <span
          className={`block w-5 h-[2px] bg-text-base rounded-full transition-all duration-300 origin-center
            ${mobileOpen ? '-rotate-45 -translate-y-[5px]' : ''}`}
        />
      </button>

      {/* ── Menú Mobile ───────────────────────────────────────── */}
      <div
        className={`
          absolute top-full left-0 right-0
          bg-white/95 backdrop-blur-xl
          border-b border-secondary/30
          shadow-card
          flex flex-col items-center gap-4
          py-6 px-6
          md:hidden
          transition-all duration-300 ease-out
          ${mobileOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-4 pointer-events-none'
          }
        `}
      >
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            end={item.path === '/'}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `text-lg font-semibold transition-colors duration-200
               ${isActive ? 'text-accent' : 'text-text-muted hover:text-accent'}`
            }
          >
            {item.label}
          </NavLink>
        ))}
        <div className="flex gap-3 mt-2">
          <Button variant="ghost" size="sm">Iniciar sesión</Button>
          <Button variant="secondary" size="sm">Registrarse</Button>
        </div>
      </div>
    </nav>
  );
}
