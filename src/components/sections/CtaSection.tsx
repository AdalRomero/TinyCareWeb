/**
 * CtaSection.tsx — Call to Action final antes del footer.
 *
 * Diseño: Sección con fondo gradiente coral→teal,
 * headline fuerte, subtítulo y botón prominente.
 * Decoraciones circulares difuminadas para profundidad visual.
 */

import Button from '../ui/Button.tsx';

export default function CtaSection() {
  return (
    <section
      className="
        relative overflow-hidden
        bg-gradient-to-br from-accent via-accent-dark to-primary-dark
        rounded-[var(--radius-card)]
        px-8 py-20 lg:py-28
        text-center text-white
        mx-4 lg:mx-8
      "
    >
      {/* Decoración */}
      <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-56 h-56 rounded-full bg-primary/10 blur-3xl" />

      {/* Contenido */}
      <div className="relative z-10 max-w-2xl mx-auto">
        <span className="inline-block text-sm font-bold tracking-wider uppercase text-white/60 mb-4">
          Únete a TinyCare
        </span>

        <h2 className="text-3xl lg:text-5xl font-bold mb-5 leading-tight font-heading">
          Protege a tu bebé con la tecnología que merece
        </h2>

        <p className="text-white/80 text-base lg:text-lg leading-relaxed mb-10 max-w-lg mx-auto">
          Monitoreo continuo, alertas inteligentes y la tranquilidad de saber
          que todo está bien — directamente en tu teléfono.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white hover:text-accent-dark"
          >
            Solicitar información
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="text-white/80 hover:text-white hover:bg-white/10"
          >
            Ver demo →
          </Button>
        </div>
      </div>
    </section>
  );
}
