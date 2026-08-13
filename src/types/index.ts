/**
 * types/index.ts — Tipos compartidos del proyecto TinyCare.
 * Centraliza las definiciones para mantener consistencia tipográfica.
 */

/* ── Button ────────────────────────────────────────────────────────── */

/** Variantes visuales del botón */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

/** Tamaños disponibles del botón */
export type ButtonSize = 'sm' | 'md' | 'lg';

/** Props del componente Button (extiende atributos nativos de <button>) */
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Estilo visual del botón */
  variant?: ButtonVariant;
  /** Tamaño del botón */
  size?: ButtonSize;
  /** Contenido del botón */
  children: React.ReactNode;
  /** Ícono opcional a la izquierda */
  iconLeft?: React.ReactNode;
  /** Ícono opcional a la derecha */
  iconRight?: React.ReactNode;
  /** Renderiza como enlace visualmente, usando <a> internamente */
  href?: string;
}

/* ── Navigation ────────────────────────────────────────────────────── */

/** Elemento del menú de navegación */
export interface NavLinkItem {
  label: string;
  path: string;
}

/* ── Features / Cards ──────────────────────────────────────────────── */

/** Tarjeta de característica en la sección Features */
export interface FeatureCard {
  /** Número de orden (e.g. "01") */
  number: string;
  /** Ícono SVG como string o ReactNode */
  icon: React.ReactNode;
  /** Título de la característica */
  title: string;
  /** Descripción breve */
  description: string;
}

/** Tarjeta del Bento grid */
export interface BentoCard {
  title: string;
  description: string;
  /** Clases extra para posicionar en el grid (span cols/rows) */
  className?: string;
  /** Contenido visual opcional (ícono, stat, etc.) */
  visual?: React.ReactNode;
}
