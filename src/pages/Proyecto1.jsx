import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Proyecto1.css";
import {
  MapPin,
  Home,
  Ruler,
  Building2,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Check,
  Copy,
  Maximize2,
  X,
  Compass,
  Calculator,
  Sparkles,
  Layers,
  ShieldCheck,
  Trees,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
  FaArrowLeft,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

/* ================= IMÁGENES ORIGINALES DE PARAISO ESCONDIDO ================= */
import Paraiso from "../assets/Paraiso.webp";
import Paraiso2 from "../assets/paraiso2.jpg";
import Paraiso3 from "../assets/paraiso4.jpg";

const GALERIA_PARAISO = [
  {
    src: Paraiso,
    titulo: "Vista aérea panorámica del desarrollo y áreas verdes",
    etiqueta: "Vista Panorámica",
    descripcion:
      "Distribución amplia de lotes rodeados de vegetación natural y horizonte abierto en Bonao.",
  },
  {
    src: Paraiso2,
    titulo: "Trazado vial y parcelas frente a las montañas",
    etiqueta: "Trazado y Lotes",
    descripcion:
      "Lotes de formato amplio desde 519.55 m² organizados con accesos definidos y entorno sereno.",
  },
  {
    src: Paraiso3,
    titulo: "Vías internas compactadas y cordillera de fondo",
    etiqueta: "Entorno Natural",
    descripcion:
      "Caminos internos en contacto directo con la naturaleza, ideales para vivir o invertir.",
  },
];

const METRAJE_MINIMO = 519.55;
const PRECIO_METRO = 65;
const INICIAL_MINIMO = 2000;
const CUOTA_MINIMA = 200;

const METRAJES_SUGERIDOS = [519.55, 750, 1000, 1500];

const PERFILES_PROYECTO = {
  vivir: {
    titulo: "Un entorno sereno para construir tu hogar",
    resumen:
      "Paraiso Escondido combina amplitud, aire fresco y vistas montañosas en Bonao, ofreciendo espacio suficiente para diseñar una residencia cómoda y rodeada de naturaleza.",
    puntos: [
      "Lotes amplios desde 519.55 mt para proyectar con libertad",
      "Ambiente tranquilo alejado del ruido urbano pero conectado",
      "Ubicado en la calle Los Pedregones, por los Tanques, detrás del Samán",
    ],
  },
  invertir: {
    titulo: "Entrada accesible y proyección de valor en US$",
    resumen:
      "Pensado para quienes buscan resguardar capital en tierra con condiciones claras desde el inicio, cotización por metro cuadrado definida y facilidades mensuales cómodas.",
    puntos: [
      "Precio transparente de US $65.00 por metro cuadrado",
      "Inicial desde US $2,000.00 para asegurar tu lote",
      "Cuotas mínimas desde US $200.00 adaptadas a tu planificación",
    ],
  },
};

const PASOS_ADQUISICION = [
  {
    numero: "01",
    titulo: "Conversa con un asesor",
    texto:
      "Cuéntanos si buscas tu lote para construir vivienda o como inversión patrimonial en Bonao.",
  },
  {
    numero: "02",
    titulo: "Recorre el terreno",
    texto:
      "Visitamos el proyecto en la calle Los Pedregones, por los Tanques, detrás del Samán, para que aprecies cada vista.",
  },
  {
    numero: "03",
    titulo: "Elige tu metraje",
    texto:
      "Selecciona entre los lotes disponibles desde 519.55 mt metros en adelante a US $65.00 el metro.",
  },
  {
    numero: "04",
    titulo: "Separa con inicial cómodo",
    texto:
      "Formaliza tu separación con inicial desde los US $2,000.00 y cuotas mínimas de US $200.00.",
  },
];

const PREGUNTAS_PROYECTO = [
  {
    id: 1,
    pregunta: "¿Dónde está ubicado exactamente Paraiso Escondido?",
    respuesta:
      "Está ubicado en Bonao, en la calle Los Pedregones, por los Tanques, detrás del Samán.",
  },
  {
    id: 2,
    pregunta: "¿Cuál es el tamaño mínimo de los lotes y el precio por metro?",
    respuesta:
      "Contamos con lotes desde 519.55 mt metros en adelante, con un precio por metro de US $65.00.",
  },
  {
    id: 3,
    pregunta: "¿Con cuánto se inicia y cuáles son las cuotas mínimas?",
    respuesta:
      "El inicial es desde los US $2,000.00 y puedes planificar pagos con cuotas mínimas de US $200.00.",
  },
  {
    id: 4,
    pregunta: "¿El proyecto está orientado a vivienda o a inversión?",
    respuesta:
      "Es ideal tanto para vivir como a modo de inversión. ¡Tú eliges el propósito de tu propiedad!",
  },
];

const fadeSuave = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const Proyecto1 = () => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [imagenActual, setImagenActual] = useState(0);
  const [lightboxAbierto, setLightboxAbierto] = useState(false);
  const [metrosSeleccionados, setMetrosSeleccionados] = useState(METRAJE_MINIMO);
  const [perfilActivo, setPerfilActivo] = useState("vivir");
  const [preguntaAbierta, setPreguntaAbierta] = useState(1);

  const currentUrl = window.location.href;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (!lightboxAbierto) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxAbierto(false);
      if (e.key === "ArrowRight") moverImagen(1);
      if (e.key === "ArrowLeft") moverImagen(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxAbierto]);

  const moverImagen = (direccion) => {
    setImagenActual((prev) => {
      const nueva = prev + direccion;
      if (nueva < 0) return GALERIA_PARAISO.length - 1;
      if (nueva >= GALERIA_PARAISO.length) return 0;
      return nueva;
    });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleVolver = () => {
    navigate(-1);
  };

  const irAGaleria = () => {
    document.getElementById("p1-galeria")?.scrollIntoView({ behavior: "smooth" });
  };

  const irACalculadora = () => {
    document
      .getElementById("p1-simulador")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const valorEstimadoTerreno = metrosSeleccionados * PRECIO_METRO;
  const saldoRestanteEstimado = Math.max(
    0,
    valorEstimadoTerreno - INICIAL_MINIMO
  );

  const formatoMoneda = (valor) =>
    `US $${valor.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const perfilActual = PERFILES_PROYECTO[perfilActivo];

  return (
    <article className="p1-page">
          {/* ================= 1. HERO PANTALLA COMPLETA ================= */}
      <header className="p1-hero">
        <img
          src={Paraiso}
          alt="Paraiso Escondido en Bonao"
          className="p1-hero-bg"
        />
        <div className="p1-hero-scrim" />

        <motion.div
          className="p1-hero-content"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <h1 className="p1-hero-title">Paraiso Escondido</h1>

          <p className="p1-hero-lead">
            Nuevo proyecto ¡Paraiso Escondido! Ideal tanto para vivir como a
            modo de inversión. ¡Tú eliges!
          </p>

          <div className="p1-hero-address">
            <MapPin size={20} className="p1-icon-peach" />
            <span>
              Ubicado en la calle Los Pedregones, por los Tanques, detrás del
              Samán.
            </span>
          </div>

          <div className="p1-hero-actions">
            <button
              type="button"
              className="p1-btn-peach"
              onClick={() => navigate("/contacto")}
            >
              <span>Estoy interesado</span>
              <ArrowUpRight size={19} />
            </button>

            <button type="button" className="p1-btn-glass" onClick={irAGaleria}>
              <span>Explorar galería ({GALERIA_PARAISO.length} vistas)</span>
            </button>

            <button
              type="button"
              className="p1-btn-glass"
              onClick={irACalculadora}
            >
              <Calculator size={18} />
              <span>Calcular inversión</span>
            </button>
          </div>
        </motion.div>

        <button
          type="button"
          className="p1-hero-scroll"
          aria-label="Ver más"
          onClick={() =>
            window.scrollBy({ top: window.innerHeight * 0.9, behavior: "smooth" })
          }
        >
          <ChevronDown size={26} />
        </button>
      </header>

      {/* ================= DATOS CLAVE (fuera del hero) ================= */}
      <section className="p1-kpi-section">
        <div className="p1-shell">
          <motion.div
            className="p1-kpi-strip"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeSuave}
          >
            <div className="p1-kpi-card p1-tone-blue">
              <span className="p1-kpi-tag">Metraje disponible</span>
              <strong className="p1-kpi-value">Desde 519.55 mt</strong>
              <p className="p1-kpi-note">Lotes de formato amplio</p>
            </div>

            <div className="p1-kpi-card p1-tone-peach">
              <span className="p1-kpi-tag">Precio por metro</span>
              <strong className="p1-kpi-value">US $65.00</strong>
              <p className="p1-kpi-note">Valor transparente por m²</p>
            </div>

            <div className="p1-kpi-card p1-tone-neutral">
              <span className="p1-kpi-tag">Inicial desde los</span>
              <strong className="p1-kpi-value">US $2,000.00</strong>
              <p className="p1-kpi-note">Para asegurar tu propiedad</p>
            </div>

            <div className="p1-kpi-card p1-tone-blue-soft">
              <span className="p1-kpi-tag">Cuotas mínimas</span>
              <strong className="p1-kpi-value">US $200.00</strong>
              <p className="p1-kpi-note">Facilidades de pago flexibles</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= 2. ENFOQUE INTERACTIVO: VIVIR O INVERTIR ================= */}
      <section className="p1-section p1-section-white">
        <div className="p1-shell p1-split-showcase">
          <motion.div
            className="p1-split-copy"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeSuave}
          >
            <span className="p1-kicker">Detalles del Proyecto</span>
            <h2 className="p1-h2">
              Amplitud, naturaleza y respaldo en el corazón de Bonao
            </h2>
            <p className="p1-body-lg">
              Ubicado en la calle Los Pedregones, por los Tanques, detrás del
              Samán, con lotes desde 519.55 mt metros en adelante, inicial de
              US $2,000.00, cuotas mínimas de US $200.00 y precio del metro en
              US $65.00.
            </p>

            {/* Selector dinámico de enfoque */}
            <div className="p1-profile-tabs" role="tablist" aria-label="Enfoque del proyecto">
              <button
                type="button"
                role="tab"
                aria-selected={perfilActivo === "vivir"}
                className={`p1-tab-btn ${perfilActivo === "vivir" ? "active" : ""}`}
                onClick={() => setPerfilActivo("vivir")}
              >
                <Home size={18} />
                <span>Para vivir</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={perfilActivo === "invertir"}
                className={`p1-tab-btn ${perfilActivo === "invertir" ? "active" : ""}`}
                onClick={() => setPerfilActivo("invertir")}
              >
                <Sparkles size={18} />
                <span>A modo de inversión</span>
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={perfilActivo}
                className="p1-profile-panel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <h3>{perfilActual.titulo}</h3>
                <p>{perfilActual.resumen}</p>
                <ul>
                  {perfilActual.puntos.map((punto) => (
                    <li key={punto}>
                      <Check size={18} className="p1-icon-peach" />
                      <span>{punto}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <motion.div
            className="p1-split-media"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeSuave}
          >
            <div className="p1-media-frame">
              <img
                src={Paraiso3}
                alt="Paraiso Escondido - Vías internas y vista a las montañas"
              />
              <div className="p1-media-caption-card">
                <span className="p1-caption-eyebrow">Bonao · Naturaleza abierta</span>
                <p>
                  Vías trazadas frente al paisaje montañoso, diseñadas para un
                  crecimiento ordenado.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= 3. CARACTERÍSTICAS Y ATRIBUTOS EN BENTO PASTEL ================= */}
      <section className="p1-section p1-section-soft">
        <div className="p1-shell">
          <div className="p1-section-head">
            <span className="p1-kicker">Características</span>
            <h2 className="p1-h2">
              Todo lo que define la experiencia de Paraiso Escondido
            </h2>
            <p className="p1-head-sub">
              Cada elemento ha sido concebido para ofrecer comodidad, orden
              urbanístico y valor duradero para tu familia o inversión.
            </p>
          </div>

          <div className="p1-bento-grid">
            <motion.div
              className="p1-bento-card p1-bento-blue"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeSuave}
            >
              <div className="p1-bento-icon">
                <Home size={26} />
              </div>
              <h3>Apartamentos modernos con acabados de primera</h3>
              <p>
                Concepto arquitectónico contemporáneo pensado para combinar
                estética limpia, durabilidad y confort diario.
              </p>
            </motion.div>

            <motion.div
              className="p1-bento-card p1-bento-peach"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeSuave}
            >
              <div className="p1-bento-icon">
                <Ruler size={26} />
              </div>
              <h3>Distribuciones cómodas y funcionales</h3>
              <p>
                Lotes desde 519.55 mt metros en adelante que permiten aprovechar
                cada metro con amplitud y privacidad.
              </p>
            </motion.div>

            <motion.div
              className="p1-bento-card p1-bento-white"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeSuave}
            >
              <div className="p1-bento-icon">
                <Building2 size={26} />
              </div>
              <h3>Parqueo privado y áreas sociales</h3>
              <p>
                Espacios pensados para la convivencia, el descanso familiar y la
                comodidad de residentes y visitantes.
              </p>
            </motion.div>

            <motion.div
              className="p1-bento-card p1-bento-blue"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeSuave}
            >
              <div className="p1-bento-icon">
                <MapPin size={26} />
              </div>
              <h3>Ubicado estratégicamente en Bonao</h3>
              <p>
                En la calle Los Pedregones, por los Tanques, detrás del Samán,
                con acceso práctico y entorno natural privilegiado.
              </p>
            </motion.div>

            <motion.div
              className="p1-bento-card p1-bento-white"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeSuave}
            >
              <div className="p1-bento-icon">
                <Trees size={26} />
              </div>
              <h3>Entorno rodeado de vegetación</h3>
              <p>
                Paisaje abierto de praderas verdes y vista directa a las montañas
                de la provincia Monseñor Nouel.
              </p>
            </motion.div>

            <motion.div
              className="p1-bento-card p1-bento-peach"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeSuave}
            >
              <div className="p1-bento-icon">
                <ShieldCheck size={26} />
              </div>
              <h3>Condiciones comerciales claras</h3>
              <p>
                Precio definido de US $65.00 por metro, inicial desde los
                US $2,000.00 y cuotas mínimas de US $200.00.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= 4. GALERÍA PANORÁMICA INTERACTIVA ================= */}
      <section id="p1-galeria" className="p1-section p1-section-white">
        <div className="p1-shell">
          <div className="p1-gallery-topbar">
            <div>
              <span className="p1-kicker">Recorrido Visual</span>
              <h2 className="p1-h2">Conoce cada espacio de Paraiso Escondido</h2>
            </div>

            <div className="p1-gallery-controls-top">
              {GALERIA_PARAISO.map((item, idx) => (
                <button
                  key={item.etiqueta}
                  type="button"
                  className={`p1-view-chip ${imagenActual === idx ? "active" : ""}`}
                  onClick={() => setImagenActual(idx)}
                >
                  {String(idx + 1).padStart(2, "0")} · {item.etiqueta}
                </button>
              ))}
            </div>
          </div>

          <div className="p1-cinema-stage">
            <button
              type="button"
              className="p1-cinema-nav p1-nav-left"
              onClick={() => moverImagen(-1)}
              aria-label="Imagen anterior"
            >
              <ChevronLeft size={26} />
            </button>

            <div
              className="p1-cinema-frame"
              onClick={() => setLightboxAbierto(true)}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={imagenActual}
                  src={GALERIA_PARAISO[imagenActual].src}
                  alt={GALERIA_PARAISO[imagenActual].titulo}
                  initial={{ opacity: 0.35, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.35 }}
                  transition={{ duration: 0.35 }}
                />
              </AnimatePresence>

              <div className="p1-cinema-overlay">
                <div className="p1-cinema-meta">
                  <span className="p1-pill p1-pill-peach">
                    {GALERIA_PARAISO[imagenActual].etiqueta}
                  </span>
                  <h3>{GALERIA_PARAISO[imagenActual].titulo}</h3>
                  <p>{GALERIA_PARAISO[imagenActual].descripcion}</p>
                </div>

                <span className="p1-expand-pill">
                  <Maximize2 size={16} />
                  <span>Ampliar vista</span>
                </span>
              </div>
            </div>

            <button
              type="button"
              className="p1-cinema-nav p1-nav-right"
              onClick={() => moverImagen(1)}
              aria-label="Siguiente imagen"
            >
              <ChevronRight size={26} />
            </button>
          </div>

          {/* Tríptico amplio con las 3 vistas reales */}
          <div className="p1-triptych">
            {GALERIA_PARAISO.map((item, idx) => (
              <button
                key={item.etiqueta}
                type="button"
                className={`p1-triptych-card ${
                  imagenActual === idx ? "active" : ""
                }`}
                onClick={() => {
                  setImagenActual(idx);
                  setLightboxAbierto(true);
                }}
              >
                <div className="p1-triptych-img">
                  <img src={item.src} alt={item.titulo} loading="lazy" />
                </div>
                <div className="p1-triptych-body">
                  <span>{item.etiqueta}</span>
                  <h4>{item.titulo}</h4>
                  <p>{item.descripcion}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 5. PLANIFICADOR FINANCIERO EN US$ ================= */}
      <section id="p1-simulador" className="p1-section p1-section-pastel-blue">
        <div className="p1-shell p1-sim-grid">
          <div className="p1-sim-info">
            <span className="p1-kicker">Información Comercial</span>
            <h2 className="p1-h2">Planifica tu lote desde 519.55 mt</h2>
            <p className="p1-body-lg">
              Ajusta el metraje de referencia para visualizar el valor estimado
              a razón de <strong>US $65.00 por metro</strong>, manteniendo el
              inicial desde <strong>US $2,000.00</strong> y cuotas mínimas desde{" "}
              <strong>US $200.00</strong>.
            </p>

            <div className="p1-preset-row">
              {METRAJES_SUGERIDOS.map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`p1-preset-btn ${
                    metrosSeleccionados === m ? "active" : ""
                  }`}
                  onClick={() => setMetrosSeleccionados(m)}
                >
                  {m.toLocaleString("en-US")} m²
                </button>
              ))}
            </div>

            <div className="p1-slider-box">
              <div className="p1-slider-top">
                <label htmlFor="p1-metros-range">Metraje de referencia</label>
                <strong>{metrosSeleccionados.toLocaleString("en-US")} m²</strong>
              </div>
              <input
                id="p1-metros-range"
                type="range"
                min={METRAJE_MINIMO}
                max={3000}
                step={25}
                value={metrosSeleccionados}
                onChange={(e) => setMetrosSeleccionados(Number(e.target.value))}
              />
              <div className="p1-slider-bounds">
                <span>Mínimo: 519.55 m²</span>
                <span>3,000 m²</span>
              </div>
            </div>
          </div>

          <div className="p1-sim-card">
            <div className="p1-sim-card-head">
              <Layers size={22} className="p1-icon-peach" />
              <div>
                <span>Resumen de referencia</span>
                <h3>Paraiso Escondido · Bonao</h3>
              </div>
            </div>

            <dl className="p1-sim-list">
              <div>
                <dt>Metraje seleccionado</dt>
                <dd>{metrosSeleccionados.toLocaleString("en-US")} m²</dd>
              </div>
              <div>
                <dt>Precio por metro</dt>
                <dd>{formatoMoneda(PRECIO_METRO)}</dd>
              </div>
              <div className="p1-sim-featured">
                <dt>Valor estimado del lote</dt>
                <dd>{formatoMoneda(valorEstimadoTerreno)}</dd>
              </div>
              <div>
                <dt>Inicial desde los</dt>
                <dd>{formatoMoneda(INICIAL_MINIMO)}</dd>
              </div>
              <div>
                <dt>Balance estimado tras inicial</dt>
                <dd>{formatoMoneda(saldoRestanteEstimado)}</dd>
              </div>
              <div>
                <dt>Cuotas mínimas desde</dt>
                <dd>{formatoMoneda(CUOTA_MINIMA)}</dd>
              </div>
            </dl>

            <button
              type="button"
              className="p1-btn-peach p1-btn-full"
              onClick={() => navigate("/contacto")}
            >
              <span>Solicitar disponibilidad y planos</span>
              <ArrowUpRight size={19} />
            </button>
          </div>
        </div>
      </section>

      {/* ================= 6. PROCESO DE ADQUISICIÓN + DUDAS RÁPIDAS ================= */}
      <section className="p1-section p1-section-white">
        <div className="p1-shell">
          <div className="p1-section-head">
            <span className="p1-kicker">Proceso Claro</span>
            <h2 className="p1-h2">Cómo dar el siguiente paso</h2>
          </div>

          <div className="p1-steps-grid">
            {PASOS_ADQUISICION.map((paso) => (
              <div key={paso.numero} className="p1-step-card">
                <span className="p1-step-num">{paso.numero}</span>
                <h3>{paso.titulo}</h3>
                <p>{paso.texto}</p>
              </div>
            ))}
          </div>

          <div className="p1-faq-wrap">
            <div className="p1-faq-intro">
              <span className="p1-kicker">Consultas Frecuentes</span>
              <h3>Información rápida del proyecto</h3>
              <p>
                Respuestas directas sobre ubicación, metraje y facilidades de
                pago en Paraiso Escondido.
              </p>
            </div>

            <div className="p1-faq-list">
              {PREGUNTAS_PROYECTO.map((item) => {
                const abierta = preguntaAbierta === item.id;
                return (
                  <div
                    key={item.id}
                    className={`p1-faq-item ${abierta ? "open" : ""}`}
                  >
                    <button
                      type="button"
                      className="p1-faq-trigger"
                      onClick={() =>
                        setPreguntaAbierta(abierta ? null : item.id)
                      }
                      aria-expanded={abierta}
                    >
                      <span>{item.pregunta}</span>
                      <ChevronDown
                        size={20}
                        className={`p1-faq-chevron ${abierta ? "rotated" : ""}`}
                      />
                    </button>
                    {abierta && (
                      <div className="p1-faq-body">
                        <p>{item.respuesta}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 7. UBICACIÓN, CTA Y COMPARTIR ================= */}
      <section className="p1-section p1-section-peach">
        <div className="p1-shell">
          <div className="p1-cta-banner">
            <div className="p1-cta-copy">
              <span className="p1-pill p1-pill-blue">
                <Compass size={15} /> Bonao · República Dominicana
              </span>
              <h2>Conoce Paraiso Escondido en persona</h2>
              <p>
                Ubicado en la calle Los Pedregones, por los Tanques, detrás del
                Samán. Coordina una visita o recibe información personalizada de
                disponibilidad y planos.
              </p>
            </div>

            <div className="p1-cta-buttons">
              <button
                type="button"
                className="p1-btn-peach"
                onClick={() => navigate("/contacto")}
              >
                <span>Estoy interesado</span>
                <ArrowUpRight size={19} />
              </button>

              <a
                href="https://api.whatsapp.com/send/?phone=18098327894&text&type=phone_number&app_absent=0&wame_ctl=1"
                target="_blank"
                rel="noopener noreferrer"
                className="p1-btn-blue-outline"
              >
                <FaWhatsapp size={19} />
                <span>Escribir por WhatsApp</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ================= LIGHTBOX ================= */}
      {lightboxAbierto && (
        <div
          className="p1-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Vista ampliada de galería"
          onClick={() => setLightboxAbierto(false)}
        >
          <button
            type="button"
            className="p1-lightbox-close"
            onClick={() => setLightboxAbierto(false)}
            aria-label="Cerrar vista ampliada"
          >
            <X size={24} />
          </button>

          <button
            type="button"
            className="p1-lightbox-nav p1-lb-prev"
            onClick={(e) => {
              e.stopPropagation();
              moverImagen(-1);
            }}
            aria-label="Imagen anterior"
          >
            <ChevronLeft size={28} />
          </button>

          <div
            className="p1-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={GALERIA_PARAISO[imagenActual].src}
              alt={GALERIA_PARAISO[imagenActual].titulo}
            />
            <p>{GALERIA_PARAISO[imagenActual].titulo}</p>
          </div>

          <button
            type="button"
            className="p1-lightbox-nav p1-lb-next"
            onClick={(e) => {
              e.stopPropagation();
              moverImagen(1);
            }}
            aria-label="Siguiente imagen"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </article>
  );
};

export default Proyecto1;
