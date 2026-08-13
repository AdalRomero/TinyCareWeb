/**
 * main.tsx — Entry point de la aplicación TinyCare.
 *
 * Configuración: React 19 + BrowserRouter + StrictMode.
 * Los componentes de layout (Navbar, Footer) envuelven todas las rutas.
 * Los estilos se importan desde src/styles/index.css (Tailwind v4).
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './src/styles/index.css'
import Navbar from './src/components/layout/Navbar.tsx'
import Footer from './src/components/layout/Footer.tsx'
import Home from './src/pages/Home.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/*" element={<Home />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  </StrictMode>,
)