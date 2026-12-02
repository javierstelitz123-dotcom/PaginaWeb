
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleChat = () => {
    setChatOpen(true);
    closeMenu();
  };

  return (
    <>
      <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
        <div className="header-container">

          {/* LOGO */}
          <div className="logo">
            <NavLink
              to="/"
              onClick={closeMenu}
              style={{ display: "flex", alignItems: "center" }}
            >
              <svg
                height="42"
                viewBox="0 0 240 68"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ display: "block", width: "auto" }}
              >
                {/* GRUPO */}
                <text
                  x="120"
                  y="15"
                  textAnchor="middle"
                  fill="#F15A24"
                  fontSize="12"
                  fontWeight="800"
                  letterSpacing="5"
                  fontFamily="'Poppins', sans-serif"
                >
                  GRUPO
                </text>

                {/* DiMHER */}
                <g
                  fill="#172B4D"
                  fontFamily="'Poppins', 'Arial Black', sans-serif"
                  fontWeight="900"
                  fontSize="38"
                >
                  {/* D */}
                  <path d="M10 26 H24 C36 26 43 33 43 45 C43 57 36 64 24 64 H10 V26 Z M19 33 V57 H24 C31 57 34 52 34 45 C34 38 31 33 24 33 H19 Z" />

                  {/* i */}
                  <rect x="50" y="35" width="6.5" height="29" />
                  <rect x="50" y="26" width="7.5" height="6.5" fill="#F15A24" />

                  {/* M */}
                  <path d="M63 26 H71 L81 48 L91 26 H99 V64 H91 V40 L83 58 H79 L71 40 V64 H63 V26 Z" />

                  {/* H */}
                  <path d="M106 26 H114 V41 H127 V26 H135 V64 H127 V49 H114 V64 H106 V26 Z" />

                  {/* E */}
                  <path d="M142 26 H167 V33 H150 V41 H165 V48 H150 V57 H167 V64 H142 V26 Z" />

                  {/* R */}
                  <path d="M174 26 H192 C201 26 206 30 206 37 C206 42 203 46 196 47 L207 64 H197 L188 50 H182 V64 H174 V26 Z M182 33 V43 H191 C195 43 198 41 198 38 C198 35 195 33 191 33 H182 Z" />
                </g>

                {/* DETALLE NARANJA */}
                <rect
                  x="120.5"
                  y="43"
                  width="5.5"
                  height="5.5"
                  fill="#F15A24"
                />
              </svg>
            </NavLink>
          </div>

          {/* NAVEGACIÓN */}
          <nav
            className={`nav ${isOpen ? "nav-open" : ""}`}
            aria-label="Navegación principal"
          >
            <ul className="nav-links">

              <li>
                <NavLink to="/" end onClick={closeMenu}>
                  Inicio
                </NavLink>
              </li>

              <li>
                <NavLink to="/nosotros" onClick={closeMenu}>
                  Nosotros
                </NavLink>
              </li>

              <li>
                <NavLink to="/proyectos" onClick={closeMenu}>
                  Proyectos
                </NavLink>
              </li>

              <li>
                <NavLink to="/blog" onClick={closeMenu}>
                  Blog
                </NavLink>
              </li>

              <li>
                <NavLink to="/faq" onClick={closeMenu}>
                  Preguntas frecuentes
                </NavLink>
              </li>

              <li>
                <NavLink to="/contacto" onClick={closeMenu}>
                  Contacto
                </NavLink>
              </li>

              {/* CHAT */}
              <li>
                <button
                  type="button"
                  className="chat-link"
                  onClick={handleChat}
                >
                  <span className="chat-icon">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H8l-4 2v-4.2A7.5 7.5 0 1 1 20 11.5Z" />
                    </svg>
                  </span>
                  <span>Chat</span>
                </button>
              </li>

            </ul>
          </nav>

          {/* MENÚ HAMBURGUESA */}
          <button
            type="button"
            className={`hamburger ${isOpen ? "toggle" : ""}`}
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>
      </header>

      {/* OVERLAY MOBILE */}
      <div
        className={`menu-overlay ${isOpen ? "overlay-visible" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* MODAL CHAT */}
      {chatOpen && (
        <div
          className="chat-placeholder"
          onClick={() => setChatOpen(false)}
        >
          <div
            className="chat-box"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="chat-close"
              onClick={() => setChatOpen(false)}
              aria-label="Cerrar chat"
            >
              ×
            </button>

            <h3>Hola 👋</h3>
            <p>¿En qué podemos ayudarte?</p>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
