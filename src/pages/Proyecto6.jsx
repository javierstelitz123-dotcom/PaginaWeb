import React, { useState } from "react";
import "./Proyecto6.css";
import { MapPin, Home, Ruler, Building2 } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
  FaArrowLeft,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Proyecto6 = () => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [imagenActual, setImagenActual] = useState(0);

  const currentUrl = window.location.href;

  // Imágenes del slider
  const imagenes = [
    "https://grupodimher.com/assets/images/property/gallery/682eb643ae3e61747891779.jpeg",
    "https://grupodimher.com/assets/images/property/gallery/682eb643376161747891779.jpg",
    "https://grupodimher.com/assets/images/property/gallery/682eb6436294a1747891779.jpg",
    "https://grupodimher.com/assets/images/property/gallery/682eb6438841c1747891779.jpeg",
  ];

  const moverImagen = (direccion) => {
    setImagenActual((prev) => {
      const nueva = prev + direccion;
      if (nueva < 0) return imagenes.length - 1;
      if (nueva >= imagenes.length) return 0;
      return nueva;
    });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="proyecto-detalle">

      {/* ==========================
          HEADER — IGUAL AL PROYECTO 1/5
      ========================== */}
      <div
        className="nuevo-header-proyecto"
        style={{
          backgroundImage: `url("https://grupodimher.com/assets/images/property/gallery/682eb643ae3e61747891779.jpeg")`,
        }}
      >
        <div className="overlay-header"></div>

        <h1 className="header-titulo">Residencial Don Bumba</h1>
        <p className="header-ubicacion">Bonao</p>

        <button className="header-btn" onClick={() => navigate("/contacto")}>
          Estoy interesado
        </button>
      </div>

      {/* ==========================
          INFORMACIÓN DEL PROYECTO
      ========================== */}
      <div className="proyecto-info-container">

<div className="proyecto-descripcion"> 
  <h2>Bonao, Residencial Don Bumba</h2>
  <p>
    ¡VIVE MODERNO EN RESIDENCIAL DON BUMBA!
    <br /><br />
    Disfruta de un estilo de vida cómodo y contemporáneo en estas elegantes viviendas de dos niveles:
    <br /><br />
    * Diseño moderno y funcional<br />
    * 260 mts2 construcción<br />
    * 160 mts2 terreno<br />
    * Título definitivo para financiamiento
  </p>
</div>


        <div className="proyecto-caracteristicas">
          <h2>Características</h2>
          <ul>
            <li><Home className="icono" /> Apartamentos modernos</li>
            <li><Ruler className="icono" /> Distribuciones optimizadas</li>
            <li><Building2 className="icono" /> Proyecto cerrado y seguro</li>
            <li><MapPin className="icono" /> Ubicado en Bonao</li>
          </ul>
        </div>

      </div>

      {/* ==========================
          SLIDER IGUAL AL PROYECTO 1/5
      ========================== */}
      <div className="galeria-container">

        <button className="flecha izquierda" onClick={() => moverImagen(-1)}>
          ‹
        </button>

        <div className="imagen-principal">
          <img
            src={imagenes[imagenActual]}
            alt={`Proyecto 6 - Imagen ${imagenActual + 1}`}
            className="proyecto-banner-img"
          />
        </div>

        <button className="flecha derecha" onClick={() => moverImagen(1)}>
          ›
        </button>

      </div>

      {/* MOSAICO */}
      <div className="mosaico-galeria">
        {imagenes.map((img, i) => (
          <img key={i} src={img} alt={`foto-${i}`} />
        ))}
      </div>

      {/* ==========================
          COMPARTIR / VOLVER
      ========================== */}
      <div className="blog1-share">
        <h3>Compartir ahora</h3>

        <div className="blog1-social-icons">
          <a href="https://www.facebook.com/share/1AduQcnyL6/?mibextid=wwXIfr" target="_blank" className="facebook"><FaFacebookF /></a>
          <a href="https://www.instagram.com/grupodimher?igsh=MXJrcmt5OXNwamc5Mg==" target="_blank" className="instagram"><FaInstagram /></a>
          <a href="https://api.whatsapp.com/send/?phone=18098327894&text&type=phone_number&app_absent=0&wame_ctl=1" target="_blank" className="whatsapp"><FaWhatsapp /></a>
          <a href="https://youtube.com/@grupodimher6?si=961DpZK1m_0fJFr3" target="_blank" className="youtube"><FaYoutube /></a>
        </div>

        <div className="blog1-copy-link-wrapper">
          <input type="text" readOnly value={currentUrl} className="blog1-copy-input" />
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

export default Proyecto6;
