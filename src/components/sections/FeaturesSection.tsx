/**
 * FeaturesSection.tsx — Sección de características destacadas.
 *
 * Diseño: Título + subtítulo de sección, grid de 3 tarjetas con
 * ícono SVG, hover con elevación y transición de sombra.
 * Contenido basado en los servicios del Explore original.
 */

import type { FeatureCard } from '../../types/index.ts';

/** SVG icons inline — evita dependencias externas de íconos */
const HeartPulseIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M3 12h4l3-9 4 18 3-9h4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ShirtIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M20.38 3.46L16 2a4 4 0 01-8 0L3.62 3.46a2 2 0 00-1.34 2.23l.58 3.47a1 1 0 00.99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 002-2V10h2.15a1 1 0 00.99-.84l.58-3.47a2 2 0 00-1.34-2.23z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const FEATURES: FeatureCard[] = [
  {
    number: '01',
    icon: <HeartPulseIcon />,
    title: 'Monitoreo Inteligente',
    description:
      'Con nuestro sistema de monitoreo inteligente conocemos el estado de tu bebé en todo momento: ritmo cardíaco, oxigenación y calidad del sueño.',
  },
  {
    number: '02',
    icon: <ShirtIcon />,
    title: 'Fabricación Textil',
    description:
      'Creamos las prendas más cómodas y de calce perfecto para tu bebé, con materiales biocompatibles, lavables e hipoalergénicos.',
  },
  {
    number: '03',
    icon: <ShieldCheckIcon />,
    title: 'Seguridad Familiar',
    description:
      'Reportes diarios, monitoreo constante y alertas preparadas para que tu bebé esté seguro y tú tranquilo.',
  },
];

export default function FeaturesSection() {
  return (
    <section id="servicios" className="py-20 lg:py-28">
      {/* ── Encabezado ────────────────────────────────────────── */}
      <div className="text-center mb-16 max-w-2xl mx-auto px-4">
        <span className="text-sm font-bold text-accent tracking-wider uppercase mb-3 block">
          Qué hacemos
        </span>
        <h2 className="text-3xl lg:text-4xl font-bold text-text-base mb-4 font-heading">
          Tecnología que protege lo que más amas
        </h2>
        <p className="text-text-muted text-base lg:text-lg leading-relaxed">
          TinyCare combina tecnología wearable y una app intuitiva para
          acompañar a los padres primerizos en el cuidado diario del bebé.
        </p>
      </div>

      {/* ── Grid de tarjetas ──────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 px-4 lg:px-8">
        {FEATURES.map((feature) => (
          <div
            key={feature.number}
            className="
              group relative
              bg-surface rounded-[var(--radius-card)]
              p-8 lg:p-10
              border border-secondary/30
              shadow-card
              transition-all duration-500 ease-out
              hover:shadow-card-hover hover:-translate-y-2
              hover:border-accent/30
            "
          >
            {/* Número decorativo */}
            <span className="absolute top-6 right-6 text-5xl font-bold text-secondary/40 font-heading select-none">
              {feature.number}
            </span>

            {/* Ícono */}
            <div
              className="
                w-14 h-14 rounded-2xl
                bg-accent-light text-accent
                flex items-center justify-center
                mb-6
                transition-all duration-300
                group-hover:bg-accent group-hover:text-white
                group-hover:shadow-glow-accent
              "
            >
              {feature.icon}
            </div>

            {/* Contenido */}
            <h3 className="text-xl font-bold text-text-base mb-3 font-heading">
              {feature.title}
            </h3>
            <p className="text-text-muted text-sm leading-relaxed">
              {feature.description}
            </p>

            {/* Link sutil */}
            <span
              className="
                inline-flex items-center gap-1.5
                mt-6 text-sm font-semibold text-accent
                opacity-0 translate-y-2
                group-hover:opacity-100 group-hover:translate-y-0
                transition-all duration-300
                cursor-pointer
              "
            >
              Saber más
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
