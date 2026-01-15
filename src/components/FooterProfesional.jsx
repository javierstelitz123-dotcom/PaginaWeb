import React, { useEffect } from "react";  
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhoneAlt, faEnvelope, faMapMarkerAlt } from "@fortawesome/free-solid-svg-icons";
import { faFacebookF, faInstagram, faYoutube, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { NavLink, useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import "./FooterProfesional.css";
import emailjs from "emailjs-com";

function FooterProfesional() {
  const { pathname, hash } = useLocation();

  // ✅ Scroll suave al top
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, hash]);

  const LOGO_URL = "https://grupodimher.com/assets/images/logo_icon/logo.png";

  return (
    <footer className="footer-profesional">
      <div className="contenedor-footer">

        {/* 🔹 Logo */}
 {/* 🔹 Logo + Descripción */}
{/* 🔹 Logo + Descripción */}
<div className="footer-col newsletter-minimal">
  <img src={LOGO_URL} alt="Logo Grupo Dimher" className="footer-logo" />

  <p className="footer-descripcion">
    GRUPO DIMHER, expertos en desarrollo inmobiliario, brindando soluciones innovadoras y confiables.
  </p>

  {/* 🔹 Formulario de suscripción con EmailJS */}
  <form
  className="newsletter-form"
  onSubmit={(e) => {
    e.preventDefault();
    const email = e.target.email.value;

    if (!email) {
      alert("El correo es obligatorio.");
      return;
    }

    emailjs.send(
      "service_sd1n69h",
      "template_qnmdn9j",
      {
        email: email,
        date: new Date().toLocaleString(),
      },
      "VsCYH7sqq0ZCeJhK-"
    )
    .then(() => {
      alert("¡Gracias por suscribirte al boletín!");
      e.target.reset();
    })
    .catch((error) => {
      console.error("Error al enviar suscripción:", error);
      alert("Hubo un error, inténtalo de nuevo.");
    });
  }}
>
  <input
    type="email"
    name="email"
    placeholder="Dirección de correo"
    required
  />
  <button type="submit">Suscribirse</button>
</form>

</div>



        {/* 🔹 Enlaces */}
        <div className="footer-col enlaces-col">
          <h4>Sobre Nosotros</h4>
          <ul>
            <li><HashLink smooth to="/nosotros#quienes-somos">¿Quiénes Somos?</HashLink></li>
            <li><HashLink smooth to="/nosotros#mision-vision-valores">Misión, Visión y Valores</HashLink></li>
          </ul>
        </div>

        {/* 🔹 Servicios */}
        <div className="footer-col servicios-col">
          <h4>Servicios</h4>
          <ul>
            <li><HashLink smooth to="/proyectos#proyectos-header">Proyectos Residenciales</HashLink></li>
            <li><NavLink to="/contacto">Asesoría Legal</NavLink></li>
            <li><NavLink to="/contacto">Consultoría Inmobiliaria</NavLink></li>
          </ul>
        </div>

        {/* 🔹 Contacto */}
        <div className="footer-col contacto-col">
          <h4>Contacto</h4>
          <ul>
            <li className="contacto-item">
              <FontAwesomeIcon icon={faPhoneAlt} />
              <NavLink to="/contacto">+1 829-345-6741</NavLink>
            </li>
            <li className="contacto-item">
              <FontAwesomeIcon icon={faEnvelope} />
              <NavLink to="/contacto">grupodimher@gmail.com</NavLink>
            </li>
      
             <li className="contacto-item">
              <FontAwesomeIcon icon={faEnvelope} />
              <NavLink to="/contacto"> info@grupodimher.com</NavLink>
            </li>
            <li className="contacto-item">
              <FontAwesomeIcon icon={faMapMarkerAlt} />
              <HashLink smooth to="/contacto#mapa">Bonao, República Dominicana</HashLink>
            </li>
          </ul>
        </div>

        {/* ✅ Newsletter correctamente ubicado */}
       <div className="footer-col newsletter-minimal">

          <h4>Suscríbete para actualizaciones</h4>
          <div className="newsletter-subline"></div>
          <p className="newsletter-text">
            Mantente informado con nuestras novedades
          </p>

          <form 
            className="newsletter-form"
            onSubmit={(e) => {
              e.preventDefault();
              const email = e.target.email.value;

              if (!email) {
                alert("The email field is required.");
                return;
              }

              alert("¡Gracias por suscribirte!");
            }}
          >
            <input 
              type="email"
              name="email"
              placeholder="Dirección de correo"
              required
            />
            <button type="submit">Suscribirse</button>
          </form>
        </div>

      </div>

      {/* 🔹 Redes sociales */}
      <div className="footer-redes-centradas">
        <a href="https://www.facebook.com/share/1AduQcnyL6/?mibextid=wwXIfr" className="facebook" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faFacebookF} />
        </a>

        <a href="https://www.instagram.com/grupodimher?igsh=MXJrcmt5OXNwamc5Mg==" className="instagram" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faInstagram} />
        </a>

        <a href="https://api.whatsapp.com/send/?phone=18098327894&text&type=phone_number&app_absent=0&wame_ctl=1" className="whatsapp" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faWhatsapp} />
        </a>

        <a href="https://youtube.com/@grupodimher6?si=961DpZK1m_0fJFr3" className="youtube" target="_blank" rel="noopener noreferrer">
          <FontAwesomeIcon icon={faYoutube} />
        </a>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} GRUPO DIMHER. Todos los derechos reservados.
      </div>
    </footer>
  );
}

export default FooterProfesional;
