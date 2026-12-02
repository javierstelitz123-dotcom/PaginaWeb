import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShieldAlt,
  faChartLine,
  faCheckCircle,
  faHeadset,
  faMapMarkerAlt,
  faBullseye,
  faTrophy,
  faUsers,
  faBuilding,
  faAward,
} from "@fortawesome/free-solid-svg-icons";
import Ciudades from "./Ciudades";

// Importación de imágenes generales
import Paraiso from "../assets/Paraiso.webp";
import Soto from "../assets/soto1.png";
import Amalia from "../assets/amalia.png";
import SolImg from "../assets/vistasol.png";
import DimherImg from "../assets/Dimher.png";

// IMPORTS PROYECTO 1: EL SAMÁN
import Saman1 from "../assets/saman1.jpg";
import Saman2 from "../assets/saman2.png";
import Saman3 from "../assets/saman3.webp";

// IMPORTS PROYECTO 2: DON SOTO
import Soto01 from "../assets/soto01.png";
import Soto1 from "../assets/soto1.png";
import Soto2 from "../assets/soto2.png";

// IMPORTS PROYECTO 3: DIMHER
import Dimher0 from "../assets/Dimher0.png";
import Dimher1 from "../assets/Dimher1.png";
import Dimher2 from "../assets/Dimher2.png";

import "./Inicio.css";

// Frases a rotar
const dynamicPhrases = [
  "transforma terrenos.",
  "construye futuro.",
  "desarrolla proyectos.",
];

// Datos de métricas
const metricsData = [
  {
    id: 1,
    icon: <FontAwesomeIcon icon={faUsers} size="lg" />,
    number: "+3K",
    label: "Clientes Satisfechos",
    subtext: "Familias e inversionistas que confiaron en nosotros",
  },
  {
    id: 2,
    icon: <FontAwesomeIcon icon={faBuilding} size="lg" />,
    number: "+14",
    label: "Proyectos Completados",
    subtext: "Desarrollos entregados con los más altos estándares",
  },
  {
    id: 3,
    icon: <FontAwesomeIcon icon={faAward} size="lg" />,
    number: "+6",
    label: "Años de Experiencia",
    subtext: "Consolidando el futuro inmobiliario en la región",
  },
];

const Inicio = () => {
  // Estado para controlar la rotación de palabras del título
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const phraseInterval = setInterval(() => {
      setPhraseIndex((prevIndex) => (prevIndex + 1) % dynamicPhrases.length);
    }, 2800);

    return () => clearInterval(phraseInterval);
  }, []);

  // Ref para el video en scroll
  const videoRef = useRef(null);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          videoElement.play().catch(() => {});
        } else {
          videoElement.pause();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(videoElement);

    return () => {
      observer.unobserve(videoElement);
    };
  }, []);

  // Backend state
  const [inicioData, setInicioData] = useState({
    titulo: "",
    descripcion: "",
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/inicio")
      .then((res) => res.json())
      .then((data) => {
        console.log("Datos cargados desde MongoDB:", data);
        setInicioData(data);
      })
      .catch((err) => console.error("Error cargando INICIO:", err));
  }, []);

  // Proyectos principales
  const proyectos = [
    {
      title: "Villas el Paraíso",
      location: "Bonao",
      img: Paraiso,
    },
    {
      title: "Residencial Doña Amalia 2",
      location: "Bonao",
      img: Amalia,
    },
    {
      title: "Residencial Don Soto",
      location: "Bonao",
      img: Soto,
    },
  ];

  // Carruseles
  const [samanIndex, setSamanIndex] = useState(0);
  const [amaliaIndex, setAmaliaIndex] = useState(0);
  const [jadeIndex, setJadeIndex] = useState(0);

  const samanImages = [
    { src: Saman1, alt: "Estancia El Samán 1" },
    { src: Saman2, alt: "Estancia El Samán 2" },
    { src: Saman3, alt: "Estancia El Samán 3" },
  ];

  const amaliaImages = [
    { src: Soto01, alt: "Residencial Don Soto 01" },
    { src: Soto1, alt: "Residencial Don Soto 1" },
    { src: Soto2, alt: "Residencial Don Soto 2" },
  ];

  const jadeImages = [
    { src: Dimher0, alt: "Residencial Dimher 0" },
    { src: Dimher1, alt: "Residencial Dimher 1" },
    { src: Dimher2, alt: "Residencial Dimher 2" },
  ];

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="hero">
        {/* Clip de Video de fondo (Toma aérea de terrenos/real estate) */}
        <div className="hero-background">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1600&auto=format&fit=crop"
          >
            <source
              src="https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-rural-town-and-green-fields-40186-large.mp4"
              type="video/mp4"
            />
            Tu navegador no soporta videos HTML5.
          </video>
        </div>

        {/* Capa degradada suave sobre el video */}
        <div className="hero-overlay"></div>

        <div className="hero-container">
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1>
              Encuentra el lugar
              <br />
              <span>para construir tu futuro</span>
            </h1>

            <p className="hero-subtitle">
              Innovamos el mundo inmobiliario con proyectos que combinan{" "}
              <strong>seguridad, rentabilidad y excelencia.</strong>
            </p>

            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="cta-wrapper"
            >
              <Link to="/proyectos" className="cta-btn">
                Ver nuestros proyectos
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= POR QUÉ ELEGIRNOS ================= */}
      <section className="why-section">
        <div className="why-container">
          <div className="why-header">
            <h2>
              ¿Por qué elegir <span className="why-blue">Grupo</span>{" "}
              <span className="why-orange">Dimher</span>?
            </h2>
          </div>

          <div className="why-grid">
            <div className="why-card">
              <div className="icon-wrapper">
                <FontAwesomeIcon icon={faShieldAlt} className="why-icon" />
              </div>
              <h3>Inversión Protegida</h3>
              <div className="accent-line"></div>
              <p>
                Garantizamos la seguridad legal de tu patrimonio. Todos nuestros
                terrenos cuentan con títulos de propiedad al día.
              </p>
            </div>

            <div className="why-card">
              <div className="icon-wrapper">
                <FontAwesomeIcon icon={faChartLine} className="why-icon" />
              </div>
              <h3>Alta Plusvalía</h3>
              <div className="accent-line"></div>
              <p>
                Ubicaciones estratégicas seleccionadas minuciosamente para
                asegurar que el valor de tu inversión crezca constantemente.
              </p>
            </div>

            <div className="why-card">
              <div className="icon-wrapper">
                <FontAwesomeIcon icon={faCheckCircle} className="why-icon" />
              </div>
              <h3>Transparencia Total</h3>
              <div className="accent-line"></div>
              <p>
                Sin letras pequeñas. Te brindamos contratos claros, facilidades de
                pago adaptadas a tus necesidades y acompañamiento continuo.
              </p>
            </div>

            <div className="why-card">
              <div className="icon-wrapper">
                <FontAwesomeIcon icon={faHeadset} className="why-icon" />
              </div>
              <h3>Asesoría Exclusiva</h3>
              <div className="accent-line"></div>
              <p>
                Un equipo de expertos inmobiliarios dedicado a guiarte en la
                selección del terreno ideal según tus metas financieras.
              </p>
            </div>
          </div>

          {/* PARTE INFERIOR: CONOZCA NUESTRA EMPRESA CON GALERÍA DINÁMICA */}
          <div className="about-block">
            <div className="about-container">
              {/* SECCIÓN SUPERIOR: TÍTULO Y TEXTO */}
              <div className="about-content">
                <h2>Conozca nuestra empresa</h2>
                <div className="accent-line-heading"></div>

                <p className="about-lead">
                  En <strong>Grupo Dimher</strong> somos especialistas en transformar
                  metros cuadrados en patrimonios sólidos e inteligentes para familias e
                  inversionistas.
                </p>

                <p className="about-text">
                  Nos enfocamos en el desarrollo y comercialización de terrenos de alta
                  rentabilidad. Nuestro compromiso trasciende la venta: construimos
                  relaciones basadas en la confianza, integridad y la búsqueda continua
                  de proyectos con visiones de futuro sustentables.
                </p>

                <Link to="/nosotros" className="about-cta-btn">
                  Más →
                </Link>
              </div>

              {/* SECCIÓN INFERIOR: GALERÍA Y LAYOUT DINÁMICO */}
              <div className="about-gallery-wrapper">
                {/* ENCABEZADO DESTACADO */}
                <div className="slider-caption">
                  <span className="caption-badge">PROYECTOS DESTACADOS</span>
                  <h3>Proyectos diseñados para perdurar y crear valor.</h3>
                </div>

                {/* CONTENEDOR PRINCIPAL DINÁMICO */}
                <div className="dynamic-projects-layout">
                  {/* ESCALA 1: HERO PANORÁMICO (PROYECTO EL SAMÁN) */}
                  <div className="project-scale scale-hero">
                    <div className="slider-wrapper">
                      <div className="slider-container frame-hero">
                        {samanImages.map((img, index) => (
                          <img
                            key={index}
                            src={img.src}
                            alt={img.alt}
                            className={`about-image ${
                              index === samanIndex ? "active" : ""
                            }`}
                          />
                        ))}
                      </div>

                      {/* PUNTOS DE CONTROL INDEPENDIENTES PARA EL SAMÁN */}
                      <div className="slider-dots">
                        {samanImages.map((_, index) => (
                          <span
                            key={index}
                            className={`dot dot-${index} ${
                              index === samanIndex ? "dot-active" : ""
                            }`}
                            onClick={() => setSamanIndex(index)}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="project-info-card card-hero">
                      <span className="project-tag">Elegancia</span>
                      <h4>PROYECTO ECOLOGICO ESTANCIA EL SAMAN</h4>
                      <p>
                        Infraestructura planificada con los más altos estándares urbanísticos.
                        Garantizamos espacios rodeados de naturaleza con proyección financiera sólida.
                      </p>
                    </div>
                  </div>

                  {/* ESCALA 2: DON SOTO (TEXTO IZQ, IMAGEN DER) */}
                  <div className="project-scale scale-zigzag-1">
                    <div className="project-info-card">
                      <span className="project-tag">EXCLUSIVIDAD</span>
                      <h4>RESIDENCIAL DON SOTO</h4>
                      <p>
                        Ubicaciones estratégicas con acceso a vías principales, diseñadas para la construcción
                        inmediata o inversión a mediano plazo.
                      </p>
                    </div>

                    <div className="slider-wrapper">
                      <div className="slider-container frame-asymmetric-left">
                        {amaliaImages.map((img, index) => (
                          <img
                            key={index}
                            src={img.src}
                            alt={img.alt}
                            className={`about-image ${
                              index === amaliaIndex ? "active" : ""
                            }`}
                          />
                        ))}
                      </div>

                      {/* PUNTOS INDEPENDIENTES DOÑA AMALIA */}
                      <div className="slider-dots">
                        {amaliaImages.map((_, index) => (
                          <span
                            key={index}
                            className={`dot dot-${index} ${
                              index === amaliaIndex ? "dot-active" : ""
                            }`}
                            onClick={() => setAmaliaIndex(index)}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* ESCALA 3: ZIGZAG DERECHA (IMAGEN IZQ, TEXTO DER) */}
                  <div className="project-scale scale-zigzag-2">
                    <div className="slider-wrapper">
                      <div className="slider-container frame-asymmetric-right">
                        {jadeImages.map((img, index) => (
                          <img
                            key={index}
                            src={img.src}
                            alt={img.alt}
                            className={`about-image ${
                              index === jadeIndex ? "active" : ""
                            }`}
                          />
                        ))}
                      </div>

                      {/* PUNTOS INDEPENDIENTES JADE / SOL */}
                      <div className="slider-dots">
                        {jadeImages.map((_, index) => (
                          <span
                            key={index}
                            className={`dot dot-${index} ${
                              index === jadeIndex ? "dot-active" : ""
                            }`}
                            onClick={() => setJadeIndex(index)}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="project-info-card">
                      <span className="project-tag">ENTORNO NATURAL</span>
                      <h4>RESIDENCIAL DIMHER</h4>
                      <p>
                        Áreas verdes protegidas y áreas sociales pensadas para el bienestar familiar
                        y el retorno continuo de inversión.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="nosotros-page">
  
      

      {/* ================= HISTORIA Y EXPANSIÓN A NAGUA ================= */}
      <section className="historia-section">
        <div className="historia-container">
          {/* Bloque 1: Orígenes en Bonao */}
          <div className="story-hero-block">
            {/* Header Centrado: Título Dinámico Gigante + Subtítulo justo debajo */}
            <div className="story-header-center">
              {/* TÍTULO PRINCIPAL: 'Grupo Dimher' queda estático */}
              <h3 className="apple-dynamic-title-centered">
                <span className="static-title-text">Grupo Dimher</span>

                {/* Exclusivamente este contenedor maneja la animación */}
                <span className="dynamic-phrase-wrapper">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={dynamicPhrases[phraseIndex]}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="highlight-pastel"
                    >
                      {dynamicPhrases[phraseIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h3>

              {/* PÁRRAFO DESCRIPTIVO Y PERSUASIVO */}
              <p className="hero-subtitle-description">
                Tu inversión de hoy es la tranquilidad de tu mañana. Descubre la seguridad, plusvalía y respaldo que solo Grupo Dimher tiene para ofrecerte.
              </p>
            </div>

            {/* SECCIÓN DESARROLLADA: NUESTROS ORÍGENES (EDITORIAL SPLIT-GRID) */}
            <div className="origins-block">
              <div className="origins-header text-center">
                <span className="story-step-centered">NUESTROS ORÍGENES</span>
                <div className="origins-divider"></div>
              </div>

              <div className="origins-grid">
                {/* Columna Izquierda: Narrativa e Hitos */}
                <div className="origins-content">
                  <p className="origins-lead">
                    Grupo Dimher comenzó con una visión clara en <strong>Bonao</strong>: transformar parcelas con alto potencial en comunidades planificadas y patrimonios de rentabilidad sostenible.
                  </p>

                  <blockquote className="origins-quote">
                    "No vendemos simplemente parcelas; diseñamos el escenario donde las familias dominicanas aseguran su estabilidad y expanden su patrimonio."
                    <cite>— Filosofía Grupo Dimher</cite>
                  </blockquote>

                  <p className="origins-text">
                    Desde nuestras primeras intervenciones con urbanizaciones de referencia como <strong>Villas el Paraíso</strong> y <strong>Residencial Don Soto</strong>, logramos consolidar la confianza de cientos de familias e inversionistas que buscaban transparencia, títulos deslindados y plusvalía continua.
                  </p>

                  {/* Indicadores / Métricas clave */}
                  <div className="origins-stats-grid">
                    
                   <div className="stat-card">
  <span className="stat-number">+13</span>
  <span className="stat-title">Proyectos Emblemáticos</span>
  <span className="stat-desc">Villas el Paraíso & Residencial Don Soto</span>
</div>
                   <div className="stat-card">
  <span className="stat-number">100%</span>
  <span className="stat-title">Seguridad Jurídica</span>
  <span className="stat-desc">Títulos deslindados y procesos transparentes</span>
</div>
                  </div>

                  <div className="origins-actions">
                  </div>
                </div>

                {/* Columna Derecha: Mosaico Fotográfico */}
                <div className="origins-gallery">
                  {/* Foto Principal */}
                  <div className="gallery-item item-main">
                    <img src={DimherImg} alt="Raíces Grupo Dimher en Bonao" />
                    <span className="gallery-badge">Bonao • Raíces</span>
                  </div>

                  {/* Sub-grilla con fotos de proyectos históricos */}
                  <div className="gallery-subgrid">
                    <div className="gallery-item item-secondary">
                      <img src={Paraiso} alt="Proyecto Villas el Paraíso" />
                      <div className="gallery-caption">Residencial Don Bumba</div>
                    </div>
                    <div className="gallery-item item-secondary">
                      <img src={Soto} alt="Proyecto Residencial Don Soto" />
                      <div className="gallery-caption">Residencial Jade</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bloque 2: La expansión a Nagua y Vista Sol */}
          <div className="historia-block block-light reverse">
            <div className="historia-text">
              <span className="section-subtitle">EXPANSIÓN REGIONAL</span>
              <h2>Llegada a Nagua: Proyecto Vista Sol</h2>
              <p>
                Nuestra visión de crecimiento nos llevó a cruzar las fronteras de Bonao para desembarcar en la próspera ciudad costera de <strong>Nagua</strong>. 
              </p>
              <p>
                Apostando al desarrollo educativo y urbanístico de la zona, desarrollamos <strong>Vista Sol</strong>, nuestro proyecto estrella ubicado estratégicamente <strong>frente al centro universitario de la UASD</strong> en Nagua. Un espacio concebido para ofrecer comodidad, conectividad y una oportunidad de inversión inmejorable tanto para residentes como para la comunidad académica.
              </p>
              <div className="tag-ubicacion">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="tag-icon" />
                <span>Nagua, Frente a la UASD</span>
              </div>
            </div>
            <div className="historia-img-wrapper organic-shape">
              <img src={SolImg} alt="Proyecto Vista Sol en Nagua" />
            </div>
          </div>
        </div>
      </section>

        {/* ================= OBJETIVOS Y LOGROS ================= */}
        <section className="objetivos-logros-section">
          <div className="section-header-center">
            <h2>Metas que nos impulsan y logros que nos respaldan</h2>
            <div className="accent-line-center"></div>
          </div>

          <div className="cards-grid">
            {/* Tarjeta Objetivos */}
            <div className="info-card card-objetivos">
              <div className="card-icon-box">
                <FontAwesomeIcon icon={faBullseye} />
              </div>
              <h3>Nuestros Objetivos</h3>
              <ul>
                <li>
                  <strong>Liderazgo Regional:</strong> Expandir nuestra presencia inmobiliaria a más municipios clave de la República Dominicana.
                </li>
                <li>
                  <strong>Desarrollo Sustentable:</strong> Urbanizar respetando los entornos naturales y aportando infraestructura de calidad.
                </li>
                <li>
                  <strong>Accesibilidad Financiera:</strong> Diseñar facilidades de pago transparentes y sin letras pequeñas para cada tipo de cliente.
                </li>
              </ul>
            </div>

            {/* Tarjeta Logros */}
            <div className="info-card card-logros">
              <div className="card-icon-box">
                <FontAwesomeIcon icon={faTrophy} />
              </div>
              <h3>Nuestros Logros</h3>
              <ul>
                <li>
                  <strong>+100% Títulos al Día:</strong> Garantía legal completa en todos los solares comercializados en Bonao y Nagua.
                </li>
                <li>
                  <strong>Hito en Nagua:</strong> Consolidación exitosa del proyecto <em>Vista Sol</em> como punto de referencia frente a la UASD.
                </li>
                <li>
                  <strong>Confianza de la Comunidad:</strong> Acompañamiento personalizado y una tasa de satisfacción continua entre nuestros inversionistas.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ================= CTA FINAL CON EFECTO CRISTAL ================= */}
        <section className="nosotros-cta">
          <h2>¿Listo para invertir en tu futuro con Grupo Dimher?</h2>
          <p>Conoce nuestros proyectos en Bonao y Nagua y descubre nuevas oportunidades para invertir y construir tu futuro.
</p>
          <Link to="/proyectos" className="btn-cta-nosotros">
            Ver Proyectos
          </Link>
        </section>
      </div>

      <section className="nosotros-hero">
          <div className="hero-wave hero-wave-1">
            <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
              <path fill="#f3f4f6" fillOpacity="0.7" d="M0,192L60,181.3C120,171,240,149,360,160C480,171,600,213,720,218.7C840,224,960,192,1080,165.3C1200,139,1320,117,1380,106.7L1440,96L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"></path>
            </svg>
          </div>

          <div className="hero-wave hero-wave-2">
            <svg viewBox="0 0 1440 320" preserveAspectRatio="none">
              <path fill="#e5e7eb" fillOpacity="0.4" d="M0,96L80,128C160,160,320,224,480,213.3C640,203,800,117,960,101.3C1120,85,1280,139,1360,165.3L1440,192L1440,0L1360,0C1280,0,1120,0,960,0C800,0,640,0,480,0C320,0,160,0,80,0L0,0Z"></path>
            </svg>
          </div>

          <div className="nosotros-hero-content">
            <motion.span 
              className="nosotros-badge"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              GRUPO DIMHER
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Construyendo valor <br />
              <span>que trasciende</span> 
            </motion.h1>
          </div>
        </section>

 {/* ================= MÉTRICAS ================= */}
<section className="metrics-section">
  <div className="metrics-container">
    <motion.div
      className="metrics-header"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <span className="metrics-badge">Nuestra trayectoria</span>
      <h2 className="metrics-title">
        Nuestro <span>impacto</span> en el sector inmobiliario
      </h2>
      <p className="metrics-subtitle">
        Resultados reales respaldados por compromiso, calidad y confianza en cada entrega.
      </p>
    </motion.div>

    <div className="metrics-grid">
      {/* Métrica 1: Clientes Satisfechos */}
      <motion.div
        className="metric-card"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.05 }}
        whileHover={{ y: -6 }}
      >
        <div className="metric-top">
          <svg
            className="metric-svg-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <h3 className="metric-number">
            +3K<span className="metric-dot"></span>
          </h3>
        </div>
        <p className="metric-label">Clientes Satisfechos</p>
        <span className="metric-subtext">
          Familias e inversionistas que confiaron en nosotros
        </span>
      </motion.div>

      {/* Métrica 2: Proyectos Completados */}
      <motion.div
        className="metric-card"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.15 }}
        whileHover={{ y: -6 }}
      >
        <div className="metric-top">
          <svg
            className="metric-svg-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="4" y="2" width="16" height="20" rx="2" />
            <path d="M9 22v-4h6v4" />
            <path d="M8 6h.01" />
            <path d="M16 6h.01" />
            <path d="M12 6h.01" />
            <path d="M12 10h.01" />
            <path d="M12 14h.01" />
            <path d="M16 10h.01" />
            <path d="M16 14h.01" />
            <path d="M8 10h.01" />
            <path d="M8 14h.01" />
          </svg>
          <h3 className="metric-number">
            +14<span className="metric-dot"></span>
          </h3>
        </div>
        <p className="metric-label">Proyectos Completados</p>
        <span className="metric-subtext">
          Desarrollos entregados con los más altos estándares
        </span>
      </motion.div>

      {/* Métrica 3: Años de Experiencia */}
      <motion.div
        className="metric-card"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.25 }}
        whileHover={{ y: -6 }}
      >
        <div className="metric-top">
          <svg
            className="metric-svg-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="8" r="6" />
            <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
          </svg>
          <h3 className="metric-number">
            +6<span className="metric-dot"></span>
          </h3>
        </div>
        <p className="metric-label">Años de Experiencia</p>
        <span className="metric-subtext">
          Consolidando el futuro inmobiliario en la región
        </span>
      </motion.div>
    </div>
  </div>
</section>
    </>
  );
};

export default Inicio;