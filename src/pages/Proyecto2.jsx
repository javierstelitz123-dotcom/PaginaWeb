import React, { useState } from "react";
import "./Proyecto2.css";
import { MapPin, Home, Ruler, Building2 } from "lucide-react";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Proyecto2 = () => {
  const [copied, setCopied] = useState(false);
  const currentUrl = window.location.href;
  const navigate = useNavigate();

  const handleCopy = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const imagenes = [
    "https://grupodimher.com/assets/images/property/gallery/682ebf842a8b21747894148.jpg",
    "https://grupodimher.com/assets/images/property/gallery/682ebf84653881747894148.jpg",
    "https://grupodimher.com/assets/images/property/gallery/682ebf84a7eca1747894148.jpg",
    "https://grupodimher.com/assets/images/property/gallery/682ebf84e60091747894148.jpg",
    "https://grupodimher.com/assets/images/property/gallery/682ebf852b8771747894149.jpg",
    "https://grupodimher.com/assets/images/property/gallery/682ebf85610be1747894149.jpg",
    "https://grupodimher.com/assets/images/property/gallery/682ebf859d62c1747894149.jpg",
    "https://grupodimher.com/assets/images/property/gallery/682ebf85e1cd11747894149.jpg",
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

  const handleVolver = () => {
    navigate(-1);
  };

  return (
  <section className="proyecto-detalle">

    {/* HEADER tipo Proyecto 1 */}
    <div className="nuevo-header-proyecto">
      <div className="overlay-header"></div>

      <h1 className="header-titulo">Residencial Doña Amalia 2</h1>
      <p className="header-ubicacion">Bonao</p>

      <button 
        className="header-btn"
        onClick={() => navigate("/contacto")}
      >
        Estoy interesado
      </button>
    </div>

    {/* Información del proyecto */}
    <div className="proyecto-info-container">
      <div className="proyecto-descripcion">
  <h2>Descripción de Propiedad</h2>
  <p>
    Residencial Doña Amalia 2 – Un espacio donde cada día comienza con paz y armonía.
  </p>
  <p>
    Aquí, el aire se siente más fresco, las calles invitan a caminar y cada rincón inspira a construir momentos inolvidables. Un entorno pensado para disfrutar en familia, conectar con la naturaleza y vivir con tranquilidad.
  </p>
  <p>
    DIMHER, donde tu inversión y familia está segura.
  </p>
  <p>
    Ubicado en <span className="ubicacion-inline">📍 Bonao</span>.
  </p>
</div>


      <div className="proyecto-caracteristicas">
        <h2>Características</h2>
        <ul>
          <li><Home className="icono" /> Residencial moderno</li>
          <li><Ruler className="icono" /> Espacios amplios</li>
          <li><Building2 className="icono" /> Zona tranquila</li>
          <li><MapPin className="icono" /> Ubicado en Bonao</li>
        </ul>
      </div>
    </div>

    {/* Carrusel (misma posición que Proyecto 1) */}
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

    {/* Mosaico abajo (igual Proyecto 1) */}
    <div className="mosaico-galeria">
      {imagenes.map((img, index) => (
        <img key={index} src={img} alt={`foto-${index}`} />
      ))}
    </div>

    {/* Compartir */}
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

export default Proyecto2;
