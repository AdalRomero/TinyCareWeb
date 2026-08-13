import { NavLink } from 'react-router-dom';

/**
 * Footer.tsx — Pie de página completo de TinyCare.
 */

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 font-body pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">

          {/* Logo y descripción */}
          <div className="md:col-span-5 space-y-4">
            <NavLink to="/" className="inline-flex items-center gap-2.5">
              <span className="text-2xl font-bold font-heading text-white tracking-tight">
                Tiny<span className="text-primary">Care</span>
              </span>
            </NavLink>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Monitoreo biológico inteligente y no invasivo para bebés de 0 a 24 meses. Tecnología textil WBAN para el cuidado de la salud infantil y paz mental de la familia.
            </p>
          </div>

          {/* Enlaces Rápidos de las 3 Secciones */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-heading">
              Apartados Informativos
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#prenda" className="hover:text-accent transition-colors">
                  1. La Prenda Inteligente
                </a>
              </li>
              <li>
                <a href="#sensores" className="hover:text-accent transition-colors">
                  2. Sensores & Red WBAN
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-accent transition-colors">
                  3. Feedback & Consulta Médica
                </a>
              </li>
            </ul>
          </div>

          {/* Detalle Técnico de Sensores */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-heading">
              Sensores de Grado Médico
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              • MAX30102 — Oximetría SpO2 & Pulso<br />
              • MLX90614 — Temperatura Infrarroja<br />
              • MPU6050 — Giroscopio & Acelerómetro (SMSL)<br />
              • ESP32-C3 / WBAN — Conectividad BLE
            </p>
          </div>

        </div>

        {/* Derechos de Autor */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} TinyCare Health Technologies. Todos los derechos reservados.</p>
          <p className="text-[11px] text-slate-600">
            Diseñado para la prevención en salud neonatal e investigación médica.
          </p>
        </div>

      </div>
    </footer>
  );
}
