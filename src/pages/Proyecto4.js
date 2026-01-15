import React, { useState } from "react";
import "./Proyecto4.css";
import { MapPin, Home, Ruler, Building2 } from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
  FaArrowLeft,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Proyecto4 = () => {
  const [copied, setCopied] = useState(false);
  const currentUrl = window.location.href;
  const navigate = useNavigate();

  /* 🔥 Imagen que tú pediste como fondo del header */
  const imagenHeader =
    "https://novaris.grupodimher.com/documentos/empresas/877/pr8/FEP76RK2EQ6X2A8AQ4YRFW8F87537XQDY6P3T0P6NS121EVP8R6TLJZQML6T.jpg";

  const imagenes = [
    imagenHeader,
    "https://tse2.mm.bing.net/th/id/OIP._DJzIcx2O5G7e9XqTiBkbwHaHa?pid=ImgDet&w=474&h=474&rs=1&o=7&rm=3",
    "https://tse3.mm.bing.net/th/id/OIP.6nzd8m9NMe61U9ROWLAriQHaHa?pid=ImgDet&w=474&h=474&rs=1&o=7&rm=3",
    "https://hnrealtygrouprd.com/wp-content/uploads/2022/03/A_1-Photo.jpg",
    
  ];

  const [imagenActual, setImagenActual] = useState(0);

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

  const handleVolver = () => navigate(-1);

  return (
    <section className="proyecto-detalle">

      {/* ===== HEADER IGUAL PROYECTO 3 ===== */}
      <div
        className="nuevo-header-proyecto"
        style={{ backgroundImage: `url(${imagenHeader})` }}
      >
        <div className="overlay-header"></div>

        <h1 className="header-titulo">Residencial Doña Amalia</h1>
        <p className="header-ubicacion">Bonao</p>

        <button className="header-btn" onClick={() => navigate("/contacto")}>
          Estoy interesado
        </button>
      </div>

      {/* ===== INFO ===== */}
      <div className="proyecto-info-container">
        <div className="proyecto-descripcion">
          <h2>Descripción</h2>
          <p>
            El Residencial Doña Amalia ofrece una combinación de elegancia,
            confort y seguridad en una ubicación privilegiada en Bonao. Diseñado
            para brindar una vida moderna y práctica, con amplios espacios y un
            ambiente familiar ideal.
          </p>
        </div>

        <div className="proyecto-caracteristicas">
          <h2>Características</h2>
          <ul>
            <li><Home className="icono" /> Apartamentos modernos</li>
            <li><Ruler className="icono" /> Distribuciones funcionales</li>
            <li><Building2 className="icono" /> Parqueo privado</li>
            <li><MapPin className="icono" /> Ubicación estratégica</li>
          </ul>
        </div>
      </div>

      {/* ===== CARRUSEL ===== */}
      <div className="galeria-container">
        <button className="flecha izquierda" onClick={() => moverImagen(-1)}>‹</button>

        <div className="imagen-principal">
          <img
            src={imagenes[imagenActual]}
            alt="Imagen del proyecto"
            className="proyecto-banner-img"
          />
        </div>

        <button className="flecha derecha" onClick={() => moverImagen(1)}>›</button>
      </div>

      {/* ===== MOSAICO ===== */}
      <div className="mosaico-galeria">
        {imagenes.map((img, index) => (
          <img key={index} src={img} alt={`foto-${index}`} />
        ))}
      </div>

      {/* ===== COMPARTIR ===== */}
      <div className="blog1-share">
        <h3>Compartir ahora</h3>

        <div className="blog1-social-icons">
          <a href="https://www.facebook.com/share/1AduQcnyL6/?mibextid=wwXIfr" className="facebook"><FaFacebookF /></a>
          <a href="https://www.instagram.com/grupodimher?igsh=MXJrcmt5OXNwamc5Mg==" className="instagram"><FaInstagram /></a>
          <a href="https://api.whatsapp.com/send/?phone=18098327894&text&type=phone_number&app_absent=0&wame_ctl=1" className="whatsapp"><FaWhatsapp /></a>
          <a href="https://youtube.com/@grupodimher6?si=961DpZK1m_0fJFr3" className="youtube"><FaYoutube /></a>
        </div>

        <div className="blog1-copy-link-wrapper">
          <input type="text" value={currentUrl} readOnly className="blog1-copy-input" />
          <button className="blog1-copy-button" onClick={handleCopy}>
            {copied ? "¡Copiado!" : "Copiar"}
          </button>
        </div>

        <button className="proyecto-volver" onClick={handleVolver}>
          <FaArrowLeft /> Volver
        </button>
      </div>
    </section>
  );
};

export default Proyecto4;
