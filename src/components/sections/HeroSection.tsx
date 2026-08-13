import { useEffect, useState } from 'react';
import bebeImg from '../../../assets/images/bebe.jpg';

export default function HeroSection() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative w-full flex flex-col md:flex-row min-h-[600px] md:min-h-[92vh] overflow-hidden">

      {/* ── Lado Izquierdo — Imagen con transición orgánica ──────────── */}
      <div className="relative w-full md:w-[55%] h-[420px] md:h-auto overflow-hidden">
        {/* Imagen principal */}
        <img
          src={bebeImg}
          alt="Bebé feliz y saludable recibiendo cuidado"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.8s] ease-out"
          style={{ transform: visible ? 'scale(1)' : 'scale(1.05)' }}
        />

        {/* Gradiente sutil ambiental */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at 80% 20%, rgba(243, 182, 194, 0.4) 0%, transparent 60%)' }}
        />

        {/* Onda orgánica en forma de semi-arco — extendiéndose en el borde superior e interior */}
        <svg
          className="absolute inset-y-0 right-0 h-full w-[40%] md:w-[35%] pointer-events-none"
          viewBox="0 0 400 1000"
          preserveAspectRatio="none"
          fill="#F3B6C2"
        >
          {/* Capa de sombra / destello suave (semi-arco exterior) */}
          <path
            d="M400,0 L400,1000 L280,1000
               C210,820 310,650 260,480
               C210,310 80,180 15,0 Z"
            opacity="0.4"
          />
          {/* Arco sólido principal — sigue el trazo del boceto */}
          <path
            d="M400,0 L400,1000 L320,1000
               C260,800 350,620 310,460
               C270,300 160,160 80,0 Z"
          />
        </svg>
      </div>

      {/* ── Lado Derecho — Contenido y CTA ──────────────────────────── */}
      <div className="relative w-full md:w-[45%] bg-[#F3B6C2] flex flex-col justify-center items-start px-8 py-14 md:px-14 lg:px-20 xl:px-28">

        {/* Título principal */}
        <h1
          className="font-heading font-bold tracking-tight mb-6 transition-all duration-700 ease-out text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
            transitionDelay: '0.45s',
          }}
        >
          <span className=" text-[#2D2D2D]">Tiny</span>
          <span className="text-white drop-shadow-sm">Care</span>
        </h1>

        {/* Línea decorativa */}
        <div
          className="w-16 h-1 bg-white/60 rounded-full mb-6 transition-all duration-700 ease-out"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'scaleX(1)' : 'scaleX(0)',
            transformOrigin: 'left',
            transitionDelay: '0.6s',
          }}
        />

        {/* Subtítulo */}
        <h2
          className="font-heading text-xl md:text-2xl font-bold text-[#2D2D2D] mb-4 transition-all duration-700 ease-out"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(16px)',
            transitionDelay: '0.65s',
          }}
        >
          El cuidado que tu bebé merece
        </h2>

        {/* Párrafo descriptivo */}
        <p
          className="text-white/90 text-base md:text-lg font-medium leading-relaxed max-w-md mb-10 transition-all duration-700 ease-out"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(16px)',
            transitionDelay: '0.75s',
          }}
        >
          En <strong className="text-white">Tiny Care</strong> acompañamos cada etapa de crecimiento de tu pequeño
          con productos diseñados para proteger su piel delicada,
          brindar confort y hacer de cada momento juntos algo especial.
        </p>

        {/* Botones CTA */}
        <div
          className="flex flex-col sm:flex-row gap-4 transition-all duration-700 ease-out"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(16px)',
            transitionDelay: '0.9s',
          }}
        >
          <a
            href="#prenda"
            className="group inline-flex items-center justify-center gap-2 bg-[#2D2D2D] text-white font-heading font-bold text-base px-8 py-4 rounded-full shadow-lg hover:bg-[#1a1a1a] hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
          >
            Explorar Prenda
            <svg
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>

          <a
            href="#sensores"
            className="inline-flex items-center justify-center gap-2 bg-white/30 backdrop-blur-sm text-[#2D2D2D] font-heading font-bold text-base px-8 py-4 rounded-full border-2 border-white/60 hover:bg-white/60 hover:scale-105 active:scale-95 transition-all duration-300"
          >
            Ver Sensores
          </a>
        </div>
      </div>

    </section>
  );
}
