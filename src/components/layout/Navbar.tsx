/**
 * Navbar.tsx — Barra de navegación principal de TinyCare.
 * 
 * Navegación limpia con scroll a las 3 secciones informativas principales.
 */

import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import Button from '../ui/Button.tsx';

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '#prenda' },
  { label: 'Sensores', href: '#sensores' },
  { label: 'Modelos 3D', href: '#modelos-3d' },
  { label: 'Contacto', href: '#contacto' },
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
            src="/assets/images/Logo.png"
            alt="Logo TinyCare"
            className="w-full h-full object-contain"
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
          <a
            key={item.label}
            href={item.href}
            className="text-base font-semibold text-text-muted hover:text-accent transition-colors duration-200"
          >
            {item.label}
          </a>
        ))}
      </div>

      {/* ── CTA Buttons — Desktop ─────────────────────────────── */}
      <div className="hidden md:flex items-center gap-3">
        <a href="#contacto">
          <Button variant="secondary" size="sm">
            Darnos tu Opinión
          </Button>
        </a>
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
          <a
            key={item.label}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className="text-lg font-semibold text-text-muted hover:text-accent transition-colors duration-200"
          >
            {item.label}
          </a>
        ))}
        <div className="flex gap-3 mt-2">
          <a href="#contacto" onClick={() => setMobileOpen(false)}>
            <Button variant="secondary" size="sm">Darnos tu Opinión</Button>
          </a>
        </div>
      </div>
    </nav>
  );
}
