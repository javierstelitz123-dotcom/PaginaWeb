import React, { useState, useEffect } from "react";
import "./Confianza.css";

/* ---------------- TESTIMONIOS ---------------- */
const testimonios = [
  {
    mensaje: "Resultados excepcionales y comunicación transparente.",
    nombre: "Rafael Salazar",
    lugar: "Santo Domingo",
  },
  {
    mensaje: "Cinco estrellas. Confiable y con excelentes resultados.",
    nombre: "Emily Hughes",
    lugar: "New York",
  },
  {
    mensaje: "Plataforma profesional y comprometida. Altamente recomendado.",
    nombre: "Raquel Gonzales",
    lugar: "Bonao",
  },
  {
    mensaje: "Servicio excepcional. Gran apoyo en cada paso.",
    nombre: "Sarah Abreu",
    lugar: "Bonao",
  },
];

/* ---------------- LOGOS ---------------- */
const logos = [
  { img: "https://grupodimher.com/assets/images/property/gallery/682ec1858da4a1747894661.jpg", nombre: "Villas el Americano" },
  { img: "https://grupodimher.com/assets/images/property/gallery/682ebf84a7eca1747894148.jpg", nombre: "Residencial Doña Amalia 2" },
  { img: "https://grupodimher.com/assets/images/property/thumb/682eba0839c291747892744.jpg", nombre: "Residencial Don Soto" },
  { img: "https://novaris.grupodimher.com/documentos/empresas/877/pr8/FEP76RK2EQ6X2A8AQ4YRFW8F87537XQDY6P3T0P6NS121EVP8R6TLJZQML6T.jpg", nombre: "Residencial Doña Amalia" },
  { img: "https://grupodimher.com/assets/images/property/gallery/682eb643ae3e61747891779.jpeg", nombre: "Residencial Don Bumba" },
  { img: "https://grupodimher.com/assets/images/property/gallery/682ead7934db81747889529.jpg", nombre: "Residencial Los Álamos" },
  { img: "https://grupodimher.com/assets/images/property/gallery/67f8e5d9499731744365017.jpg", nombre: "Vista Sol" },
];

const Confianza = () => {
  /* -------- Testimonios -------- */
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonios.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  /* -------- Carrusel -------- */
  const duplicatedLogos = [...logos, ...logos];
  const slideWidth = 416;
  const totalSlides = logos.length;

  const [carouselIndex, setCarouselIndex] = useState(0);
  const [enableTransition, setEnableTransition] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCarouselIndex((prev) => prev + 1);
    }, 2800);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (carouselIndex === totalSlides) {
      setTimeout(() => {
        setEnableTransition(false);
        setCarouselIndex(0);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setEnableTransition(true);
          });
        });
      }, 1300);
    }
  }, [carouselIndex, totalSlides]);

  return (
    <section className="confianza-section">

      {/* ================= FILA SUPERIOR ================= */}
      <div className="confianza-fila-principal">

        {/* IZQUIERDA */}
        <div className="confianza-textos">
          <span className="confianza-etiqueta">
            Inversores confían en nosotros
          </span>

          <h2 className="confianza-titulo">
            Más de 1000 clientes <br />
            <span className="confianza-subtitulo">confían</span>
          </h2>

          <div className="confianza-puntos">
            {testimonios.map((_, i) => (
              <span
                key={i}
                className={`punto ${i === index ? "activo" : ""}`}
              />
            ))}
          </div>
        </div>

        {/* DERECHA */}
        <div className="confianza-testimonio">
          <p className="confianza-mensaje">
            “{testimonios[index].mensaje}”
          </p>
          <p className="confianza-info">
            {testimonios[index].nombre} — {testimonios[index].lugar}
          </p>
        </div>
      </div>

      {/* ================= CARRUSEL ================= */}
      <div className="proyectos-showcase">
        <div className="proyectos-viewport">
          <div
            className="proyectos-track"
            style={{
              transform: `translateX(-${carouselIndex * slideWidth}px)`,
              transition: enableTransition
                ? "transform 1.6s ease-in-out"
                : "none",
            }}
          >
            {duplicatedLogos.map((logo, i) => (
              <article className="proyecto-card" key={i}>
                <img src={logo.img} alt={logo.nombre} />
                <div className="card-content">
                  <h4>{logo.nombre}</h4>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Indicadores */}
        <div className="carousel-indicators">
          {Array.from({ length: totalSlides }).map((_, i) => (
            <span
              key={i}
              className={i === carouselIndex ? "active" : ""}
            />
          ))}
        </div>
      </div>

    </section>
  );
};

export default Confianza;
