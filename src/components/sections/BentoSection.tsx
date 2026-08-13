/**
 * BentoSection.tsx — Grid estilo Bento con info de sensores y certificaciones.
 *
 * Diseño: Layout asimétrico con cards de distintos tamaños,
 * efecto glassmorphism sutil, tags de parámetros monitoreados,
 * y certificaciones con check marks.
 */

export default function BentoSection() {
  return (
    <section className="py-16 lg:py-24 px-4 lg:px-8">

      {/* ── Encabezado ────────────────────────────────────────── */}
      <div className="text-center mb-14 max-w-2xl mx-auto">
        <span className="text-sm font-bold text-primary tracking-wider uppercase mb-3 block">
          Tecnología
        </span>
        <h2 className="text-3xl lg:text-4xl font-bold text-text-base font-heading">
          Sensores de grado médico, comodidad de hogar
        </h2>
      </div>

      {/* ── Bento Grid ────────────────────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 lg:gap-6 max-w-6xl mx-auto">

        {/* Card 1: Monitoreo inteligente — ocupa 3 columnas */}
        <div
          className="
            md:col-span-3
            bg-gradient-to-br from-accent/10 via-surface to-accent-light/30
            rounded-[var(--radius-card)]
            p-8 lg:p-10
            border border-accent/10
            transition-all duration-500
            hover:shadow-card-hover hover:border-accent/25
          "
        >
          <h3 className="text-xl lg:text-2xl font-bold text-text-base mb-3 font-heading">
            Monitoreo inteligente
          </h3>
          <p className="text-text-muted text-sm lg:text-base leading-relaxed max-w-xl">
            Sensores biomédicos no invasivos (MAX30102, MLX90614, MPU6050 y
            banda piezoeléctrica) integrados en una prenda cómoda, que
            transmiten los datos en tiempo real vía Bluetooth a la app de
            los padres.
          </p>
        </div>

        {/* Card 2: Certificaciones — 1 columna */}
        <div
          className="
            bg-surface rounded-[var(--radius-card)]
            p-6 lg:p-8
            border border-secondary/30
            flex flex-col gap-4
            transition-all duration-500
            hover:shadow-card-hover hover:border-primary/20
          "
        >
          <span className="text-sm font-bold text-text-base font-heading">
            Cumplimiento normativo
          </span>
          {[
            'Clase II COFEPRIS',
            'NOM-241-SSA1-2021',
            'ISO 13485:2016',
          ].map((cert) => (
            <div
              key={cert}
              className="flex items-center gap-2.5 text-sm text-text-muted"
            >
              <span className="w-5 h-5 rounded-full bg-accent text-white text-xs flex items-center justify-center flex-shrink-0">
                ✓
              </span>
              {cert}
            </div>
          ))}
        </div>

        {/* Card 3: Parámetros + Impacto — 3 columnas */}
        <div
          className="
            md:col-span-3
            bg-surface rounded-[var(--radius-card)]
            p-8 lg:p-10
            border border-secondary/30
            transition-all duration-500
            hover:shadow-card-hover hover:border-accent/20
          "
        >
          <span className="text-sm text-text-muted font-medium block mb-4">
            Monitorea en tiempo real los parámetros clave de la salud del bebé
          </span>

          {/* Tags */}
          <div className="flex flex-wrap gap-3 mb-6">
            {['Oxigenación', 'Ritmo cardíaco', 'Calidad del sueño'].map((tag) => (
              <span
                key={tag}
                className="
                  px-4 py-2 rounded-full
                  bg-accent-light text-accent
                  text-sm font-semibold
                  transition-all duration-300
                  hover:bg-accent hover:text-white
                  cursor-default
                "
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Dato de impacto */}
          <div className="bg-primary-light/40 rounded-xl p-4 border border-primary/10">
            <p className="text-sm text-text-muted leading-relaxed">
              En México se estiman{' '}
              <strong className="text-text-base font-bold">245 casos al año</strong>{' '}
              de muerte de cuna, ligados a factores prevenibles con monitoreo oportuno.
            </p>
          </div>
        </div>

        {/* Card 4: Material — 1/2 columna */}
        <div
          className="
            bg-gradient-to-b from-surface to-accent-light/20
            rounded-[var(--radius-card)]
            p-6 flex flex-col items-center justify-center
            text-center gap-2
            border border-secondary/30
            transition-all duration-500
            hover:shadow-card-hover hover:-translate-y-1
          "
        >
          <span className="text-2xl">🧵</span>
          <span className="text-lg font-bold text-text-base font-heading">
            TPU / Silicona
          </span>
          <span className="text-xs text-text-muted">
            Materiales biocompatibles
          </span>
        </div>

        {/* Card 5: Conectividad — 1/2 columna (en la misma fila en desktop) */}
        {/* Se apila naturalmente dentro del grid de 4 columnas */}

      </div>

      {/* ── Fila extra: stats compactas ───────────────────────── */}
      <div className="flex flex-wrap justify-center gap-6 mt-12 max-w-3xl mx-auto">
        {[
          { emoji: '📡', label: 'BLE', sub: 'Transmisión en tiempo real' },
          { emoji: '🔋', label: '48h+', sub: 'Autonomía de batería' },
          { emoji: '💧', label: 'IP54', sub: 'Resistente al agua' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="
              flex items-center gap-3
              bg-surface rounded-2xl
              px-5 py-3
              border border-secondary/30
              shadow-sm
              transition-all duration-300
              hover:shadow-card hover:border-accent/20
            "
          >
            <span className="text-2xl">{stat.emoji}</span>
            <div>
              <span className="block text-base font-bold text-text-base font-heading">
                {stat.label}
              </span>
              <span className="text-xs text-text-muted">
                {stat.sub}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
