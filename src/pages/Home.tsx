import HeroSection from '../components/sections/HeroSection';
import GarmentSection from '../components/sections/GarmentSection';
import SensorsSection from '../components/sections/SensorsSection';
import MedicalFeedbackSection from '../components/sections/MedicalFeedbackSection';

/**
 * Home.tsx — Página Principal de TinyCare.
 * 
 * Contiene los 3 apartados informativos solicitados:
 * 1. Explicación de la prenda inteligente.
 * 2. Detalle de sensores (MAX30102, MLX90614, MPU6050, WBAN MCU) y encapsulado.
 * 3. Apartado para saber más, opinar o comunicarse (consulta médica / feedback).
 */

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="grow">
        {/* Banner Hero Principal */}
        <HeroSection />

        {/* Sección 1: Explicación de la Prenda Inteligente */}
        <GarmentSection />

        {/* Sección 2: Sensores de Grado Médico & Red WBAN */}
        <SensorsSection />

        {/* Sección 3: Saber Más, Comunicación & Opinión Médica */}
        <MedicalFeedbackSection />
      </main>
    </div>
  );
}

