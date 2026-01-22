import React, { useState } from "react";
import "./Proyecto7.css";
import { MapPin, Home, Ruler, Building2 } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
  FaArrowLeft,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

/* ================= IMÁGENES ================= */
import Alamos1 from "../assets/alamos1.png";
import Alamos2 from "../assets/alamos2.png";
import Alamos3 from "../assets/alamos3.png";
import Alamos4 from "../assets/alamos4.png";
import Alamos5 from "../assets/alamos5.png";
import Alamos6 from "../assets/alamos6.png";
import Alamos7 from "../assets/alamos7.png";
import Alamos8 from "../assets/alamos8.png";
import Alamos9 from "../assets/alamos9.png";
import Alamos10 from "../assets/alamos10.png";
import Alamos11 from "../assets/alamos11.png";
import Alamos12 from "../assets/alamos12.png";

const Proyecto7 = () => {
  const [copied, setCopied] = useState(false);
  const [indice, setIndice] = useState(0);
  const currentUrl = window.location.href;
  const navigate = useNavigate();

/* ================= GALERÍA ================= */
  const imagenes = [
    Alamos1,
    Alamos2,
    Alamos3,
    Alamos4,
    Alamos5,
    Alamos6,
    Alamos7,
    Alamos8,
    Alamos9,
    Alamos10,
    Alamos11,
    Alamos12,
  ];


  const siguiente = () =>
    setIndice((prev) => (prev + 1) % imagenes.length);

  const anterior = () =>
    setIndice((prev) => (prev - 1 + imagenes.length) % imagenes.length);

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="proyecto-detalle">

      {/* ======================
          NUEVO HEADER — DISEÑO PROYECTO 1/5/6
      ======================= */}
      <div
        className="nuevo-header-proyecto"
        style={{
          backgroundImage:
            `url("https://grupodimher.com/assets/images/property/gallery/682ead79ad5b31747889529.jpg")`,
        }}
      >
        <div className="overlay-header"></div>

        <h1 className="header-titulo">Residencial Los Álamos</h1>
        <p className="header-ubicacion">Bonao</p>

        <button className="header-btn" onClick={() => navigate("/contacto")}>
          Estoy interesado
        </button>
      </div>

      {/* ======================
          INFO DEL PROYECTO
      ======================= */}
      <div className="proyecto-info-container">
<div className="proyecto-descripcion">
  <h2>Detalles del Proyecto</h2>
  <p>
    Te presentamos Los Alamos Residences!
  </p>
  <p>
    Exclusivo proyecto de solares con 342.24 mts2 en adelante, un diseño vanguardista y ubicación
    privilegiada en un entorno natural incomparable.
  </p>
  <p>
    Podrás disfrutar de amenidades como, estación de Combustibles, supermercado, Farmacias, Escuelas y mucho más !!
  </p>
</div>


        <div className="proyecto-caracteristicas">
          <h2>Características</h2>
          <ul>
            <li><Home className="icono" /> Viviendas modernas con excelentes acabados</li>
            <li><Ruler className="icono" /> Distribuciones funcionales y espaciosas</li>
            <li><Building2 className="icono" /> Parqueos y áreas comunes disponibles</li>
            <li><MapPin className="icono" /> Ubicado estratégicamente en Bonao</li>
          </ul>
        </div>
      </div>

      {/* ======================
          SLIDER TIPO PROYECTO 1/5/6
      ======================= */}
      <div className="galeria-container">
        <button className="flecha izquierda" onClick={anterior}>‹</button>

        <div className="imagen-principal">
          <img
            src={imagenes[indice]}
            className="proyecto-banner-img"
            alt="Los Alamos"
          />
        </div>

        <button className="flecha derecha" onClick={siguiente}>›</button>
      </div>

      {/* MOSAICO */}
      <div className="mosaico-galeria">
        {imagenes.map((img, i) => (
          <img key={i} src={img} alt={`mini-${i}`} />
        ))}
      </div>

      {/* ======================
          COMPARTIR
      ======================= */}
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

export default Proyecto7;
