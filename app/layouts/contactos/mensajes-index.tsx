import '../../css/contact.css'

export default function Contact() {
  return (
    <div className="contact-page">
      <div className="contact-grid">
        {/* Info de contacto */}
        <div>
          <div className="contact-card">
            <h2>Hablemos</h2>
            <p>
              Estamos aquí para resolver tus dudas y ayudarte con lo que
              necesites.
            </p>

            <div className="contact-rows">
              <div className="contact-row">
                <span className="contact-row-icon">@</span>
                <span>[EMAIL_ADDRESS]</span>
              </div>
              <div className="contact-row">
                <span className="contact-row-icon">⌂</span>
                <span>Puerto Peñasco, Sonora, México</span>
              </div>
              <div className="contact-row">
                <span className="contact-row-icon">☎</span>
                <span>+52 000 000 0000</span>
              </div>
            </div>
          </div>
        </div>

        {/* Formulario */}
        <div>
          <div className="contact-card">
            <form
              className="contact-form"
              action="https://formsubmit.co/d613d07498b3d93418e773319e1a0d29"
              method="POST"
            >
              <input type="hidden" name="_subject" value="¡Nuevo mensaje de TinyCare!" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="text" name="name" placeholder="Tu nombre*" required />
              <textarea name="message" placeholder="Escribe tu mensaje..." required />
              <button className="contact-form-submit" type="submit">
                Enviar mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
