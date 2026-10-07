import HeroSection from '../components/sections/HeroSection';
import GarmentSection from '../components/sections/GarmentSection';
import SensorsSection from '../components/sections/SensorsSection';
import ModelsSection from '../components/sections/ModelsSection';
import MedicalFeedbackSection from '../components/sections/MedicalFeedbackSection';

/**
 * Home.tsx — Página Principal de TinyCare.
 * 
 * Contiene los apartados informativos:
 * 1. Explicación de la prenda inteligente.
 * 2. Detalle de sensores (MAX30102, MLX90614, MPU6050, WBAN MCU) y arquitectura WBAN.
 * 3. Modelos 3D interactivos del encapsulado biocompatible (.obj).
 * 4. Apartado para saber más, opinar o comunicarse (consulta médica / feedback).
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

        {/* Sección 3: Modelos 3D Interactivos del Encapsulado */}
        <ModelsSection />

        {/* Sección 4: Saber Más, Comunicación & Opinión Médica */}
        <MedicalFeedbackSection />
      </main>
    </div>
  );
}

