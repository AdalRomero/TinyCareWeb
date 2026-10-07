import { useState } from 'react';

/**
 * SensorsSection.tsx — Sección 2: Sensores de Grado Médico & Arquitectura WBAN.
 * 
 * Muestra detalladamente los componentes de hardware del proyecto:
 * 1. MAX30102 — Oximetría y Frecuencia Cardíaca
 * 2. MLX90614 — Sensor Infrarrojo de Temperatura
 * 3. MPU6050 — Acelerómetro y Giroscopio (Detección de volteo)
 * 4. Microcontroladores WBAN (ESP32-C3, FLORA v3, LilyPad)
 * 
 * Incluye módulo interactivo sobre la Red WBAN (cables internos, Bluetooth)
 * y la consulta sobre el material de encapsulado (Plástico flexible de impresión 3D).
 */

interface SensorItem {
  id: string;
  name: string;
  chipCode: string;
  category: string;
  iconBg: string;
  iconColor: string;
  description: string;
  specs: string[];
  medicalValue: string;
}

const SENSORS: SensorItem[] = [
  {
    id: 'max30102',
    name: 'Oximetría & Frecuencia Cardíaca',
    chipCode: 'MAX30102',
    category: 'Biometría Óptica PPG',
    iconBg: 'bg-rose-100',
    iconColor: 'text-primary-dark',
    description:
      'Módulo sensor biomédico de alta sensibilidad que integra fotodetectores y LED infrarrojos. Realiza espectrofotometría no invasiva a través del tejido epidérmico del bebé.',
    specs: [
      'Lectura de Saturación de Oxígeno (SpO2 en %)',
      'Medición de Frecuencia Cardíaca (BPM)',
      'Cancelación de ruido ambiental y artefactos',
      'Ultra bajo consumo eléctrico en reposo'
    ],
    medicalValue: 'Vital para alertar ante eventos de desoxigenación (hipoxia/apnea) y variaciones inusuales del ritmo cardíaco.'
  },
  {
    id: 'mlx90614',
    name: 'Temperatura Infrarroja Superficial',
    chipCode: 'MLX90614',
    category: 'Termometría sin Contacto',
    iconBg: 'bg-amber-100',
    iconColor: 'text-amber-800',
    description:
      'Sensor termópila infrarrojo de grado médico que mide la radiación de calor emitida por la piel del bebé sin necesidad de presión o molestia cutánea directa.',
    specs: [
      'Precisión de fábrica de ±0.2 °C en rango médico',
      'Monitoreo pasivo y sin fricción dérmica',
      'Calibración para temperatura corporal y ambiente',
      'Respuesta térmica en milisegundos'
    ],
    medicalValue: 'Monitoreo de fiebre repentina o enfriamiento (hipotermia) nocturno sin interrumpir el descanso del recién nacido.'
  },
  {
    id: 'mpu6050',
    name: 'Acelerómetro & Giroscopio (6 Ejes)',
    chipCode: 'MPU6050',
    category: 'Inercial / Posición Espacial',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-800',
    description:
      'Sensor inercial MEMS de 6 grados de libertad que rastrea la inclinación, rotación espacial y movimiento del torso del infante con algoritmos de procesamiento digital (DMP).',
    specs: [
      'Giroscopio de 3 ejes + Acelerómetro de 3 ejes',
      'Algoritmo de orientación corporal 3D',
      'Detección inmediata de volteo a postura prona',
      'Filtro de micromovimientos por respiración'
    ],
    medicalValue: 'Identifica al instante si el infante se gira boca abajo sobre su abdomen, mitigando el factor determinante del SMSL.'
  },
  {
    id: 'wban_mcu',
    name: 'Microcontrolador Principal WBAN',
    chipCode: 'ESP32-C3 / FLORA / LilyPad',
    category: 'Procesamiento Textil Wearable',
    iconBg: 'bg-teal-100',
    iconColor: 'text-accent-dark',
    description:
      'Cerebro de procesamiento miniaturizado en la prenda (Red Corporal Inalámbrica WBAN). Recopila la información de los 3 sensores y transmite los datos en tiempo real.',
    specs: [
      'Evaluación de ESP32-C3, Adafruit FLORA v3 y LilyPad',
      'Conectividad Bluetooth Low Energy (BLE)',
      'Cableado textil flexible interno e invisible',
      'Bajo perfil, biocompatible y ligero'
    ],
    medicalValue: 'Consolida todos los signos biométricos en un único flujo de datos seguro y directo al smartphone de los cuidadores.'
  }
];

export default function SensorsSection() {
  const [selectedSensor, setSelectedSensor] = useState<string>('max30102');

  const activeSensor = SENSORS.find((s) => s.id === selectedSensor) || SENSORS[0];

  return (
    <section id="sensores" className="py-20 lg:py-28 bg-slate-900 text-white relative overflow-hidden">
      {/* Luces traseras sutiles */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent-dark/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-primary-dark/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── Encabezado de Sección ──────────────────────────────────── */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800 text-accent font-semibold text-xs uppercase tracking-wider mb-4 border border-slate-700">
            <svg className="w-4 h-4 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
            Sección 2: Detalle Técnico & Sensores
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading tracking-tight mb-6 leading-tight">
            Red Corporal Inalámbrica <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-teal-300 to-rose-300">
              (WBAN) & Hardware de Grado Médico
            </span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            TinyCare opera bajo el concepto de <strong>Wireless Body Area Network (WBAN)</strong>. 
            Todos los sensores están intercomunicados a través de micro-cables internos embebidos en la prenda sin bordes filosos ni cables externos visibles.
          </p>
        </div>

        {/* ── Tabs Selector de Sensores ─────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {SENSORS.map((sensor) => {
            const isSelected = sensor.id === selectedSensor;
            return (
              <button
                key={sensor.id}
                onClick={() => setSelectedSensor(sensor.id)}
                className={`p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-800 border-accent shadow-glow-accent scale-[1.02]'
                    : 'bg-slate-800/40 border-slate-700/60 hover:bg-slate-800/80 hover:border-slate-600'
                }`}
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-accent block mb-1">
                    {sensor.chipCode}
                  </span>
                  <h3 className="text-sm font-bold font-heading text-white line-clamp-1">
                    {sensor.name}
                  </h3>
                </div>
                <span className="text-[11px] text-slate-400 mt-2 block">
                  {sensor.category}
                </span>
              </button>
            );
          })}
        </div>

        {/* ── Tarjeta Detallada del Sensor Seleccionado ─────────────── */}
        <div className="bg-slate-800/90 border border-slate-700 rounded-3xl p-6 sm:p-10 mb-16 shadow-2xl backdrop-blur-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* Info Izquierda */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 rounded-xl text-xs font-mono font-bold ${activeSensor.iconBg} ${activeSensor.iconColor}`}>
                  {activeSensor.chipCode}
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {activeSensor.category}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold font-heading mb-4 text-white">
                {activeSensor.name}
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                {activeSensor.description}
              </p>

              {/* Especificaciones clave */}
              <h4 className="text-xs font-bold uppercase tracking-wider text-accent mb-3">
                Especificaciones Técnicas:
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                {activeSensor.specs.map((spec, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-xs text-slate-200 bg-slate-900/60 px-3 py-2 rounded-xl border border-slate-700/50">
                    <svg className="w-4 h-4 text-accent shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Panel Relevancia Médica (Derecha) */}
            <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-6 sm:p-8 rounded-2xl border border-slate-700/80">
              <div className="flex items-center gap-2 mb-3 text-rose-400 font-heading font-bold text-sm">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Importancia Clínica en Neonatología
              </div>

              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                {activeSensor.medicalValue}
              </p>

              <div className="bg-slate-800/80 p-4 rounded-xl border border-slate-700 text-xs text-slate-400 space-y-2">
                <div className="flex justify-between border-b border-slate-700 pb-1.5">
                  <span>Conexión:</span>
                  <strong className="text-slate-200">Bus I2C / SPI Interno</strong>
                </div>
                <div className="flex justify-between border-b border-slate-700 pb-1.5">
                  <span>Alimentación:</span>
                  <strong className="text-slate-200">3.3V ultra bajo consumo</strong>
                </div>
                <div className="flex justify-between">
                  <span>Transmisión:</span>
                  <strong className="text-slate-200">Bluetooth Low Energy (BLE)</strong>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ── Módulo Especial: Encapsulado y Debate sobre Materiales ────────── */}
        <div className="bg-gradient-to-r from-rose-950/60 via-slate-800/90 to-teal-950/60 border border-slate-700 rounded-3xl p-6 sm:p-10 text-slate-200">
          <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center justify-between">

            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-rose-500/20 text-rose-300 text-xs font-bold mb-3 border border-rose-500/30">
                <svg className="w-4 h-4 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Consulta de Diseño Biocompatible
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-heading text-white mb-3">
                Encapsulado Flexible & Plástico de Impresión 3D (TPU)
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Todos los sensores van resguardados dentro de pequeños compartimientos acolchados en la ropa. 
                Actualmente estamos evaluando la fabricación de cápsulas protectoras mediante <strong>impresión 3D con filamento flexible (TPU biocompatible)</strong> por ser una alternativa altamente accesible, costo-eficiente y personalizable.
              </p>

              <p className="text-slate-400 text-xs italic">
                ¿Tienes experiencia en pediatría, ingeniería biomédica o diseño textil? ¡Nos encantaría recibir tus consejos y recomendaciones sobre este material!
              </p>
            </div>

            <div className="shrink-0 w-full lg:w-auto flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href="#modelos-3d"
                className="inline-flex items-center justify-center gap-2 w-full lg:w-auto bg-gradient-to-r from-primary to-rose-500 text-white font-heading font-bold text-sm px-6 py-3.5 rounded-2xl shadow-lg hover:brightness-110 transition-all duration-300"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                </svg>
                Explorar Modelos 3D
              </a>
              <a
                href="#contacto"
                className="inline-flex items-center justify-center gap-2 w-full lg:w-auto bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-600 font-heading font-semibold text-xs px-5 py-3 rounded-2xl shadow-md transition-all duration-300"
              >
                Darnos tu Recomendación
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
