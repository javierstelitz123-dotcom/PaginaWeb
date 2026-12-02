import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullseye,
  faEye,
  faHandshake,
  faBuilding,
  faUsers,
  faHome,
  faShieldAlt,
  faRoad,
  faTint,
  faTree,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import "./Nosotros.css";

const fadeDown = {
  hidden: { opacity: 0, y: -24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

const pilaresUrbanizacion = [
  {
    icon: faShieldAlt,
    tono: "dorado",
    title: "Seguridad y Control",
    desc: "Entradas arquitectónicas impactantes, garitas de acceso y cierres perimetrales pensados para brindar tranquilidad real a cada familia.",
  },
  {
    icon: faRoad,
    tono: "pizarra",
    title: "Infraestructura Vial",
    desc: "Calles amplias y bien trazadas con contenes, drenaje adecuado y calles asfaltadas en proyectos seleccionados.",
  },
  {
    icon: faTint,
    tono: "agua",
    title: "Servicios Esenciales",
    desc: "Solares debidamente compactados con acceso garantizado a agua potable y red eléctrica desde el primer día.",
  },
  {
    icon: faTree,
    tono: "verde",
    title: "Entorno y Amenidades",
    desc: "Áreas verdes, espacios abiertos y Casa Club en desarrollos seleccionados para elevar la calidad de vida de la comunidad.",
  },
];

const trayectoriaHitos = [
  {
    etapa: "Los Inicios",
    titulo: "Una visión clara en Bonao",
    texto:
      "Grupo Dimher nace con el propósito de facilitar el acceso a la tierra urbanizada en la República Dominicana, apostando por procesos transparentes y terrenos con verdadero potencial de crecimiento.",
  },
  {
    etapa: "Consolidación",
    titulo: "Estándares que marcan diferencia",
    texto:
      "Elevamos el concepto de lotificación tradicional integrando garitas de acceso, contenes, compactación profesional y servicios básicos completos en cada entrega.",
  },
  {
    etapa: "Expansión Regional",
    titulo: "Más de 14 proyectos y nuevas zonas",
    texto:
      "Con desarrollos exitosos en Bonao, Nagua y puntos estratégicos del país, hemos acompañado a más de 3,000 clientes e inversionistas a construir patrimonio seguro.",
  },
  {
    etapa: "Hoy y el Futuro",
    titulo: "Comunidades pensadas para trascender",
    texto:
      "Seguimos trabajando con visión, responsabilidad y cercanía, desarrollando comunidades pensadas para crecer hoy y en el futuro.",
  },
];

const valoresLista = [
  {
    nombre: "Integridad",
    detalle: "Actuamos con rectitud y coherencia en cada compromiso asumido.",
  },
  {
    nombre: "Honestidad",
    detalle: "Claridad y transparencia en cada proceso de compra e inversión.",
  },
  {
    nombre: "Excelencia",
    detalle: "Cuidamos cada detalle técnico y estético en nuestras urbanizaciones.",
  },
  {
    nombre: "Responsabilidad",
    detalle: "Cumplimos los acuerdos y estándares con cada familia e inversionista.",
  },

];

function Nosotros() {
  return (
    <div className="nosotros-page">
      {/* ================= INICIO / HERO (SOLO TEXTO, AMPLIO Y BIEN DESPEGADO) ================= */}
      <section className="nosotros-hero">
        <motion.div
          className="nosotros-hero-solo-texto"
          initial="hidden"
          animate="visible"
          variants={fadeDown}
        >
          <span className="nosotros-etiqueta-superior">Sobre Grupo Dimher</span>
          <h1>
            Transformamos la tierra en oportunidades y hogares que trascienden.
          </h1>
          <p className="nosotros-hero-lead">
            Somos tu aliado confiable en el sector inmobiliario dominicano.
            Diseñamos, urbanizamos y comercializamos comunidades con visión de
            futuro, seguridad jurídica y alta plusvalía.
          </p>

          <div className="nosotros-hero-actions">
            <a href="#quienes-somos" className="btn-sobrio-oscuro">
              Conoce nuestra historia
            </a>
            <Link to="/proyectos" className="btn-sobrio-claro">
              Explorar proyectos <FontAwesomeIcon icon={faArrowRight} />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ================= QUIÉNES SOMOS (ZIGZAG CON TEXTO MÁS GRANDE) ================= */}
      <section id="quienes-somos" className="zigzag-section bg-gris">
        <div className="zigzag-container">
          {/* Fila 1: Texto a la izquierda / Imagen grande a la derecha */}
          <motion.div
            className="zigzag-fila"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeDown}
          >
            <div className="zigzag-texto">
              <span className="etiqueta-seccion">Quiénes Somos</span>
              <h2>Oportunidades reales de inversión y desarrollo</h2>
              <p>
                En Grupo Dimher transformamos la tierra en oportunidades reales
                de inversión y desarrollo. Somos una empresa inmobiliaria
                especializada en la venta de terrenos,
                comprometida con crear proyectos que combinan plusvalía, diseño y
                funcionalidad.
              </p>
              <p>
                Cada uno de nuestros desarrollos está cuidadosamente planeado
                para ofrecer entradas impactantes, garitas de acceso, calles con
                contenes, solares debidamente compactados y servicios esenciales
                como agua potable y electricidad, garantizando seguridad, orden y
                comodidad desde el primer día.
              </p>
            </div>

            <div className="zigzag-imagen">
              <img
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=85"
                alt="Urbanización y espacios residenciales"
              />
            </div>
          </motion.div>

          {/* Fila 2: Imagen grande a la izquierda / Continuación del texto a la derecha */}
          <motion.div
            className="zigzag-fila zigzag-invertida"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            custom={0.12}
            variants={fadeDown}
          >
            <div className="zigzag-imagen">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
                alt="Áreas verdes y diseño comunitario"
              />
            </div>

            <div className="zigzag-texto">
              <span className="etiqueta-seccion">Comunidades con Futuro</span>
              <h2>Más que un terreno, el inicio de una historia</h2>
              <p>
                Además, incorporamos áreas verdes, cierres perimetrales y, en
                proyectos seleccionados, Casa Club, calles asfaltadas y
                amenidades adicionales, elevando la calidad de vida de nuestros
                clientes y el valor de su inversión.
              </p>
              <p>
                En Grupo Dimher creemos que un terreno es más que un espacio: es
                el inicio de un hogar, un proyecto de vida o una inversión
                sólida. Por eso trabajamos con visión, responsabilidad y pasión,
                desarrollando comunidades pensadas para crecer hoy y en el
                futuro.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= URBANIZACIÓN (CON CARDS AMPLIAS Y DELICADAS) ================= */}
      <section className="cards-section bg-blanco">
        <div className="ancho-general">
          <motion.div
            className="encabezado-seccion"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeDown}
          >
            <span className="etiqueta-seccion">Urbanización</span>
            <h2>Cómo planificamos cada proyecto</h2>
            <p>
              Cada detalle está pensado para ofrecer solidez, comodidad y
              crecimiento constante a quienes confían en nosotros.
            </p>
          </motion.div>

          <div className="cards-grid-4">
            {pilaresUrbanizacion.map((pilar, idx) => (
              <motion.div
                key={idx}
                className="card-delicada"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={idx * 0.08}
                variants={fadeDown}
              >
               <div className={`card-icono-suave icono-${pilar.tono}`}>
  <FontAwesomeIcon icon={pilar.icon} />
</div>
                <h3>{pilar.title}</h3>
                <p>{pilar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TRAYECTORIA (TEXTO FLUIDO ABIERTO) ================= */}
      <section className="trayectoria-section bg-gris-suave">
        <div className="ancho-angosto">
          <motion.div
            className="encabezado-seccion"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeDown}
          >
            <span className="etiqueta-seccion">Nuestra Trayectoria</span>
            <h2>Una historia construida paso a paso</h2>
            <p>
              Conoce cómo hemos crecido junto a miles de familias e
              inversionistas en la región.
            </p>
          </motion.div>

          <div className="trayectoria-secuencia">
            {trayectoriaHitos.map((hito, index) => (
              <motion.div
                key={index}
                className="trayectoria-paso"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={index * 0.08}
                variants={fadeDown}
              >
                <div className="paso-indice">0{index + 1}</div>
                <div className="paso-contenido">
                  <span className="paso-etapa">{hito.etapa}</span>
                  <h3>{hito.titulo}</h3>
                  <p>{hito.texto}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MISIÓN, VISIÓN Y VALORES (CON CARDS AMPLIAS) ================= */}
      <section id="mision-vision-valores" className="cards-section bg-blanco">
        <div className="ancho-general">
          <motion.div
            className="encabezado-seccion"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeDown}
          >
            <span className="etiqueta-seccion">Principios</span>
            <h2>Misión, Visión y Valores</h2>
            <p>
              Los principios que acompañan cada proyecto y cada relación con
              nuestros clientes.
            </p>
          </motion.div>

          <div className="cards-grid-2">
            <motion.div
              className="card-delicada card-amplia"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeDown}
            >
              <div className="card-icono-suave">
                <FontAwesomeIcon icon={faBullseye} />
              </div>
              <h3>Misión</h3>
              <p>
                Proporcionar servicios inmobiliarios de alta calidad,
                garantizando confianza, innovación y resultados que mejoren la
                vida de nuestros clientes.
              </p>
            </motion.div>

            <motion.div
              className="card-delicada card-amplia"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={0.1}
              variants={fadeDown}
            >
              <div className="card-icono-suave">
                <FontAwesomeIcon icon={faEye} />
              </div>
              <h3>Visión</h3>
              <p>
                Ser la empresa inmobiliaria de referencia a nivel nacional,
                reconocida por su innovación, profesionalismo y compromiso
                social.
              </p>
            </motion.div>
          </div>

          <motion.div
            className="card-delicada card-valores-completa"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0.15}
            variants={fadeDown}
          >
            <div className="valores-card-cabecera">
              <div className="card-icono-suave">
                <FontAwesomeIcon icon={faHandshake} />
              </div>
              <div>
                <h3>Valores</h3>
                <p>
                  Integridad, honestidad, excelencia y responsabilidad.
                </p>
              </div>
            </div>

            <div className="valores-grid-items">
              {valoresLista.map((val, i) => (
                <div key={i} className="valor-card-detalle">
                  <strong>{val.nombre}</strong>
                  <span>{val.detalle}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= CIFRAS (TEXTO AMPLIO SOBRE GRIS) ================= */}
      <section className="cifras-abiertas-section bg-gris">
        <div className="ancho-general">
          <div className="cifras-fila">
            <div className="cifra-item">
              <FontAwesomeIcon icon={faBuilding} className="cifra-icono" />
              <h3>+14</h3>
              <p>Proyectos Completados</p>
            </div>

            <div className="cifra-item">
              <FontAwesomeIcon icon={faUsers} className="cifra-icono" />
              <h3>+3K</h3>
              <p>Clientes Satisfechos</p>
            </div>

            <div className="cifra-item">
              <FontAwesomeIcon icon={faHome} className="cifra-icono" />
              <h3>+6</h3>
              <p>Años de Experiencia</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CIERRE FINAL LIMPIO ================= */}
      <section className="cierre-sobrio-section bg-blanco">
        <div className="cierre-sobrio-inner">
          <span className="nosotros-etiqueta-superior">Conversemos</span>
          <h2>
            ¿Quieres conocer más sobre nuestros proyectos o invertir con nosotros?
          </h2>
          <p>
            Estamos disponibles para orientarte con claridad y acompañarte en
            cada paso de tu decisión inmobiliaria.
          </p>
          <div className="nosotros-hero-actions cierre-botones-centrados">
            <Link to="/proyectos" className="btn-sobrio-oscuro">
              Ver proyectos
            </Link>
            <Link to="/contacto" className="btn-sobrio-claro">
              Ir a contacto
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Nosotros;