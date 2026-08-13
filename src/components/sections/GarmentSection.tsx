import { useState } from 'react';

/**
 * GarmentSection.tsx — Sección 1: Explicación de la Prenda Inteligente TinyCare.
 * 
 * Explica detalladamente:
 * - Mameluco/pañalero para bebés de 0 a 24 meses durante el sueño.
 * - Monitoreo no invasivo de signos vitales (SpO2, Frecuencia cardíaca, Temperatura, Posición).
 * - Prevención de SMSL, arritmias, hipoxia y picos febriles.
 * - Código de colores interactivo en la App Móvil.
 * - Paz mental para padres, menos visitas de pánico y exportación de registros al pediatra / investigación.
 */

interface AppStateTab {
  id: 'green' | 'yellow' | 'red';
  name: string;
  badge: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  accentBg: string;
  heartRate: string;
  oxigen: string;
  temp: string;
  position: string;
  statusText: string;
  recommendation: string;
}

const COLOR_STATES: AppStateTab[] = [
  {
    id: 'green',
    name: 'Estado Normal',
    badge: 'Código Verde',
    bgColor: 'bg-emerald-50/80',
    borderColor: 'border-emerald-200',
    textColor: 'text-emerald-800',
    accentBg: 'bg-emerald-500',
    heartRate: '124 BPM',
    oxigen: '98% SpO2',
    temp: '36.6 °C',
    position: 'Boca Arriba (Seguro)',
    statusText: 'Bebé descansando tranquilamente con signos vitales óptimos.',
    recommendation: 'Todo en orden. No se requiere ninguna acción.'
  },
  {
    id: 'yellow',
    name: 'Precaución Leve',
    badge: 'Código Amarillo',
    bgColor: 'bg-amber-50/80',
    borderColor: 'border-amber-200',
    textColor: 'text-amber-900',
    accentBg: 'bg-amber-500',
    heartRate: '138 BPM',
    oxigen: '96% SpO2',
    temp: '37.9 °C',
    position: 'De Costado',
    statusText: 'Se detecta una ligera elevación de temperatura corporal.',
    recommendation: 'Sugerimos revisar el abrigado del bebé y ajustar la ventilación de la habitación.'
  },
  {
    id: 'red',
    name: 'Alerta Prioritaria',
    badge: 'Código Rojo',
    bgColor: 'bg-rose-50/80',
    borderColor: 'border-rose-200',
    textColor: 'text-rose-900',
    accentBg: 'bg-rose-500',
    heartRate: '158 BPM',
    oxigen: '92% SpO2',
    temp: '38.5 °C',
    position: '¡Boca Abajo (Peligro)!',
    statusText: '¡Atención! El bebé se ha volteado sobre su abdomen (Riesgo SMSL).',
    recommendation: 'Aviso de emergencia. Acuda inmediatamente a colocar al bebé boca arriba.'
  }
];

export default function GarmentSection() {
  const [activeColor, setActiveColor] = useState<'green' | 'yellow' | 'red'>('green');

  const currentTab = COLOR_STATES.find(t => t.id === activeColor) || COLOR_STATES[0];

  return (
    <section id="prenda" className="py-20 lg:py-28 bg-gradient-to-b from-white via-rose-50/30 to-white relative overflow-hidden">
      {/* Elemento de fondo decorativo */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-primary-light/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-accent-light/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── Encabezado Principal ───────────────────────────────────── */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-light/40 text-primary-dark font-semibold text-xs uppercase tracking-wider mb-4 border border-primary-light/60">
            <svg className="w-4 h-4 text-primary-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            Sección 1: La Prenda Inteligente TinyCare
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-base font-heading tracking-tight mb-6 leading-tight">
            Monitoreo Biomédico No Invasivo <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-primary-dark via-primary to-accent bg-clip-text text-transparent">
              Integrado en la Ropa de tu Bebé
            </span>
          </h2>

          <p className="text-text-muted text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            TinyCare es un mameluco o pañalero inteligente diseñado específicamente para bebés de <strong>0 a 24 meses</strong>. 
            Vigila la salud de tu hijo mientras duerme sin parches molestos ni cables externos, convirtiendo la tela suave en un guardián constante.
          </p>
        </div>

        {/* ── Grid Principal: Tarjetas de Características de la Prenda ────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">

          {/* Tarjeta 1: Prevención SMSL y Posición */}
          <div className="bg-white rounded-3xl p-8 border border-secondary/40 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-rose-100 text-primary-dark flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-text-base font-heading mb-3">
                Prevención del SMSL & Postura
              </h3>
              <p className="text-text-muted text-sm leading-relaxed mb-4">
                El Síndrome de Muerte Súbita del Lactante (SMSL) se vincula frecuentemente con cambios de postura durante la noche. TinyCare detecta en milisegundos si el bebé gira boca abajo para alertarte oportunamente.
              </p>
            </div>
            <ul className="space-y-2 border-t border-slate-100 pt-4 text-xs text-text-base font-medium">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" /> Detección de giro prono (boca abajo)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" /> Alertas sonoras y táctiles en la App
              </li>
            </ul>
          </div>

          {/* Tarjeta 2: Signos Vitales y Oxigenación */}
          <div className="bg-white rounded-3xl p-8 border border-secondary/40 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-teal-100 text-accent-dark flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-text-base font-heading mb-3">
                Oxigenación & Frecuencia Cardíaca
              </h3>
              <p className="text-text-muted text-sm leading-relaxed mb-4">
                Mide de forma ininterrumpida la saturación de oxígeno (SpO2), el pulso y la temperatura cutánea para identificar apneas tempranas, picos febriles o cambios bruscos antes de que se conviertan en emergencias.
              </p>
            </div>
            <ul className="space-y-2 border-t border-slate-100 pt-4 text-xs text-text-base font-medium">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" /> Control de SpO2 y apneas de sueño
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" /> Monitoreo térmico infrarrojo continuo
              </li>
            </ul>
          </div>

          {/* Tarjeta 3: Paz Mental y Registros Médicos */}
          <div className="bg-white rounded-3xl p-8 border border-secondary/40 shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-text-base font-heading mb-3">
                Registros para el Pediatra
              </h3>
              <p className="text-text-muted text-sm leading-relaxed mb-4">
                Transformamos las lecturas en datos estructurados que se pueden exportar directamente a su pediatra o clínica. Además, la información anónima puede contribuir a avances en investigación médica infantil.
              </p>
            </div>
            <ul className="space-y-2 border-t border-slate-100 pt-4 text-xs text-text-base font-medium">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" /> Reporte en PDF para el médico tratante
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" /> Eliminación de visitas por pánico infundado
              </li>
            </ul>
          </div>

        </div>

        {/* ── Demostración de Código de Colores en la App ──────────────────── */}
        <div className="bg-white rounded-3xl border border-secondary/40 shadow-card p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* Texto de explicación */}
            <div className="lg:col-span-6">
              <span className="text-xs font-bold text-accent tracking-wider uppercase mb-2 block">
                Inteligencia Visual Simplificada
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-text-base font-heading mb-4">
                App Móvil con Código de Colores Intuitivo
              </h3>
              <p className="text-text-muted text-sm sm:text-base leading-relaxed mb-6">
                Para evitar la sobrecarga de datos y dar tranquilidad inmediata, la aplicación clasifica el estado de salud en <strong>tres niveles visuales claros</strong>. Los padres conocen el estado de su bebé de un solo vistazo, incluso a mitad de la noche.
              </p>

              {/* Botones Selector de Colores */}
              <div className="flex flex-wrap gap-3 mb-6">
                {COLOR_STATES.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveColor(tab.id)}
                    className={`px-4 py-2.5 rounded-xl font-heading text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-2 border cursor-pointer ${
                      activeColor === tab.id
                        ? `${tab.bgColor} ${tab.textColor} ${tab.borderColor} shadow-sm scale-105`
                        : 'bg-slate-50 text-text-muted border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className={`w-3 h-3 rounded-full ${tab.accentBg} animate-pulse`} />
                    {tab.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Simulación de Pantalla Móvil */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-sm bg-slate-900 rounded-[36px] p-4 shadow-2xl border-4 border-slate-800">
                {/* Notch del smartphone */}
                <div className="w-32 h-4 bg-slate-800 rounded-b-xl mx-auto mb-4" />

                {/* Pantalla interior */}
                <div className={`rounded-[28px] p-6 transition-all duration-500 border ${currentTab.bgColor} ${currentTab.borderColor}`}>

                  {/* Header de la App */}
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Monitoreo TinyCare</p>
                      <h4 className="text-base font-bold text-slate-900 font-heading">Bebé Mateo</h4>
                    </div>
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${currentTab.accentBg} text-white shadow-sm`}>
                      {currentTab.badge}
                    </span>
                  </div>

                  {/* Indicador Principal de Estado */}
                  <div className="bg-white/80 backdrop-blur-md rounded-2xl p-4 mb-4 border border-white/60 shadow-sm text-center">
                    <div className={`w-12 h-12 rounded-full ${currentTab.accentBg} text-white flex items-center justify-center mx-auto mb-2 shadow-md animate-pulse`}>
                      {currentTab.id === 'green' && (
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                      )}
                      {currentTab.id === 'yellow' && (
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01" /></svg>
                      )}
                      {currentTab.id === 'red' && (
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      )}
                    </div>
                    <p className={`text-xs font-bold ${currentTab.textColor}`}>{currentTab.statusText}</p>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 gap-2 text-left mb-4">
                    <div className="bg-white/70 rounded-xl p-2.5 border border-slate-200/50">
                      <span className="text-[10px] text-slate-500 block font-medium">Ritmo Cardíaco</span>
                      <strong className="text-xs font-bold text-slate-800">{currentTab.heartRate}</strong>
                    </div>
                    <div className="bg-white/70 rounded-xl p-2.5 border border-slate-200/50">
                      <span className="text-[10px] text-slate-500 block font-medium">Oxigenación (SpO2)</span>
                      <strong className="text-xs font-bold text-slate-800">{currentTab.oxigen}</strong>
                    </div>
                    <div className="bg-white/70 rounded-xl p-2.5 border border-slate-200/50">
                      <span className="text-[10px] text-slate-500 block font-medium">Temperatura Cutánea</span>
                      <strong className="text-xs font-bold text-slate-800">{currentTab.temp}</strong>
                    </div>
                    <div className="bg-white/70 rounded-xl p-2.5 border border-slate-200/50">
                      <span className="text-[10px] text-slate-500 block font-medium">Postura en Cuna</span>
                      <strong className="text-xs font-bold text-slate-800">{currentTab.position}</strong>
                    </div>
                  </div>

                  {/* Recomendación */}
                  <div className="bg-white/90 rounded-xl p-3 text-[11px] text-slate-700 leading-snug border border-slate-200/60 shadow-2xs">
                    <strong className="block text-slate-900 mb-0.5">Acción recomendada:</strong>
                    {currentTab.recommendation}
                  </div>

                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
