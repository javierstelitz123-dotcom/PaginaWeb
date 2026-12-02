import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronDown,
  faSearch,
  faPaperPlane,
  faCoins,
  faMapMarkerAlt,
  faCheckCircle,
  faCompass,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import "./FAQ.css";

const preguntasFrecuentes = [
  {
    id: 1,
    pregunta: "¿Qué es la inversión inmobiliaria?",
    respuesta:
      "Es la adquisición, gestión o comercialización de bienes raíces —como solares, apartamentos y desarrollos especializados— con el objetivo de construir patrimonio a largo plazo y generar rentabilidad.",
  },
  {
    id: 2,
    pregunta: "¿Qué tipos de proyectos y propiedades manejan?",
    respuesta:
      "Desarrollamos y gestionamos propuestas residenciales, solares urbanizados en zonas de crecimiento y conceptos diferenciados como Habitun (nuestro proyecto de soto), adaptados a distintos perfiles de inversionista.",
  },
  {
    id: 3,
    pregunta: "¿En qué moneda se cotizan los proyectos?",
    respuesta:
      "La mayoría de nuestros proyectos se manejan en pesos dominicanos (RD$). Únicamente Habitun, nuestro proyecto de soto, se cotiza en dólares estadounidenses (USD).",
  },
  {
    id: 4,
    pregunta: "¿Cómo es el proceso para iniciar una separación o inversión?",
    respuesta:
      "Iniciamos con una conversación personalizada para conocer tus objetivos y presupuesto, te presentamos las opciones disponibles en RD$ o USD según corresponda y te acompañamos paso a paso hasta formalizar.",
  },
  {
    id: 5,
    pregunta: "¿Dónde se ubican sus desarrollos?",
    respuesta:
      "Contamos con presencia en zonas estratégicas y de creciente plusvalía como Bonao (Monseñor Nouel), Nagua y otras ubicaciones seleccionadas del país.",
  },
  {
    id: 6,
    pregunta: "¿Cómo garantizan la seguridad jurídica de la operación?",
    respuesta:
      "Cada etapa cuenta con acompañamiento claro, documentación transparente y procesos estructurados para brindar confianza y respaldo en cada decisión.",
  },
  {
    id: 7,
    pregunta: "¿Puedo recibir asesoría si resido fuera del país?",
    respuesta:
      "Sí. Facilitamos seguimiento remoto, envío de información detallada y atención cercana para clientes en el exterior que deseen invertir con respaldo local.",
  },
];

function FAQ() {
  const [openFAQ, setOpenFAQ] = useState(1);
  const [busqueda, setBusqueda] = useState("");

  // Formulario de consulta rápida
  const [nuevaDuda, setNuevaDuda] = useState({
    nombre: "",
    contacto: "",
    pregunta: "",
  });
  const [enviado, setEnviado] = useState(false);

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  const preguntasFiltradas = preguntasFrecuentes.filter((item) => {
    const texto = busqueda.toLowerCase();
    return (
      item.pregunta.toLowerCase().includes(texto) ||
      item.respuesta.toLowerCase().includes(texto)
    );
  });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!nuevaDuda.pregunta.trim()) return;
    setEnviado(true);
    setTimeout(() => {
      setNuevaDuda({ nombre: "", contacto: "", pregunta: "" });
    }, 250);
  };

  return (
    <div className="faq-page">
      {/* ==== 1. HERO ELEGANTE Y AMPLIO ==== */}
      <header className="faq-hero">
        <div className="faq-hero-inner">
          <span className="faq-eyebrow">
            <FontAwesomeIcon icon={faCompass} /> Preguntas Frecuentes
          </span>

          <h1 className="faq-hero-titulo">
            <span className="grupo">Grupo</span>{" "}
            <span className="dimher">Dimher</span>
          </h1>

          <h2 className="faq-hero-subtitulo">
            Claridad y acompañamiento en cada decisión
          </h2>

          <p className="faq-hero-descripcion">
            Encuentra respuestas claras sobre inversión inmobiliaria, nuestros
            desarrollos en pesos y nuestro proyecto <strong>Habitun</strong> en
            dólares.
          </p>

          <div className="faq-search-row">
            <div className="faq-search-box">
              <FontAwesomeIcon icon={faSearch} className="faq-search-icon" />
              <input
                type="text"
                className="faq-search-input"
                placeholder="Buscar por tema, moneda, Habitun, financiamiento o ubicación..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>

            {busqueda && (
              <button
                type="button"
                className="faq-search-clear"
                onClick={() => setBusqueda("")}
                aria-label="Limpiar búsqueda"
              >
                Limpiar
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ==== 2. ACORDEÓN EDITORIAL ==== */}
      <section className="faq-list-section">
        <div className="faq-container">
          {preguntasFiltradas.length > 0 ? (
            <div className="faq-items-stack">
              {preguntasFiltradas.map((item) => {
                const isOpen = openFAQ === item.id;
                return (
                  <article
                    key={item.id}
                    className={`faq-item ${isOpen ? "open" : ""}`}
                  >
                    <button
                      type="button"
                      className="faq-pregunta-btn"
                      onClick={() => toggleFAQ(item.id)}
                      aria-expanded={isOpen}
                    >
                      <div className="faq-pregunta-contenido">
                        <span className="faq-pregunta-texto">
                          {item.pregunta}
                        </span>
                      </div>

                      <span
                        className={`faq-chevron ${isOpen ? "rotated" : ""}`}
                      >
                        <FontAwesomeIcon icon={faChevronDown} />
                      </span>
                    </button>

                    <div
                      className={`faq-respuesta-panel ${isOpen ? "open" : ""}`}
                    >
                      <div className="faq-respuesta-inner">
                        <p>{item.respuesta}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="faq-vacio">
              <h3>No encontramos coincidencias para tu búsqueda</h3>
              <p>
                Intenta con otra palabra o envíanos tu pregunta directamente más
                abajo.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ==== 4. FORMULARIO DE PREGUNTA DIRECTA ==== */}
<section className="faq-consulta-section">
  <div className="faq-consulta-grid">
    <div className="faq-consulta-info">
      <h2>¿Tienes una duda puntual?</h2>
      <p>
        Escríbenos tu consulta y nuestro equipo te brindará información
        clara sobre disponibilidad, planes o visitas.
      </p>

      <ul className="consulta-puntos">

      </ul>
    </div>

    <form className="faq-consulta-form" onSubmit={handleFormSubmit}>
      {enviado ? (
        <div className="consulta-exito">
          <FontAwesomeIcon icon={faCheckCircle} className="exito-icono" />
          <h3>Consulta registrada</h3>
          <p>
            Gracias por escribirnos. Te responderemos a la brevedad con
            los detalles de tu consulta.
          </p>
          <button
            type="button"
            className="consulta-nueva-btn"
            onClick={() => setEnviado(false)}
          >
            Enviar otra pregunta
          </button>
        </div>
      ) : (
        <>
          <div className="form-fila-doble">
            <div className="campo-grupo">
              <label htmlFor="faq-nombre">Nombre completo</label>
              <input
                id="faq-nombre"
                type="text"
                placeholder="Tu nombre"
                required
                value={nuevaDuda.nombre}
                onChange={(e) =>
                  setNuevaDuda({ ...nuevaDuda, nombre: e.target.value })
                }
              />
            </div>

            <div className="campo-grupo">
              <label htmlFor="faq-contacto">Correo o teléfono</label>
              <input
                id="faq-contacto"
                type="text"
                placeholder="correo@ejemplo.com o teléfono"
                required
                value={nuevaDuda.contacto}
                onChange={(e) =>
                  setNuevaDuda({ ...nuevaDuda, contacto: e.target.value })
                }
              />
            </div>
          </div>

          <div className="campo-grupo">
            <label htmlFor="faq-pregunta">Tu pregunta</label>
            <textarea
              id="faq-pregunta"
              rows="4"
              placeholder="Escribe aquí lo que deseas consultar..."
              required
              value={nuevaDuda.pregunta}
              onChange={(e) =>
                setNuevaDuda({ ...nuevaDuda, pregunta: e.target.value })
              }
            />
          </div>

          <button type="submit" className="consulta-enviar-btn">
            Enviar pregunta <FontAwesomeIcon icon={faPaperPlane} />
          </button>
        </>
      )}
    </form>
  </div>
</section>

      {/* ==== 5. CIERRE DE CONTACTO ==== */}
      <section className="faq-cierre-section">
        <div className="faq-cierre-caja">
          <h2>¿Prefieres conversar directamente con nosotros?</h2>
          <p>
            Estamos disponibles para asesorarte sobre nuestros proyectos y
            resolver cualquier inquietud adicional.
          </p>
          <Link to="/contacto#contacto" className="faq-cierre-btn">
            Ir a contacto
          </Link>
        </div>
      </section>
    </div>
  );
}

export default FAQ;