import React from "react";
import "./Nosotros.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBullseye, faEye, faHandshake, faBuilding, faUsers, faHome } from "@fortawesome/free-solid-svg-icons";

function Nosotros() {
  return (
    <div className="nosotros-page">
      {/* Banner */}
      <section className="banner-nosotros">
  <div className="overlay"></div>
  <h2 className="empresa-nombre"></h2> {/* Nombre de la empresa agregado */}
  <h1>
    Conoce a <span className="grupo-azul">Grupo</span> <span>Dimher</span>
  </h1>
  <p>Tu <strong>aliado confiable</strong> en el mundo inmobiliario.</p>
</section>


      {/* Descripción */}
     <section id="quienes-somos" className="descripcion">

        <div className="descripcion-bg-animation">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        <div className="container">
          <h2>¿Quiénes Somos?</h2>
       <p>
      En <strong>Grupo Dimher</strong> transformamos la tierra en oportunidades reales de inversión y desarrollo.
      Somos una empresa inmobiliaria especializada en la urbanización y comercialización de terrenos,
      comprometida con crear proyectos que combinan plusvalía, diseño y funcionalidad.
    </p>

    <p>
      Cada uno de nuestros desarrollos está cuidadosamente planeado para ofrecer entradas impactantes,
      garitas de acceso, calles con contenes, solares debidamente compactados y servicios esenciales
      como agua potable y electricidad, garantizando así seguridad, orden y comodidad desde el primer día.
    </p>

    <p>
      Además, incorporamos áreas verdes, cierres perimetrales y, en proyectos seleccionados,
      Casa Club, calles asfaltadas y amenidades adicionales, elevando la calidad de vida de
      nuestros clientes y el valor de su inversión.
    </p>

    <p>
      En <strong>Grupo Dimher</strong> creemos que un terreno es más que un espacio: es el inicio de un hogar,
      un proyecto de vida o una inversión sólida. Por eso trabajamos con visión, responsabilidad y pasión,
      desarrollando comunidades pensadas para crecer hoy y en el futuro.
    </p>
        </div>
      </section>

{/* Misión, Visión y Valores */}
<section id="mision-vision-valores" className="mvv-section">
  <div className="mvv-container">
    <div className="mvv-card">
      <FontAwesomeIcon icon={faBullseye} className="mvv-icon" />
      <h3>Misión</h3>
      <p>
        Proporcionar servicios inmobiliarios de alta calidad, garantizando confianza,
        innovación y resultados que mejoren la vida de nuestros clientes.
      </p>
    </div>
    <div className="mvv-card">
      <FontAwesomeIcon icon={faEye} className="mvv-icon" />
      <h3>Visión</h3>
      <p>
        Ser la empresa inmobiliaria de referencia a nivel nacional, reconocida por su
        innovación, profesionalismo y compromiso social.
      </p>
    </div>
    <div className="mvv-card">
      <FontAwesomeIcon icon={faHandshake} className="mvv-icon" />
      <h3>Valores</h3>
      <p>
        Integridad, honestidad, excelencia, responsabilidad y pasión por servir.
      </p>
    </div>
  </div>
</section>

      {/* Logros / Estadísticas */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-card">
            <FontAwesomeIcon icon={faBuilding} className="stat-icon" />
            <h3>+14</h3>
            <p>Proyectos Completados</p>
          </div>
          <div className="stat-card">
            <FontAwesomeIcon icon={faUsers} className="stat-icon" />
            <h3>+3K</h3>
            <p>Clientes Satisfechos</p>
          </div>
          <div className="stat-card">
            <FontAwesomeIcon icon={faHome} className="stat-icon" />
            <h3>+6</h3>
            <p>Años de Experiencia</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Nosotros;
