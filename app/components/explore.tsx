import '../css/explore.css'

type ExploreCard = {
  number: string
  title: string
  description: string
}

const CARDS: ExploreCard[] = [
  {
    number: '01',
    title: 'Monitoreo',
    description:
      'Con nuestro sistema de monitoreo inteligente conocemos el estado de tu bebé en todo momento: ritmo cardíaco, oxigenación y calidad del sueño.',
  },
  {
    number: '02',
    title: 'Fabricación Textil',
    description:
      'Creamos las prendas más cómodas y de calce perfecto para tu bebé, con materiales biocompatibles, lavables e hipoalergénicos.',
  },
  {
    number: '03',
    title: 'Seguridad Familiar',
    description:
      'Reportes diarios, monitoreo constante y alertas preparadas para que tu bebé esté seguro y tú tranquilo.',
  },
]

export default function Explore() {
  return (
    <section className="explore">
      <div className="explore-header">
        <div className="explore-title">
          <h2>Qué hacemos</h2>
          <p>
            TinyCare combina tecnología wearable y una app intuitiva para
            acompañar a los padres primerizos en el cuidado diario del bebé.
          </p>
        </div>
        <span className="explore-count">01 / Servicios</span>
      </div>

      <div className="explore-divider" />

      <div className="explore-body">
        <button className="explore-nav" aria-label="Anterior">
          &larr;
        </button>

        <div className="explore-cards">
          {CARDS.map((card) => (
            <div className="explore-card" key={card.number}>
              <span className="explore-card-number">{card.number}</span>
              <div className="explore-card-media">Ilustración aquí</div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <button className="explore-card-btn">Saber más</button>
            </div>
          ))}
        </div>

        <button className="explore-nav" aria-label="Siguiente">
          &rarr;
        </button>
      </div>
    </section>
  )
}
