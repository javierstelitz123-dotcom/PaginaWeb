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
  { img: "https://lh3.googleusercontent.com/rd-gg-dl/ABS2GSmHT8MznDx334FDBsbNiL5pvOS-zt8fDLkpvR9MdY5kLXvtYYoLOmhSUXbC8ermdJn42wRHHo4twO-UpN3tXrOwRVoMZbz3jD1FkHpPnvxfjIqpFIm8uwnS-MoFoGoL9W4ljj8lr9R4nL9bYrrpyuYzW9XgEgAkK6Ysccm56aIxfkDsUOGmYZjZGaXXt6Q5OaKFC-IWoT_hmxX67jeWSp3jmJ9dQSbwmTB8AUrf7GDO9mt0-vBrIZcaVSu0rJx1VYmdJ2rrfkna8GqvlS69cjjGEWMw3pJL7CPb4CE12uId2_5kTkQEZjxVpauTh02Ds3-iu70uw40SSaCUwe-FjSE00Q1iX5kiOPwtlnKyUSj79-LKe4Fa7e7VBhfA22xzgBrO5_o8bDo9OdnVMqb9wIlkSfDJ2ldbi52dKBh7uViqcoQ2zGWm-Apco3wt-UoZHVLPP9F2kKqG0eJT2P1GUSB6xWZ272px8bc4bLWf7NAQ7uCaFzRXCjh9abVoMyusE_ehvlpoDndjZjxdr7vHpwW-gm8ZNzdboutYs8_OIJuFDiDFnLlpycZePLO3t6iSI5K_I_rW7o5PFQtt8FnpzP7wReLXrQswvJZ322NJr1CvX3M7tCctAaeHbwZiymgy38v1dsN63T94aPxlF2DMocXVvO-IOsqV9sgJaxzXClfSZepFeIFzDw9zHnHacywTmy2MkgY4LrBZNR3ZLQGrFcnAkrqlsKb-zhg3ROqPg_gvmawiyyo5Cu64Jh_iUOeXf_kV3ffvcEI0KRVwK4NZ4X8i1eEobAy_TqTiulDGBMCNHJEXMLBTG1N7idNtaKSksV-8BdGRHj6wBW-AaTkzdNi8Ob8EYYbFTUE2gwMYVrwgXi8PL3erXv1ak_k1qrOPotXbqKwQEqMck7MOJS-rq7kMCZKfSXB7vNsfBBcMUK4nK0LkmNfe7eS9vmyAuHs539pymhF00TTZTkK3o9hyieFfv33GPp9rJPfyO4YCxGqr5tanqlfBEqzqwwp8wOAQ6T8SGHHngXG9_-ANHx0yMhpvrXDoKnJgcViSSuhzL6GyIJaJuTOP4Q_6mJzr9IuvMUGDvxmXEEp0vi0bdUfd16KZj9NiNEExvXGW-QiriOQyI-8otkMxXA5mcwG8bB-B9jScFj0RTDr7hGJ6ZhABjea2BtIQA1ETJGadgLvgLYPWF9ixLspy=s1024-rj", nombre: "Villas el Americano" },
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
