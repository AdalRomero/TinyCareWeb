/**
 * Button.tsx — Componente de botón reutilizable para TinyCare.
 *
 * Diseño: 4 variantes visuales × 3 tamaños, con animaciones de
 * transición Tailwind (hover:scale, active:scale, shadow transitions).
 *
 * Decisión: Se extiende ButtonHTMLAttributes para heredar todos los
 * atributos nativos sin re-declararlos (onClick, disabled, type, etc.)
 */

import type { ButtonProps, ButtonVariant, ButtonSize } from '../../types/index.ts';
import { cn } from '../../utils/cn.ts';

/* ── Mapas de estilos por variante y tamaño ────────────────────────── */

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'bg-accent text-white',
    'hover:bg-accent-dark hover:shadow-glow-accent',
    'focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
  ].join(' '),

  secondary: [
    'bg-primary text-white',
    'hover:bg-primary-dark hover:shadow-glow-primary',
    'focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
  ].join(' '),

  outline: [
    'bg-transparent border-2 border-accent text-accent',
    'hover:bg-accent hover:text-white',
    'focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
  ].join(' '),

  ghost: [
    'bg-transparent text-text-base',
    'hover:bg-accent-light hover:text-accent-dark',
    'focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
  ].join(' '),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-3 text-base gap-2',
  lg: 'px-8 py-4 text-lg gap-2.5',
};

/* ── Componente ────────────────────────────────────────────────────── */

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  iconLeft,
  iconRight,
  href,
  className,
  disabled,
  ...rest
}: ButtonProps) {
  const baseClasses = cn(
    // Estructura base
    'inline-flex items-center justify-center',
    'font-heading font-bold',
    'rounded-button',
    'cursor-pointer select-none',
    // Animaciones — transición fluida en hover y active
    'transition-all duration-300 ease-out',
    'hover:scale-105 active:scale-95',
    'hover:shadow-lg',
    // Deshabilitado
    disabled && 'opacity-50 pointer-events-none',
    // Variante y tamaño
    variantStyles[variant],
    sizeStyles[size],
    // Clases externas
    className,
  );

  /** Si se pasa href, renderiza como <a> con apariencia de botón */
  if (href) {
    return (
      <a href={href} className={baseClasses}>
        {iconLeft && <span className="shrink-0">{iconLeft}</span>}
        {children}
        {iconRight && <span className="shrink-0">{iconRight}</span>}
      </a>
    );
  }

  return (
    <button
      className={baseClasses}
      disabled={disabled}
      {...rest}
    >
      {iconLeft && <span className="shrink-0">{iconLeft}</span>}
      {children}
      {iconRight && <span className="shrink-0">{iconRight}</span>}
    </button>
  );
}
