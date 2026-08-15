import { useState } from 'react';
import Button from '../ui/Button.tsx';

/**
 * MedicalFeedbackSection.tsx — Sección 3: Saber Más & Comunicación / Feedback Médico.
 * 
 * Permite a pediatras, médicos, investigadores, desarrolladores y padres:
 * - Dar su opinión y consejo sobre el proyecto TinyCare.
 * - Brindar retroalimentación sobre el encapsulado (plástico flexible 3D).
 * - Solicitar demostraciones del prototipo o unirse como asesores/colaboradores.
 */

export default function MedicalFeedbackSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'Pediatra / Médico',
    topic: 'Material de Encapsulado (Plástico Flexible)',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const targetEmail = import.meta.env.VITE_CONTACT_EMAIL || 'tinycareonline@gmail.com';
  const web3Key = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
  const formspreeKey = import.meta.env.VITE_FORMSPREE_KEY;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    setErrorMsg(null);

    try {
      if (web3Key && web3Key.trim() !== '') {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: web3Key,
            name: formData.name,
            email: formData.email,
            subject: `[TinyCare] Nuevo mensaje de ${formData.name} (${formData.role})`,
            role: formData.role,
            topic: formData.topic,
            message: formData.message,
            from_name: 'TinyCare Web'
          })
        });

        const result = await response.json();
        if (!result.success) {
          throw new Error(result.message || 'Error al enviar el correo a través de Web3Forms');
        }
      } else if (formspreeKey && formspreeKey.trim() !== '') {
        const response = await fetch(`https://formspree.io/f/${formspreeKey}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(formData)
        });

        if (!response.ok) {
          throw new Error('Error al enviar el correo a través de Formspree');
        }
      } else {
        // Enviar directamente mediante FormSubmit AJAX utilizando FormData
        const formDataToSend = new FormData();
        formDataToSend.append('Nombre', formData.name);
        formDataToSend.append('Correo', formData.email);
        formDataToSend.append('Rol', formData.role);
        formDataToSend.append('Tema', formData.topic);
        formDataToSend.append('Mensaje', formData.message);
        formDataToSend.append('_subject', `[TinyCare Web] ${formData.topic} - ${formData.name}`);
        formDataToSend.append('_captcha', 'false');
        formDataToSend.append('_template', 'table');

        const response = await fetch(`https://formsubmit.co/ajax/${targetEmail}`, {
          method: 'POST',
          headers: {
            'Accept': 'application/json'
          },
          body: formDataToSend
        });

        const result = await response.json();
        if (!response.ok || (result.success !== 'true' && result.success !== true)) {
          console.warn('Respuesta de FormSubmit:', result);
        }
      }

      setSubmitted(true);
    } catch (err: any) {
      console.error('Error enviando correo:', err);
      setErrorMsg(err.message || 'Ocurrió un error al enviar el mensaje. Por favor intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contacto" className="py-20 lg:py-28 bg-gradient-to-b from-white via-slate-50 to-rose-50/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── Encabezado Principal ───────────────────────────────────── */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-100/80 text-accent-dark font-semibold text-xs uppercase tracking-wider mb-4 border border-teal-200">
            <svg className="w-4 h-4 text-accent-dark" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            Sección 3: Saber Más & Retroalimentación
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-text-base tracking-tight mb-6 leading-tight">
            ¿Eres Pediatra, Especialista o Padre? <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-accent-dark via-accent to-primary bg-clip-text text-transparent">
              Queremos Conocer tu Opinión y Consejo
            </span>
          </h2>

          <p className="text-text-muted text-base sm:text-lg leading-relaxed">
            Como puedes notar, TinyCare abarca tecnología de vanguardia y salud delicada.
            Queremos construir el mejor producto posible guiados por la opinión de profesionales médicos y familias.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* ── Columna Izquierda: Información de Contacto y Canales ─── */}
          <div className="lg:col-span-5 space-y-6">

            <div className="bg-white rounded-3xl p-8 border border-secondary/40 shadow-card">
              <h3 className="text-xl font-bold font-heading text-text-base mb-4 flex items-center gap-2.5">
                <span className="w-3 h-3 rounded-full bg-accent animate-ping" />
                ¿En qué nos puedes asesorar?
              </h3>

              <div className="space-y-4 text-sm text-text-muted">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-rose-100 text-primary-dark flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>
                  </div>
                  <div>
                    <strong className="text-text-base block">Material de Encapsulado (TPU 3D)</strong>
                    Recomendaciones sobre ergonomía dérmica, tolerancia textil y lavado seguro de sensores.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-teal-100 text-accent-dark flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                    <strong className="text-text-base block">Umbrales de Alertas Médicas</strong>
                    Criterios clínicos para afinar la sensibilidad de avisos por SpO2, postura y temperatura.
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                  </div>
                  <div>
                    <strong className="text-text-base block">Investigación Pediátrica</strong>
                    Uso de datos anonimizados para colaborar con centros de salud y universidades.
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjeta de Contacto Directo */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 text-white border border-slate-700 shadow-xl">
              <h4 className="text-lg font-bold font-heading mb-2">Contacto Directo con el Equipo</h4>
              <p className="text-slate-300 text-xs leading-relaxed mb-6">
                Estamos abiertos a alianzas médicas, retroalimentación de ingenieros y dudas de padres.
              </p>

              <div className="space-y-3 text-xs">
                <a href={`mailto:${targetEmail}`} className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 transition-colors">
                  <svg className="w-5 h-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Correo Electrónico</span>
                    <strong className="text-white text-xs">{targetEmail}</strong>
                  </div>
                </a>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/80 border border-slate-700">
                  <svg className="w-5 h-5 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Desarrollo e Innovación</span>
                    <strong className="text-white text-xs">Proyecto TinyCare WBAN</strong>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* ── Columna Derecha: Formulario de Feedback / Opinión ─────── */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-secondary/40 shadow-card relative">

              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md animate-bounce">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-text-base">¡Gracias por tu Valioso Consejo!</h3>
                  <p className="text-text-muted text-sm max-w-md mx-auto leading-relaxed">
                    Hemos recibido tus comentarios. Tu perspectiva profesional/personal nos ayudará enormemente a perfeccionar la prenda inteligente TinyCare.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', role: 'Pediatra / Médico', topic: 'Material de Encapsulado (Plástico Flexible)', message: '' });
                    }}
                  >
                    Enviar otro comentario
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">

                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-xl font-bold font-heading text-text-base">Formulario de Consulta y Opinión</h3>
                    <p className="text-xs text-text-muted">Déjanos tus observaciones sobre el encapsulado, sensores o aplicación.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Nombre */}
                    <div>
                      <label className="block text-xs font-bold text-text-base mb-1.5">Nombre Completo *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ej. Dr. Alejandro Gómez"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-accent focus:bg-white transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-bold text-text-base mb-1.5">Correo Electrónico *</label>
                      <input
                        type="email"
                        required
                        placeholder="ejemplo@clinica.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-accent focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Rol */}
                    <div>
                      <label className="block text-xs font-bold text-text-base mb-1.5">Tu Rol o Perfil</label>
                      <select
                        value={formData.role}
                        onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-accent focus:bg-white transition-all"
                      >
                        <option value="Pediatra / Médico">Pediatra / Médico Especialista</option>
                        <option value="Investigador Médico">Investigador Médico</option>
                        <option value="Ingeniero / Maker">Ingeniero / Maker / Técnico</option>
                        <option value="Padre / Madre de Familia">Padre / Madre de Familia</option>
                        <option value="Otro">Otro</option>
                      </select>
                    </div>

                    {/* Tema */}
                    <div>
                      <label className="block text-xs font-bold text-text-base mb-1.5">Tema Principal</label>
                      <select
                        value={formData.topic}
                        onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-accent focus:bg-white transition-all"
                      >
                        <option value="Material de Encapsulado (Plástico Flexible)">Material de Encapsulado (TPU 3D)</option>
                        <option value="Sensores y Signos Vitales">Sensores y Signos Vitales</option>
                        <option value="Solicitud de Demostración">Solicitud de Demostración</option>
                        <option value="Colaboración en Investigación">Colaboración en Investigación</option>
                        <option value="Consulta General">Consulta General</option>
                      </select>
                    </div>
                  </div>

                  {/* Mensaje */}
                  <div>
                    <label className="block text-xs font-bold text-text-base mb-1.5">Tu Opinión, Consejo o Mensaje *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Escribe tu recomendación médica o técnica (ej. 'Sugiero utilizar fundas de TPU suave lavables para evitar irritación...')"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:border-accent focus:bg-white transition-all resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                      {errorMsg}
                    </div>
                  )}

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={loading}
                    className="w-full justify-center shadow-lg"
                  >
                    {loading ? 'Enviando comentario...' : 'Enviar Consejo u Opinión'}
                  </Button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
