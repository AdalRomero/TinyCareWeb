import { useState } from 'react'
import '../css/hero.css'

const SLIDES = 3

export default function Hero() {
  const [active, setActive] = useState(0)

  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-eyebrow">TinyCare</span>
        <h1>Cuidando a tu bebé, en cada latido</h1>
        <p>
          TinyCare es una prenda inteligente de monitoreo no invasivo que
          vigila en tiempo real la oxigenación, el ritmo cardíaco y la
          calidad del sueño de tu bebé, brindando tranquilidad a los padres.
        </p>

        <button className="hero-readmore">
          Conoce más <span>&rarr;</span>
        </button>

        <div className="hero-dots">
          {Array.from({ length: SLIDES }).map((_, i) => (
            <span
              key={i}
              className={i === active ? 'active' : ''}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </div>

      <div className="hero-media">
        {/* Reemplaza con la foto/ilustración de la prenda TinyCare */}
        <span>Imagen / ilustración aquí</span>
      </div>
    </section>
  )
}
