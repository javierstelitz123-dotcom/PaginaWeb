import React, { useState } from "react";
import "./Proyecto5.css";
import { MapPin, Home, Ruler, Building2 } from "lucide-react";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

// Imágenes locales
import imagen6 from "../assets/imagen6.jpg";
import imag7 from "../assets/imag7.jpg";
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img8 from "../assets/img8.jpg";
import img9 from "../assets/img9.jpg";

const Proyecto5 = () => {
  const [copied, setCopied] = useState(false);
  const [imagenActual, setImagenActual] = useState(0);
  const navigate = useNavigate();
  const currentUrl = window.location.href;

  // Imágenes del slider
  const imagenes = [imagen6, imag7, img1, img2, img3, img4, img5, img8, img9];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const moverImagen = (direccion) => {
    setImagenActual((prev) => {
      const nueva = prev + direccion;
      if (nueva < 0) return imagenes.length - 1;
      if (nueva >= imagenes.length) return 0;
      return nueva;
    });
  };

  const handleVolver = () => navigate(-1);

  return (
    <section className="proyecto-detalle">

      {/* ==========================
          NUEVO HEADER (Estilo Proyecto 1)
      ========================== */}
      <div
        className="nuevo-header-proyecto"
        style={{
          backgroundImage: `url("http://localhost:3000/static/media/imagen6.6537134f4d778a8758df.jpg")`
        }}
      >
        <div className="overlay-header"></div>

        <h1 className="header-titulo">Residencial Dimher</h1>
        <p className="header-ubicacion">Bonao</p>

        <button className="header-btn" onClick={() => navigate("/contacto")}>
          Estoy interesado
        </button>
      </div>

      {/* ==========================
          INFORMACIÓN PROYECTO
      ========================== */}
      <div className="proyecto-info-container">
        
        <div className="proyecto-descripcion">
          <h2>Descripción del Proyecto</h2>
          <p>
            Residencial Dimher es un proyecto ubicado en Bonao, diseñado para
            brindar comodidad, elegancia y funcionalidad a sus residentes.
          </p>
        </div>

        <div className="proyecto-caracteristicas">
          <h2>Características</h2>
          <ul>
            <li><Home className="icono" /> Acabados modernos</li>
            <li><Ruler className="icono" /> Excelente distribución</li>
            <li><Building2 className="icono" /> Diseño funcional</li>
            <li><MapPin className="icono" /> Ubicado en Bonao</li>
          </ul>
        </div>
      </div>

      {/* ==========================
          SLIDER - IGUAL AL DEL PROYECTO 1
      ========================== */}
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

      {/* MOSAICO DE IMÁGENES */}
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
          <a href="https://www.facebook.com/share/1AduQcnyL6/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="facebook"><FaFacebookF /></a>
          <a href="https://www.instagram.com/grupodimher?igsh=MXJrcmt5OXNwamc5Mg==" target="_blank" rel="noopener noreferrer" className="instagram"><FaInstagram /></a>
          <a href="https://api.whatsapp.com/send/?phone=18098327894&text&type=phone_number&app_absent=0&wame_ctl=1" target="_blank" rel="noopener noreferrer" className="whatsapp"><FaWhatsapp /></a>
          <a href="https://www.youtube.com/results?search=query=grupo+dimher" target="_blank" rel="noopener noreferrer" className="youtube"><FaYoutube /></a>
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

export default Proyecto5;
