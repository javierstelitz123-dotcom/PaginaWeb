import React, { useState } from "react";
import "./Proyecto8.css";
import { MapPin, Home, Ruler, Building2 } from "lucide-react";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Proyecto8 = () => {
  const [copied, setCopied] = useState(false);
  const [imagenActual, setImagenActual] = useState(0);
  const navigate = useNavigate();

  const currentUrl = window.location.href;

  // GALERÍA DE IMÁGENES
  const imagenes = [
    "https://grupodimher.com/assets/images/property/gallery/67f8e5d864aed1744365016.jpg",
    "https://grupodimher.com/assets/images/property/gallery/67f8e5d885c501744365016.jpg",
    "https://grupodimher.com/assets/images/property/gallery/67f8e5d8a57221744365016.jpg",
    "https://grupodimher.com/assets/images/property/gallery/67f8e5d8c943f1744365016.jpg",
    "https://grupodimher.com/assets/images/property/gallery/67f8e5d8e8bb81744365016.jpg",
    "https://grupodimher.com/assets/images/property/gallery/67f8e5d913bac1744365017.jpg",
    "https://grupodimher.com/assets/images/property/gallery/67f8e5d92c5d21744365017.jpg",
    "https://grupodimher.com/assets/images/property/gallery/67f8e5d9499731744365017.jpg",
    "https://grupodimher.com/assets/images/property/gallery/67f8e5d963efe1744365017.jpg",
    "https://grupodimher.com/assets/images/property/gallery/67f8e5d98361c1744365017.jpg",
    "https://grupodimher.com/assets/images/property/gallery/67f8e5d9a730d1744365017.jpg",
    "https://grupodimher.com/assets/images/property/gallery/67f8e5d9cc1ec1744365017.jpg",
    "https://grupodimher.com/assets/images/property/gallery/67f8e5d9f10011744365017.jpg",
    "https://grupodimher.com/assets/images/property/gallery/67f8e5da21d8a1744365018.jpg",
    "https://grupodimher.com/assets/images/property/gallery/67f8e5da436741744365018.jpg",
    "https://grupodimher.com/assets/images/property/gallery/67f8e5da669a51744365018.jpg",
    "https://grupodimher.com/assets/images/property/gallery/67f8e5da86b9c1744365018.jpg",
    "https://grupodimher.com/assets/images/property/gallery/67f8e5daa9eef1744365018.jpg",
  ];

  const siguienteImagen = () =>
    setImagenActual((prev) => (prev + 1) % imagenes.length);

  const anteriorImagen = () =>
    setImagenActual((prev) => (prev - 1 + imagenes.length) % imagenes.length);

  const seleccionarImagen = (index) => setImagenActual(index);

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="proyecto-detalle">

      {/* ============================
          HEADER TIPO PROYECTO 1/5/6/7
      ============================ */}
      <div
        className="nuevo-header-proyecto"
        style={{
          backgroundImage: `url("https://grupodimher.com/assets/images/property/gallery/67f8e5d9f10011744365017.jpg")`,
        }}
      >
        <div className="overlay-header"></div>

        <h1 className="header-titulo">Vista Sol</h1>
        <p className="header-ubicacion">Nagua</p>

        <button className="header-btn" onClick={() => navigate("/contacto")}>
          Estoy interesado
        </button>
      </div>

      {/* ============================
          INFORMACIÓN DEL PROYECTO
      ============================ */}
      <div className="proyecto-info-container">
<div className="proyecto-descripcion">
  <h2>¡ATENCIÓN, INVERSIONISTAS!</h2>
  <p>
     DESCUBRE "VISTA SOL": TU NUEVO ESTILO DE VIDA EN NAUGUA 
    <br /><br />

    ¡OPORTUNIDAD ÚNICA EN ZONA TURÍSTICA!<br />
    ¿Buscas un proyecto con alto potencial de plusvalía y rentabilidad garantizada?  Vista Sol no es solo un residencial, ¡es una puerta de entrada al futuro turístico de Nagua!
    <br /><br />

    📍 <strong>UBICACIÓN ESTRATÉGICA</strong><br />
    ✅ A solo 8 minutos del nuevo Malecón de Nagua.<br />
    ✅ 12 minutos de las playas más exclusivas de la región.<br />
    ✅ Conectividad privilegiada: cercanía a vías principales, centros comerciales futuros y zonas gastronómicas.
    <br /><br />

    🏡 <strong>EL PROYECTO QUE REINVENTA EL CONCEPTO DE HOGAR:</strong><br />
    ✔️ Diseños modernos: apartamentos y villas con acabados premium.<br />
    ✔️ Áreas sociales VIP: piscina infinity, gimnasio eco-friendly, zonas BBQ + lounge.<br />
    ✔️ Tecnología y seguridad: domótica básica, vigilancia 24/7 y acceso biométrico.<br />
    ✔️ Espacios verdes: 40% del terreno dedicado a jardines y áreas de esparcimiento.
    <br /><br />

    ¡AGENDA TU CITA HOY MISMO!
  </p>
</div>

        <div className="proyecto-caracteristicas">
          <h2>Características</h2>
          <ul>
            <li><Home className="icono" /> Apartamentos modernos con acabados de primera</li>
            <li><Ruler className="icono" /> Distribuciones cómodas y funcionales</li>
            <li><Building2 className="icono" /> Parqueo privado y áreas sociales</li>
            <li><MapPin className="icono" /> Ubicado estratégicamente en Nagua</li>
          </ul>
        </div>

      </div>
{/* ============================
    SLIDER TIPO PROYECTO 1/5/6/7
============================ */}
<div className="galeria-container">

  <button className="flecha izquierda" onClick={anteriorImagen}>‹</button>

  <div className="imagen-principal">
    <img
      src={imagenes[imagenActual]}
      alt="Imagen del proyecto"
      className="proyecto-banner-img"
    />
  </div>

  <button className="flecha derecha" onClick={siguienteImagen}>›</button>
</div>

{/* MINIATURAS IGUAL A LOS OTROS PROYECTOS */}
<div className="mosaico-galeria">
  {imagenes.map((img, index) => (
    <img
      key={index}
      src={img}
      alt={`foto-${index}`}
      className={imagenActual === index ? "activa" : ""}
      onClick={() => seleccionarImagen(index)}
    />
  ))}
</div>


      {/* ============================
          COMPARTIR
      ============================ */}
      <div className="blog1-share">
        <h3>Compartir ahora</h3>

        <div className="blog1-social-icons">
          <a href="https://www.facebook.com/share/1AduQcnyL6/?mibextid=wwXIfr" target="_blank" className="facebook"><FaFacebookF /></a>
          <a href="https://www.instagram.com/grupodimher?igsh=MXJrcmt5OXNwamc5Mg==" target="_blank" className="instagram"><FaInstagram /></a>
          <a href="https://api.whatsapp.com/send/?phone=18098327894&text&type=phone_number&app_absent=0&wame_ctl=1" target="_blank" className="whatsapp"><FaWhatsapp /></a>
          <a href="https://youtube.com/@grupodimher6?si=961DpZK1m_0fJFr3" target="_blank" className="youtube"><FaYoutube /></a>
        </div>

        <div className="blog1-copy-link-wrapper">
          <input type="text" value={currentUrl} readOnly className="blog1-copy-input" />
          <button className="blog1-copy-button" onClick={handleCopy}>
            {copied ? "¡Copiado!" : "Copiar"}
          </button>
        </div>

        <button className="proyecto-volver" onClick={() => navigate(-1)}>
          <FaArrowLeft /> Volver
        </button>

      </div>

    </section>
  );
};

export default Proyecto8;
