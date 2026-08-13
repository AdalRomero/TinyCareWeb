/**
 * Home.tsx — Página principal (Landing Page) de TinyCare.
 */
import HeroSection from '../components/sections/HeroSection';

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <HeroSection />
    </main>
  );
}
