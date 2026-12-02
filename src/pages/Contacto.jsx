import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhoneAlt,
  faEnvelope,
  faMapMarkerAlt,
  faPaperPlane,
  faCalendarCheck,
  faCircleInfo,
  faCopy,
  faCheck,
  faClock,
  faCompass,
  faExternalLinkAlt,
  faArrowLeft,
  faArrowRight,
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import "./Contacto.css";
import emailjs from "emailjs-com";
import { useLocation } from "react-router-dom";

const MODOS_CONTACTO = [
  {
    id: "mensaje",
    titulo: "Enviar mensaje",
    descripcion: "Escríbenos directamente con tu consulta o comentario.",
    icon: faPaperPlane,
    pasos: [
      { titulo: "Tus datos", subtitulo: "Paso 1 · Identificación y contacto" },
      { titulo: "Tu mensaje", subtitulo: "Paso 2 · Asunto y detalle" },
    ],
  },
  {
    id: "cita",
    titulo: "Solicitar cita",
    descripcion: "Coordina una visita o asesoría eligiendo fecha y horario.",
    icon: faCalendarCheck,
    pasos: [
      { titulo: "Tus datos", subtitulo: "Paso 1 · Quién solicita la cita" },
      { titulo: "Horario y modalidad", subtitulo: "Paso 2 · Cuándo y cómo" },
      { titulo: "Motivo de la cita", subtitulo: "Paso 3 · Qué trataremos" },
    ],
  },
  {
    id: "informacion",
    titulo: "Pedir información",
    descripcion: "Recibe detalles sobre proyectos, planes o procesos.",
    icon: faCircleInfo,
    pasos: [
      { titulo: "Tema y contacto", subtitulo: "Paso 1 · Qué necesitas conocer" },
      { titulo: "Preferencias", subtitulo: "Paso 2 · Situación y detalles" },
    ],
  },
];

const TEMAS_INFORMACION = [
  "Información de proyectos",
  "Cotización y financiamiento",
  "Disponibilidad y planes",
  "Documentación y requisitos",
];

const SITUACIONES_CLIENTE = [
  "Explorando opciones",
  "Comparando alternativas",
  "Listo para avanzar",
  "Seguimiento de proceso",
];

const ZONAS_MAPA = [
  {
    id: "oficina",
    badge: "Sede Principal · 16 De Agosto, Bonao 42000",
    titulo: "Oficina Principal",
    subtitulo: "Atención directa y asesoría en el centro de Bonao",
    detalle:
      "Nuestra oficina está ubicada en la calle 16 De Agosto, una zona céntrica y de fácil acceso para reuniones, consultas y revisión de proyectos.",
    horario: "Lunes a Viernes de 8:00 AM a 6:00 PM · Sábados de 9:00 AM a 1:00 PM",
    extraLabel: "Recomendación de visita",
    extraTexto:
      "Puedes venir en horario laboral o agendar una cita desde el formulario de arriba para una atención dedicada.",
  },
  {
    id: "acceso",
    badge: "Llegada y Movilidad · Bonao",
    titulo: "Acceso y Llegada",
    subtitulo: "Conexión práctica desde las vías principales",
    detalle:
      "Llegar es sencillo tanto en vehículo propio como en transporte público o servicio de taxi dentro de la ciudad.",
    horario: "Acceso disponible en todo el horario de atención",
    extraLabel: "Consejo de ruta",
    extraTexto:
      "Usa el botón 'Abrir en Google Maps' para obtener ruta en tiempo real desde tu ubicación actual.",
  },
  {
    id: "entorno",
    badge: "Zona Céntrica · Bonao 42000",
    titulo: "Entorno y Referencias",
    subtitulo: "Rodeado de servicios y puntos conocidos",
    detalle:
      "Al estar en un sector céntrico de Bonao, cuentas con comercios, bancos y puntos de referencia cercanos que facilitan ubicar la zona.",
    horario: "Coordenadas: 18.944135, -70.410789",
    extraLabel: "Ubicación verificada",
    extraTexto:
      "Dirección exacta: 16 De Agosto, Bonao 42000, República Dominicana.",
  },
];
const Contacto = () => {
  const location = useLocation();

  const [modoActivo, setModoActivo] = useState("mensaje"); // 'mensaje' | 'cita' | 'informacion'
  const [pasoActual, setPasoActual] = useState(0);
  const [zonaActiva, setZonaActiva] = useState("oficina");
  const [copiado, setCopiado] = useState(false);
  const [avisoPaso, setAvisoPaso] = useState("");

  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    preferenciaContacto: "Correo o WhatsApp",
    situacion: "Explorando opciones",
    asunto: "",
    mensaje: "",
    fechaCita: "",
    horaCita: "Mañana (9:00 AM - 12:00 PM)",
    modalidadCita: "Presencial en oficina",
  });

  const [showPhoneOptions, setShowPhoneOptions] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const modoConfig =
    MODOS_CONTACTO.find((m) => m.id === modoActivo) || MODOS_CONTACTO[0];
  const totalPasos = modoConfig.pasos.length;
  const pasoInfo = modoConfig.pasos[pasoActual] || modoConfig.pasos[0];

  const handleSeleccionarModo = (nuevoModo) => {
    setModoActivo(nuevoModo);
    setPasoActual(0);
    setAvisoPaso("");
    setSubmitStatus(null);
  };

  const handleChange = (e) => {
    setAvisoPaso("");
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSeleccionarTema = (tema) => {
    setAvisoPaso("");
    setFormData((prev) => ({
      ...prev,
      asunto: tema,
    }));
  };

  const handleSeleccionarSituacion = (sit) => {
    setAvisoPaso("");
    setFormData((prev) => ({
      ...prev,
      situacion: sit,
    }));
  };

  const validarPasoActual = () => {
    if (pasoActual === 0) {
      if (!formData.nombre.trim() || !formData.correo.trim()) {
        setAvisoPaso(
          "Por favor completa tu nombre completo y correo electrónico para continuar."
        );
        return false;
      }
      const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.correo.trim()
      );
      if (!emailValido) {
        setAvisoPaso("Escribe un correo electrónico válido para continuar.");
        return false;
      }
    }
    setAvisoPaso("");
    return true;
  };

  const handleSiguientePaso = () => {
    if (!validarPasoActual()) return;
    if (pasoActual < totalPasos - 1) {
      setPasoActual((prev) => prev + 1);
    }
  };

  const handleAnteriorPaso = () => {
    setAvisoPaso("");
    if (pasoActual > 0) {
      setPasoActual((prev) => prev - 1);
    }
  };

  const handleIrAPaso = (indice) => {
    if (indice > pasoActual && !validarPasoActual()) return;
    setAvisoPaso("");
    setPasoActual(indice);
  };

  const handleCopiarDireccion = () => {
    navigator.clipboard.writeText("16 De Agosto, Bonao 42000");
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nombre.trim() || !formData.correo.trim()) {
      setPasoActual(0);
      setAvisoPaso("Completa tu nombre y correo electrónico antes de enviar.");
      return;
    }

    if (!formData.asunto.trim() || !formData.mensaje.trim()) {
      setPasoActual(totalPasos - 1);
      setAvisoPaso("Completa el asunto y el mensaje antes de enviar.");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);
    setAvisoPaso("");

    const prefijoModo =
      modoActivo === "cita"
        ? `[Solicitud de Cita - ${formData.modalidadCita}]`
        : modoActivo === "informacion"
        ? `[Solicitud de Información]`
        : `[Mensaje]`;

    const asuntoFinal = `${prefijoModo} ${formData.asunto}`;

    const detallesExtra = [
      formData.telefono ? `Teléfono: ${formData.telefono}` : null,
      `Situación: ${formData.situacion}`,
      `Canal preferido: ${formData.preferenciaContacto}`,
      modoActivo === "cita"
        ? `Fecha deseada: ${formData.fechaCita || "Por coordinar"} | Franja: ${
            formData.horaCita
          } | Modalidad: ${formData.modalidadCita}`
        : null,
    ]
      .filter(Boolean)
      .join(" · ");

    const mensajeCompleto = detallesExtra
      ? `${formData.mensaje}\n\n---\n${detallesExtra}`
      : formData.mensaje;

    try {
      await emailjs.send(
        "service_sd1n69h", // Reemplaza con tu Service ID de EmailJS
        "template_rxpva3n", // Reemplaza con tu Template ID de EmailJS
        {
          name: formData.nombre,
          email: formData.correo,
          subject: asuntoFinal,
          message: mensajeCompleto,
        },
        "VsCYH7sqq0ZCeJhK-" // Reemplaza con tu Public Key de EmailJS
      );

      setSubmitStatus("success");
      setPasoActual(0);
      setFormData({
        nombre: "",
        correo: "",
        telefono: "",
        preferenciaContacto: "Correo o WhatsApp",
        situacion: "Explorando opciones",
        asunto: "",
        mensaje: "",
        fechaCita: "",
        horaCita: "Mañana (9:00 AM - 12:00 PM)",
        modalidadCita: "Presencial en oficina",
      });

      setTimeout(() => setSubmitStatus(null), 6000);
    } catch (error) {
      console.error("Error al enviar:", error);
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus(null), 6000);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Desplazamiento suave según hash en URL (mapa o contacto)
  useEffect(() => {
    if (location.hash === "#mapa") {
      setTimeout(() => {
        const mapa = document.getElementById("mapa");
        if (mapa) mapa.scrollIntoView({ behavior: "smooth" });
      }, 300);
      return;
    }

    const section = document.getElementById("contacto");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  // Función para ir al mapa al hacer clic en ubicación
  const irAlMapa = () => {
    const mapa = document.getElementById("mapa");
    if (mapa) {
      mapa.scrollIntoView({ behavior: "smooth" });
    }
  };

  const zonaActualObj =
    ZONAS_MAPA.find((z) => z.id === zonaActiva) || ZONAS_MAPA[0];

  return (
    <>
      <section className="contacto-section" id="contacto">
        <div className="contacto-overlay">
          {/* CABECERA SUPERIOR FIJA: TÍTULO EN GRANDE + DATOS FIJOS */}
          <header className="contacto-cabecera-fija">
            <div className="contacto-titulo-bloque">
              <span className="contacto-badge">Atención directa y clara</span>
              <h1 className="titulo-contacto">Contáctanos</h1>
              <p className="contacto-descripcion">
                Elige lo que necesitas hoy y avanza paso a paso. Nuestros datos
                de contacto están siempre disponibles aquí arriba.
              </p>
            </div>

            <div className="barra-detalles-fijos">
              <div className="dato-fijo-card pastel-menta">
                <div className="icono-fijo-wrap">
                  <FontAwesomeIcon icon={faPhoneAlt} className="icono-fijo" />
                </div>
                <div className="dato-fijo-texto">
                  <span>Teléfono</span>
                  <a
                    onClick={() => setShowPhoneOptions(true)}
                    className="telefono-fisico"
                  >
                    +1 829-345-7362
                  </a>
                  <small>Llamar o WhatsApp</small>
                </div>
              </div>

              <div className="dato-fijo-card pastel-lavanda">
                <div className="icono-fijo-wrap">
                  <FontAwesomeIcon icon={faEnvelope} className="icono-fijo" />
                </div>
                <div className="dato-fijo-texto">
                  <span>Correo Electrónico</span>
                  <p className="dato-principal">Info@grupodimher.com</p>
                  <small>Atención por correo</small>
                </div>
              </div>

              <div className="dato-fijo-card pastel-durazno">
                <div className="icono-fijo-wrap">
                  <FontAwesomeIcon
                    icon={faMapMarkerAlt}
                    className="icono-fijo"
                  />
                </div>
                <div className="dato-fijo-texto">
                  <span>Ubicación</span>
                  <p
                    className="dato-principal ubicacion-link"
                    style={{ cursor: "pointer" }}
                    onClick={irAlMapa}
                  >
                    16 De Agosto, Bonao 42000
                  </p>
                  <div className="acciones-fijas">
                    <button
                      type="button"
                      className="btn-mini-suave"
                      onClick={handleCopiarDireccion}
                    >
                      <FontAwesomeIcon icon={copiado ? faCheck : faCopy} />
                      {copiado ? "Copiada" : "Copiar"}
                    </button>
                    <button
                      type="button"
                      className="btn-mini-suave"
                      onClick={irAlMapa}
                    >
                      Ver mapa
                    </button>
                  </div>
                </div>
              </div>

              <div className="dato-fijo-card pastel-cielo">
                <div className="icono-fijo-wrap">
                  <FontAwesomeIcon icon={faClock} className="icono-fijo" />
                </div>
                <div className="dato-fijo-texto">
                  <span>Horario</span>
                  <p className="dato-principal">Lun – Vie · 8:00 AM – 6:00 PM</p>
                  <small>Sábados · 9:00 AM – 1:00 PM</small>
                </div>
              </div>
            </div>
          </header>

          {showPhoneOptions && (
            <div
              className="phone-modal"
              onClick={() => setShowPhoneOptions(false)}
            >
              <div
                className="phone-modal-content"
                onClick={(e) => e.stopPropagation()}
              >
                <h4>¿Cómo deseas comunicarte?</h4>
                <p className="modal-sub">
                  Selecciona tu canal preferido de contacto inmediato
                </p>
                <a href="tel:+18293456741" className="phone-btn">
                  📞 Llamar ahora
                </a>
                <a
                  href="https://api.whatsapp.com/send/?phone=18098327894&text&type=phone_number&app_absent=0&wame_ctl=1"
                  className="whatsapp-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  🟢 Chatear por WhatsApp
                </a>
                <button
                  type="button"
                  className="close-btn"
                  onClick={() => setShowPhoneOptions(false)}
                >
                  Cancelar
                </button>
              </div>
            </div>
          )}

          {/* SELECTOR DE OPCIÓN PRINCIPAL (MENSAJE / CITA / INFORMACIÓN) */}
          <div className="modos-grid" role="tablist">
            {MODOS_CONTACTO.map((modo) => {
              const activa = modoActivo === modo.id;
              return (
                <button
                  key={modo.id}
                  type="button"
                  role="tab"
                  aria-selected={activa}
                  className={`modo-card ${activa ? "activa" : ""}`}
                  onClick={() => handleSeleccionarModo(modo.id)}
                >
                  <div className="modo-icon-box">
                    <FontAwesomeIcon icon={modo.icon} />
                  </div>
                  <div className="modo-texto">
                    <strong>{modo.titulo}</strong>
                    <span>{modo.descripcion}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* FORMULARIO DESPLAZABLE POR PASOS DENTRO DEL CONTENEDOR */}
          <div className="pasos-contenedor">
            <div className="pasos-topbar">
              <div>
                <span className="paso-etiqueta">{pasoInfo.subtitulo}</span>
                <h2 className="paso-titulo-actual">{pasoInfo.titulo}</h2>
              </div>

              <div className="paso-contador">
                Paso {pasoActual + 1} de {totalPasos}
              </div>
            </div>

            {/* Barra de progreso suave */}
            <div className="barra-progreso">
              <div
                className="barra-progreso-relleno"
                style={{
                  width: `${((pasoActual + 1) / totalPasos) * 100}%`,
                }}
              />
            </div>

            {submitStatus === "success" && (
              <div className="alerta-estado exito">
                ✅ Mensaje enviado correctamente. Gracias por comunicarte con
                nosotros.
              </div>
            )}

            {submitStatus === "error" && (
              <div className="alerta-estado error">
                ❌ Error al enviar el mensaje, inténtalo nuevamente.
              </div>
            )}

            {avisoPaso && (
              <div className="alerta-estado aviso">{avisoPaso}</div>
            )}

            <form className="form-pasos" onSubmit={handleSubmit}>
              <div className="escenario-paso-wrapper">
                {totalPasos > 1 && (
                  <button
                    type="button"
                    className="flecha-paso izquierda"
                    onClick={handleAnteriorPaso}
                    disabled={pasoActual === 0 || isSubmitting}
                    aria-label="Paso anterior"
                    title="Paso anterior"
                  >
                    <FontAwesomeIcon icon={faChevronLeft} />
                  </button>
                )}

                <div className="escenario-paso">
                  {/* ===== MODO: ENVIAR MENSAJE ===== */}
                  {modoActivo === "mensaje" && pasoActual === 0 && (
                    <div className="paso-panel">
                      <div className="grid-dos-campos">
                        <div className="campo">
                          <label>Nombre Completo</label>
                          <input
                            type="text"
                            name="nombre"
                            value={formData.nombre}
                            onChange={handleChange}
                            placeholder="Escribe tu nombre completo"
                            required
                            disabled={isSubmitting}
                          />
                        </div>

                        <div className="campo">
                          <label>Correo Electrónico</label>
                          <input
                            type="email"
                            name="correo"
                            value={formData.correo}
                            onChange={handleChange}
                            placeholder="correo@.com"
                            required
                            disabled={isSubmitting}
                          />
                        </div>
                      </div>

                      <div className="grid-dos-campos">
                        <div className="campo">
                          <label>Teléfono (opcional)</label>
                          <input
                            type="tel"
                            name="telefono"
                            value={formData.telefono}
                            onChange={handleChange}
                            placeholder="+1 809-000-0000"
                            disabled={isSubmitting}
                          />
                        </div>

                        <div className="campo">
                          <label>Canal preferido de respuesta</label>
                          <select
                            name="preferenciaContacto"
                            value={formData.preferenciaContacto}
                            onChange={handleChange}
                            disabled={isSubmitting}
                          >
                            <option value="Correo o WhatsApp">
                              Correo o WhatsApp
                            </option>
                            <option value="Correo electrónico">
                              Correo electrónico
                            </option>
                            <option value="Llamada telefónica">
                              Llamada telefónica
                            </option>
                            <option value="WhatsApp">WhatsApp</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {modoActivo === "mensaje" && pasoActual === 1 && (
                    <div className="paso-panel">
                      <div className="campo">
                        <label>Asunto</label>
                        <input
                          type="text"
                          name="asunto"
                          value={formData.asunto}
                          onChange={handleChange}
                          placeholder="Motivo del mensaje"
                          required
                          disabled={isSubmitting}
                        />
                      </div>

                      <div className="campo">
                        <label>Mensaje</label>
                        <textarea
                          name="mensaje"
                          value={formData.mensaje}
                          onChange={handleChange}
                          placeholder="Escribe tu mensaje aquí"
                          rows="6"
                          required
                          disabled={isSubmitting}
                        ></textarea>
                      </div>
                    </div>
                  )}

                  {/* ===== MODO: SOLICITAR CITA (3 PASOS) ===== */}
                  {modoActivo === "cita" && pasoActual === 0 && (
                    <div className="paso-panel">
                      <div className="grid-dos-campos">
                        <div className="campo">
                          <label>Nombre Completo</label>
                          <input
                            type="text"
                            name="nombre"
                            value={formData.nombre}
                            onChange={handleChange}
                            placeholder="Escribe tu nombre completo"
                            required
                            disabled={isSubmitting}
                          />
                        </div>

                        <div className="campo">
                          <label>Correo Electrónico</label>
                          <input
                            type="email"
                            name="correo"
                            value={formData.correo}
                            onChange={handleChange}
                            placeholder="correo@.com"
                            required
                            disabled={isSubmitting}
                          />
                        </div>
                      </div>

                      <div className="grid-dos-campos">
                        <div className="campo">
                          <label>Teléfono de contacto</label>
                          <input
                            type="tel"
                            name="telefono"
                            value={formData.telefono}
                            onChange={handleChange}
                            placeholder="+1 809-000-0000"
                            disabled={isSubmitting}
                          />
                        </div>

                        <div className="campo">
                          <label>Confirmación preferida</label>
                          <select
                            name="preferenciaContacto"
                            value={formData.preferenciaContacto}
                            onChange={handleChange}
                            disabled={isSubmitting}
                          >
                            <option value="Correo o WhatsApp">
                              Correo o WhatsApp
                            </option>
                            <option value="WhatsApp">WhatsApp</option>
                            <option value="Llamada telefónica">
                              Llamada telefónica
                            </option>
                            <option value="Correo electrónico">
                              Correo electrónico
                            </option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {modoActivo === "cita" && pasoActual === 1 && (
                    <div className="paso-panel">
                      <div className="grid-tres-campos">
                        <div className="campo">
                          <label>Fecha tentativa</label>
                          <input
                            type="date"
                            name="fechaCita"
                            value={formData.fechaCita}
                            onChange={handleChange}
                            disabled={isSubmitting}
                          />
                        </div>

                        <div className="campo">
                          <label>Franja horaria</label>
                          <select
                            name="horaCita"
                            value={formData.horaCita}
                            onChange={handleChange}
                            disabled={isSubmitting}
                          >
                            <option value="Mañana (9:00 AM - 12:00 PM)">
                              Mañana (9:00 AM - 12:00 PM)
                            </option>
                            <option value="Tarde (2:00 PM - 5:30 PM)">
                              Tarde (2:00 PM - 5:30 PM)
                            </option>
                            <option value="Sábado por la mañana">
                              Sábado por la mañana
                            </option>
                          </select>
                        </div>

                        <div className="campo">
                          <label>Modalidad</label>
                          <select
                            name="modalidadCita"
                            value={formData.modalidadCita}
                            onChange={handleChange}
                            disabled={isSubmitting}
                          >
                            <option value="Presencial en oficina">
                              Presencial en oficina
                            </option>
                            <option value="Llamada de asesoría">
                              Llamada de asesoría
                            </option>
                       
                          </select>
                        </div>
                      </div>

                      <div className="resumen-cita-suave">
                        <strong>Disponibilidad de atención:</strong> Lunes a
                        viernes de 8:00 AM a 6:00 PM y sábados de 9:00 AM a
                        1:00 PM. Te confirmaremos la disponibilidad exacta.
                      </div>
                    </div>
                  )}

                  {modoActivo === "cita" && pasoActual === 2 && (
                    <div className="paso-panel">
                      <div className="campo">
                        <label>Asunto o motivo de la cita</label>
                        <input
                          type="text"
                          name="asunto"
                          value={formData.asunto}
                          onChange={handleChange}
                          placeholder="Ej. Asesoría sobre proyecto, revisión de planes..."
                          required
                          disabled={isSubmitting}
                        />
                      </div>

                      <div className="campo">
                        <label>Detalles adicionales para la reunión</label>
                        <textarea
                          name="mensaje"
                          value={formData.mensaje}
                          onChange={handleChange}
                          placeholder="Cuéntanos brevemente qué te gustaría revisar durante la cita..."
                          rows="5"
                          required
                          disabled={isSubmitting}
                        ></textarea>
                      </div>
                    </div>
                  )}

                  {/* ===== MODO: PEDIR INFORMACIÓN (2 PASOS) ===== */}
                  {modoActivo === "informacion" && pasoActual === 0 && (
                    <div className="paso-panel">
                      <div className="bloque-opciones-rapidas">
                        <span className="etiqueta-chips">
                          Selecciona un tema rápido (opcional):
                        </span>
                        <div className="chips-grid">
                          {TEMAS_INFORMACION.map((tema) => (
                            <button
                              key={tema}
                              type="button"
                              className={`chip-opcion ${
                                formData.asunto === tema ? "activo" : ""
                              }`}
                              onClick={() => handleSeleccionarTema(tema)}
                              disabled={isSubmitting}
                            >
                              {tema}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid-dos-campos">
                        <div className="campo">
                          <label>Nombre Completo</label>
                          <input
                            type="text"
                            name="nombre"
                            value={formData.nombre}
                            onChange={handleChange}
                            placeholder="Escribe tu nombre completo"
                            required
                            disabled={isSubmitting}
                          />
                        </div>

                        <div className="campo">
                          <label>Correo Electrónico</label>
                          <input
                            type="email"
                            name="correo"
                            value={formData.correo}
                            onChange={handleChange}
                            placeholder="correo@.com"
                            required
                            disabled={isSubmitting}
                          />
                        </div>
                      </div>

                      <div className="campo">
                        <label>Asunto o tema a consultar</label>
                        <input
                          type="text"
                          name="asunto"
                          value={formData.asunto}
                          onChange={handleChange}
                          placeholder="Motivo de tu solicitud de información"
                          required
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>
                  )}

                  {modoActivo === "informacion" && pasoActual === 1 && (
                    <div className="paso-panel">
                      <div className="bloque-opciones-rapidas">
                        <span className="etiqueta-chips">
                          ¿En qué situación te encuentras?
                        </span>
                        <div className="chips-grid">
                          {SITUACIONES_CLIENTE.map((sit) => (
                            <button
                              key={sit}
                              type="button"
                              className={`chip-opcion ${
                                formData.situacion === sit ? "activo" : ""
                              }`}
                              onClick={() => handleSeleccionarSituacion(sit)}
                              disabled={isSubmitting}
                            >
                              {sit}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid-dos-campos">
                        <div className="campo">
                          <label>Teléfono (opcional)</label>
                          <input
                            type="tel"
                            name="telefono"
                            value={formData.telefono}
                            onChange={handleChange}
                            placeholder="+1 809-000-0000"
                            disabled={isSubmitting}
                          />
                        </div>

                        <div className="campo">
                          <label>¿Cómo prefieres recibir la información?</label>
                          <select
                            name="preferenciaContacto"
                            value={formData.preferenciaContacto}
                            onChange={handleChange}
                            disabled={isSubmitting}
                          >
                            <option value="Correo o WhatsApp">
                              Correo o WhatsApp
                            </option>
                            <option value="Correo electrónico">
                              Correo electrónico
                            </option>
                            <option value="WhatsApp">WhatsApp</option>
                            <option value="Llamada telefónica">
                              Llamada telefónica
                            </option>
                          </select>
                        </div>
                      </div>

                      <div className="campo">
                        <label>Detalles o preguntas específicas</label>
                        <textarea
                          name="mensaje"
                          value={formData.mensaje}
                          onChange={handleChange}
                          placeholder="Escribe qué información necesitas y cualquier duda adicional..."
                          rows="4"
                          required
                          disabled={isSubmitting}
                        ></textarea>
                      </div>
                    </div>
                  )}
                </div>

                {totalPasos > 1 && (
                  <button
                    type="button"
                    className="flecha-paso derecha"
                    onClick={handleSiguientePaso}
                    disabled={pasoActual === totalPasos - 1 || isSubmitting}
                    aria-label="Paso siguiente"
                    title="Paso siguiente"
                  >
                    <FontAwesomeIcon icon={faChevronRight} />
                  </button>
                )}
              </div>

              {/* CONTROLES INFERIORES: BOTONES + PUNTITOS DE NAVEGACIÓN */}
              <div className="pasos-footer">
                <div className="botones-paso-fila">
                  {pasoActual > 0 ? (
                    <button
                      type="button"
                      className="btn-paso-secundario"
                      onClick={handleAnteriorPaso}
                      disabled={isSubmitting}
                    >
                      <FontAwesomeIcon icon={faArrowLeft} />
                      <span>Anterior</span>
                    </button>
                  ) : (
                    <div />
                  )}

                  {pasoActual < totalPasos - 1 ? (
                    <button
                      type="button"
                      className="btn-paso-siguiente"
                      onClick={handleSiguientePaso}
                      disabled={isSubmitting}
                    >
                      <span>Siguiente paso</span>
                      <FontAwesomeIcon icon={faArrowRight} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="btn-enviar"
                      disabled={isSubmitting}
                    >
                      {isSubmitting
                        ? "Enviando..."
                        : modoActivo === "cita"
                        ? "Solicitar Cita"
                        : modoActivo === "informacion"
                        ? "Pedir Información"
                        : "Enviar Mensaje"}
                    </button>
                  )}
                </div>

                {/* Puntitos desplazables */}
                <div
                  className="puntitos-pasos"
                  role="tablist"
                  aria-label="Pasos del formulario"
                >
                  {modoConfig.pasos.map((p, idx) => (
                    <button
                      key={p.titulo}
                      type="button"
                      className={`puntito-btn ${
                        pasoActual === idx ? "activo" : ""
                      }`}
                      onClick={() => handleIrAPaso(idx)}
                      aria-label={`Ir a ${p.titulo}`}
                      title={p.titulo}
                    />
                  ))}
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

 <section className="mapa-fondo" id="mapa">
        <div className="mapa-flujo-libre">
          <div className="mapa-encabezado-liso">
            <div className="mapa-titulo-grupo">
              <span className="mapa-badge-liso">
                Bonao, República Dominicana
              </span>
              <h2 className="titulo-mapa">Nuestra Ubicación</h2>
              <p className="mapa-subtitulo-intro">
                Conoce cómo llegar, moverte por la zona y coordinar tu visita
                sin rodeos.
              </p>
            </div>

            <div
              className="mapa-tabs-lisos"
              role="tablist"
              aria-label="Información de ubicación"
            >
              {ZONAS_MAPA.map((zona) => (
                <button
                  key={zona.id}
                  type="button"
                  role="tab"
                  aria-selected={zonaActiva === zona.id}
                  className={`mapa-tab-liso ${
                    zonaActiva === zona.id ? "activa" : ""
                  }`}
                  onClick={() => setZonaActiva(zona.id)}
                >
                  <FontAwesomeIcon icon={faCompass} />
                  <span>{zona.titulo}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mapa-cuerpo-editorial">
            <div className="mapa-wrapper">
              <iframe
                title="Ubicación de Grupo Dimher"
                src="https://www.google.com/maps?q=18.944135665893555,-70.4107894897461&z=17&hl=es&output=embed"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            <div
              key={zonaActualObj.id}
              className="mapa-texto-liso mapa-transicion-suave"
            >
              <span className="detalle-tag-liso">{zonaActualObj.badge}</span>
              <h3>{zonaActualObj.titulo}</h3>
              <p className="detalle-subtitulo-liso">{zonaActualObj.subtitulo}</p>
              <p className="detalle-texto-liso">{zonaActualObj.detalle}</p>

              <div className="detalle-lista-lisa">
                <div className="linea-dato-lisa">
                  <strong>Dirección</strong>
                  <span>16 De Agosto, Bonao 42000</span>
                </div>
                <div className="linea-dato-lisa">
                  <strong>Horario / Dato</strong>
                  <span>{zonaActualObj.horario}</span>
                </div>
                <div className="linea-dato-lisa">
                  <strong>{zonaActualObj.extraLabel}</strong>
                  <span>{zonaActualObj.extraTexto}</span>
                </div>
              </div>

              <div className="mapa-acciones-liso">
                <a
                  href="https://www.google.com/maps?q=18.944135665893555,-70.4107894897461&z=17&hl=es"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-mapa-externo"
                >
                  <span>Abrir en Google Maps</span>
                  <FontAwesomeIcon icon={faExternalLinkAlt} />
                </a>
                <button
                  type="button"
                  className="btn-mapa-secundario"
                  onClick={handleCopiarDireccion}
                >
                  <FontAwesomeIcon icon={copiado ? faCheck : faCopy} />
                  <span>
                    {copiado ? "Dirección copiada" : "Copiar dirección"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contacto;