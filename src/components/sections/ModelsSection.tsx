import { useState } from 'react';
import ModelViewer3D, { type ModelStats, type ViewMode } from '../3d/ModelViewer3D.tsx';

interface ModelDefinition {
  id: string;
  name: string;
  shortName: string;
  objUrl: string;
  mtlUrl: string;
  chipCode: string;
  category: string;
  description: string;
  features: string[];
  clinicalPurpose: string;
  approxDimensions: string;
}

const MODELS: ModelDefinition[] = [
  {
    id: 'mcu-hub',
    name: 'Módulo Central WBAN TinyCare',
    shortName: 'Módulo Central',
    objUrl: '/models/tinker1.obj',
    mtlUrl: '/models/obj1.mtl',
    chipCode: 'ESP32-C3 BLE',
    category: 'Hub de Procesamiento & Alimentación',
    description:
      'Carcasa principal ergonómica diseñada para albergar el microcontrolador de ultrabajo consumo ESP32-C3, el sistema de administración de energía (PMIC) y la microbatería LiPo recargable.',
    features: [
      'Bordes biselados antipresión para no causar marcas en la piel',
      'Ranura perimetral para integración textil y fijación en el mameluco',
      'Cierre hermético con sello elastomérico resistente a humedad y lavado',
      'Contactos magnéticos para recarga inalámbrica/pogo-pin sin cables expuestos',
    ],
    clinicalPurpose:
      'Sincroniza en tiempo real los sensores biomédicos y transmite los datos cifrados a la app móvil de los padres mediante Bluetooth Low Energy (BLE).',
    approxDimensions: '29.0 × 40.0 × 10.0 mm',
  },
  {
    id: 'spo2-pod',
    name: 'Cápsula Sensor SpO2 & Pulso',
    shortName: 'Cápsula Oximetría',
    objUrl: '/models/tinker2.obj',
    mtlUrl: '/models/obj2.mtl',
    chipCode: 'MAX30102 PPG',
    category: 'Biometría Óptica Cutánea',
    description:
      'Cápsula compacta para el transductor óptico MAX30102. Cuenta con una cámara de aislamiento que minimiza el ruido óptico exterior y maximiza la relación señal-ruido en la piel del bebé.',
    features: [
      'Ventana de emisión y fotodetector infrarrojo con contacto dérmico suave',
      'Diseño anti-desplazamiento para lecturas estables mientras el bebé duerme',
      'Acabado hipoalergénico que evita irritaciones dérmicas o sudoración focal',
      'Conductos ultrafinos para bus de datos WBAN hacia el módulo central',
    ],
    clinicalPurpose:
      'Monitorea la saturación de oxígeno en sangre y el ritmo cardíaco para detectar de forma temprana episodios de apnea obstructiva, hipoxia o taquicardia.',
    approxDimensions: '14.0 × 15.0 × 10.0 mm',
  },
  {
    id: 'thermal-pod',
    name: 'Micro-Cápsula Térmica & Inercial',
    shortName: 'Micro-Cápsula Térmica',
    objUrl: '/models/tinker3.obj',
    mtlUrl: '/models/obj3.mtl',
    chipCode: 'MLX90614 + MPU6050',
    category: 'Termometría IR & Detección de Postura',
    description:
      'Micro-encapsulado de alta densidad de componentes que integra el sensor termópila infrarrojo sin contacto y la unidad inercial de 6 ejes para registrar la posición al dormir.',
    features: [
      'Cono de visión térmico optimizado para lectura precisa de temperatura axilar/torácica',
      'Orientación calibrada de los ejes del acelerómetro para distinguir boca arriba/boca abajo',
      'Factor de forma ultraligero (< 2.8 gramos) imperceptible para el recién nacido',
      'Estructura de absorción de impactos y microvibraciones',
    ],
    clinicalPurpose:
      'Dispara alarmas inmediatas si el bebé gira accidentalmente sobre su abdomen (prevención activa del SMSL) y detecta picos febriles continuos.',
    approxDimensions: '10.0 × 10.0 × 10.0 mm',
  },
];

const COLOR_PRESETS = [
  { name: 'Rosa TinyCare', value: '#FB7185', bg: 'bg-[#FB7185]' },
  { name: 'Teal Acento', value: '#14B8A6', bg: 'bg-[#14B8A6]' },
  { name: 'Azul Bebé', value: '#93C5FD', bg: 'bg-[#93C5FD]' },
  { name: 'Blanco Médico', value: '#F8FAFC', bg: 'bg-[#F8FAFC]' },
  { name: 'Coral Alerta', value: '#E11D48', bg: 'bg-[#E11D48]' },
  { name: 'Lavanda Suave', value: '#C084FC', bg: 'bg-[#C084FC]' },
];

export default function ModelsSection() {
  const [selectedModelIndex, setSelectedModelIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<ViewMode>('solid');
  const [currentColor, setCurrentColor] = useState<string>('#FB7185');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [stats, setStats] = useState<ModelStats | null>(null);

  const currentModel = MODELS[selectedModelIndex];

  return (
    <section id="modelos-3d" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 overflow-hidden">
      {/* Luces de fondo ambientales */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* ── Encabezado de la Sección ─────────────────────────────────── */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-800/90 text-accent text-xs font-semibold uppercase tracking-wider mb-4 border border-slate-700 shadow-sm">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
            </svg>
            Ingeniería Biomédica & Prototipado 3D
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white tracking-tight mb-4">
            Modelos 3D Interactivos del <span className="text-primary">Encapsulado</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Inspecciona en tiempo real las piezas de diseño tridimensional (<code className="text-accent font-mono text-xs bg-slate-800 px-2 py-0.5 rounded">.obj</code>) modeladas para la red de sensores WBAN de TinyCare. Rotación libre en 360°, modos de malla y materiales biocompatibles.
          </p>
        </div>

        {/* ── Selector de Pestañas de Modelos ─────────────────────────── */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8">
          {MODELS.map((model, idx) => {
            const isSelected = idx === selectedModelIndex;
            return (
              <button
                key={model.id}
                onClick={() => {
                  setSelectedModelIndex(idx);
                  setStats(null);
                }}
                className={`flex items-center gap-2.5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                  isSelected
                    ? 'bg-gradient-to-r from-primary to-rose-600 text-white border-primary shadow-lg shadow-primary/25 scale-[1.02]'
                    : 'bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-750 border-slate-700/80'
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    isSelected ? 'bg-white' : 'bg-slate-500'
                  }`}
                />
                <span className="font-heading">{model.shortName}</span>
                <span className="text-[11px] font-mono opacity-80 hidden sm:inline">
                  [{model.chipCode}]
                </span>
              </button>
            );
          })}
        </div>

        {/* ── Grid Principal: Visor 3D + Controles & Info ─────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ── Columna Izquierda: Visor 3D Interactivo (7 cols) ────────── */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Contenedor del Visor */}
            <div className="w-full h-[450px] sm:h-[520px] rounded-3xl overflow-hidden shadow-2xl relative">
              <ModelViewer3D
                objUrl={currentModel.objUrl}
                mtlUrl={currentModel.mtlUrl}
                modelName={currentModel.name}
                currentColor={currentColor}
                viewMode={viewMode}
                autoRotate={autoRotate}
                onStatsLoaded={(loadedStats) => setStats(loadedStats)}
              />
            </div>

            {/* ── Barra de Personalización Rápida ───────────────────────── */}
            <div className="bg-slate-850 bg-slate-800/80 backdrop-blur-md border border-slate-700/80 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              {/* Modos de visualización */}
              <div className="flex flex-col gap-1.5 w-full sm:w-auto">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Modo de Visualización:
                </span>
                <div className="flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-700/60">
                  <button
                    onClick={() => setViewMode('solid')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      viewMode === 'solid'
                        ? 'bg-primary text-white shadow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    Sólido
                  </button>
                  <button
                    onClick={() => setViewMode('wireframe')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      viewMode === 'wireframe'
                        ? 'bg-primary text-white shadow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    Malla 3D
                  </button>
                  <button
                    onClick={() => setViewMode('translucent')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      viewMode === 'translucent'
                        ? 'bg-primary text-white shadow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                  >
                    Rayos X
                  </button>
                  <button
                    onClick={() => setViewMode('original')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      viewMode === 'original'
                        ? 'bg-accent text-slate-950 font-bold shadow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800'
                    }`}
                    title="Colores definidos en el archivo .mtl de Tinkercad"
                  >
                    Original
                  </button>
                </div>
              </div>

              {/* Selector de Color TPU */}
              <div className="flex flex-col gap-1.5 w-full sm:w-auto">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Color TPU Biocompatible:
                </span>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-700/60">
                    {COLOR_PRESETS.map((preset) => (
                      <button
                        key={preset.value}
                        onClick={() => {
                          setCurrentColor(preset.value);
                          if (viewMode === 'original') setViewMode('solid');
                        }}
                        title={preset.name}
                        className={`w-6 h-6 rounded-lg ${preset.bg} transition-all transform hover:scale-110 border ${
                          currentColor.toLowerCase() === preset.value.toLowerCase() && viewMode !== 'original'
                            ? 'ring-2 ring-white scale-110 border-white'
                            : 'border-slate-600 opacity-80 hover:opacity-100'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Custom color picker */}
                  <label
                    title="Elegir color personalizado"
                    className="relative cursor-pointer w-7 h-7 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center hover:border-slate-500 overflow-hidden"
                  >
                    <input
                      type="color"
                      value={currentColor}
                      onChange={(e) => {
                        setCurrentColor(e.target.value);
                        if (viewMode === 'original') setViewMode('solid');
                      }}
                      className="opacity-0 absolute inset-0 cursor-pointer w-full h-full"
                    />
                    <div
                      className="w-4 h-4 rounded-full border border-white/50"
                      style={{ backgroundColor: currentColor }}
                    />
                  </label>

                  {/* Toggle Auto-Rotate */}
                  <button
                    onClick={() => setAutoRotate(!autoRotate)}
                    title={autoRotate ? 'Pausar rotación automática' : 'Iniciar rotación automática'}
                    className={`p-2 rounded-xl border transition-all ${
                      autoRotate
                        ? 'bg-accent/20 border-accent/40 text-accent'
                        : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <svg className={`w-4 h-4 ${autoRotate ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ── Columna Derecha: Información Técnica & Especificaciones (5 cols) ── */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Tarjeta de Información Principal */}
            <div className="bg-slate-800/90 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-slate-700/80 shadow-xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 rounded-xl text-xs font-mono font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  {currentModel.chipCode}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {currentModel.category}
                </span>
              </div>

              <h3 className="text-2xl font-bold font-heading text-white mb-3">
                {currentModel.name}
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed mb-5">
                {currentModel.description}
              </p>

              {/* Características ergonómicas */}
              <h4 className="text-xs font-bold uppercase tracking-wider text-accent mb-3">
                Ingeniería del Encapsulado:
              </h4>
              <ul className="space-y-2 mb-6">
                {currentModel.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-slate-200 bg-slate-900/60 p-2.5 rounded-xl border border-slate-700/40">
                    <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Propósito clínico */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-950/40 to-slate-900/80 border border-rose-500/20 mb-6">
                <div className="flex items-center gap-2 mb-1.5 text-rose-300 font-heading font-bold text-xs">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  Finalidad en la Monitorización Neonatal
                </div>
                <p className="text-slate-300 text-xs leading-relaxed">
                  {currentModel.clinicalPurpose}
                </p>
              </div>

              {/* ── Telemetría y Métricas 3D en Vivo ─────────────────────── */}
              <div className="border-t border-slate-700 pt-5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center justify-between">
                  <span>Métricas Físicas del Modelo CAD</span>
                  <span className="text-[10px] text-accent font-mono font-normal">Calculado en vivo</span>
                </h4>

                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-700/60">
                    <span className="text-[11px] text-slate-400 block mb-0.5">Dimensiones (X × Y × Z):</span>
                    <strong className="text-white font-mono text-xs">
                      {stats
                        ? `${stats.width} × ${stats.length} × ${stats.height} mm`
                        : currentModel.approxDimensions}
                    </strong>
                  </div>

                  <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-700/60">
                    <span className="text-[11px] text-slate-400 block mb-0.5">Polígonos / Triángulos:</span>
                    <strong className="text-accent font-mono text-xs">
                      {stats ? `${stats.triangles.toLocaleString()} caras` : 'Calculando...'}
                    </strong>
                  </div>

                  <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-700/60">
                    <span className="text-[11px] text-slate-400 block mb-0.5">Material Recomendado:</span>
                    <strong className="text-slate-200 text-xs">TPU Flexible Shore 85A</strong>
                  </div>

                  <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-700/60">
                    <span className="text-[11px] text-slate-400 block mb-0.5">Biocompatibilidad:</span>
                    <strong className="text-emerald-400 text-xs">ISO 10993 (No citotóxico)</strong>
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

