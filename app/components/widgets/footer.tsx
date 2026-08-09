import '../../css/footer.css'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      {/* CTA prominente, estilo hero */}
      <div className="footer-cta">
        <h2>Cuidando a tu bebé, en cada latido</h2>
        <p>
          Únete a las familias que ya confían en TinyCare para el monitoreo
          continuo y no invasivo de la salud de sus bebés.
        </p>
        <button className="footer-cta-btn">Contáctanos</button>
      </div>

      {/* Info del footer */}
      <div className="footer-info">
        <div className="footer-brand">
          <span className="footer-brand-name">TinyCare</span>
          <p>
            Sistema de monitoreo inteligente basado en Arduino para el
            cuidado preventivo de la salud infantil.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Twitter">X</a>
            <a href="#" aria-label="Facebook">FB</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Servicios</h4>
          <ul>
            <li><a href="/#servicios">Monitoreo</a></li>
            <li><a href="/#servicios">Fabricación Textil</a></li>
            <li><a href="/#servicios">Seguridad Familiar</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Proyecto</h4>
          <ul>
            <li><a href="#">Equipo</a></li>
            <li><a href="#">Tecnología</a></li>
            <li><a href="/mensajes">Contacto</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Soporte</h4>
          <ul>
            <li><a href="#">Ayuda</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Comunidad</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <span>© {YEAR} TinyCare. Todos los derechos reservados.</span>
        <div className="footer-bottom-links">
          <a href="#">Privacidad</a>
          <a href="#">Términos</a>
        </div>
      </div>
    </footer>
  )
}
