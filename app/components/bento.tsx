import '../css/bento.css'

export default function Bento() {
  return (
    <section className="bento">
      {/* Fila 1: card dominante + acompañante angosta */}
      <div className="bento-cell bento-cell--lg bento-span-3">
        <h3>Monitoreo inteligente</h3>
        <p>
          Sensores biomédicos no invasivos (MAX30102, MLX90614, MPU6050 y
          banda piezoeléctrica) integrados en una prenda cómoda, que
          transmiten los datos en tiempo real vía Bluetooth a la app de
          los padres.
        </p>
      </div>

      <div className="bento-cell">
        <span className="bento-certs-title">Cumplimiento normativo</span>
        <div className="bento-cert-item">
          <span className="bento-cert-check">✓</span>
          Clase II COFEPRIS
        </div>
        <div className="bento-cert-item">
          <span className="bento-cert-check">✓</span>
          NOM-241-SSA1-2021
        </div>
        <div className="bento-cert-item">
          <span className="bento-cert-check">✓</span>
          ISO 13485:2016
        </div>
      </div>

      {/* Fila 2: card ancha + columna apilada */}
      <div className="bento-cell bento-span-3">
        <span className="bento-combo-label">
          Monitorea en tiempo real los parámetros clave de la salud del bebé
        </span>
        <div className="bento-tags">
          <span className="bento-tag">Oxigenación</span>
          <span className="bento-tag">Ritmo cardíaco</span>
          <span className="bento-tag">Calidad del sueño</span>
        </div>

        <div className="bento-inline-impact">
          <p>
            En México se estiman <strong style={{ color: 'var(--text)' }}>245 casos al año</strong> de
            muerte de cuna, ligados a factores prevenibles con monitoreo oportuno.
          </p>
        </div>
      </div>

      <div className="bento-stack">
        <div className="bento-cell bento-icon-cell">
          <span>TPU / Silicona</span>
          <span className="bento-stat-label">Materiales biocompatibles</span>
        </div>

        <div className="bento-cell bento-icon-cell">
          <span>BLE</span>
          <span className="bento-stat-label">Transmisión en tiempo real</span>
        </div>
      </div>

    </section>
  )
}