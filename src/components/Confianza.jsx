import React, { useState, useEffect } from "react";
import "./Confianza.css";

const testimonios = [
  {
    mensaje: "Resultados exepcionales y comunicación transparente.",
    nombre: "Rafael Salazar",
    lugar: "Santo Domingo",
  },
  {
    mensaje: "Cinco estrellas Confiable y con exelentes resultados.",
    nombre: "Emily Huhges",
    lugar: "New York",
  },
  {
    mensaje: "Plataforma profesional y comprometida. Altamente recomendado.",
    nombre: "Raquel Gonzales",
    lugar: "Bonao",
  },
  {
    mensaje: "Servicio exepcional Gran apoyo en cada paso..",
    nombre: "Sarah Abreu",
    lugar: "Bonao",
  },
];

const logos = [
  {
    img: "https://grupodimher.com/assets/images/property/gallery/682ec1858da4a1747894661.jpg",
    nombre: "Villas el Americano",
  },
  {
    img: "https://grupodimher.com/assets/images/property/gallery/682ebf84a7eca1747894148.jpg",
    nombre: "Residencial Doña Amalia 2",
  },
  {
    img: "https://grupodimher.com/assets/images/property/thumb/682eba0839c291747892744.jpg",
    nombre: "Residencial Don Soto",
  },
   {
    img: "https://novaris.grupodimher.com/documentos/empresas/877/pr8/FEP76RK2EQ6X2A8AQ4YRFW8F87537XQDY6P3T0P6NS121EVP8R6TLJZQML6T.jpg",
    nombre: "Residencial Doña Amalia",
  },
     {
    img: "http://localhost:3000/static/media/imagen6.6537134f4d778a8758df.jpg",
    nombre: "Residencial Dimher",
  },
     {
    img: "https://grupodimher.com/assets/images/property/gallery/682eb643ae3e61747891779.jpeg",
    nombre: "Residencial Don Bumba",
  },
      {
    img: "https://grupodimher.com/assets/images/property/gallery/682ead7934db81747889529.jpg",
    nombre: "Residencial Los Álamos ",
  },
       {
    img: "https://grupodimher.com/assets/images/property/gallery/67f8e5d9499731744365017.jpg",
    nombre: "Vista Sol",
  },
  {
    img: "https://scontent.fhex6-1.fna.fbcdn.net/v/t39.30808-6/468364622_580511711144581_7757390786811682724_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=MYgMFs2yIaIQ7kNvwEWPMRf&_nc_oc=AdnJNq4Xp3Kp5syDCIZAbdxRaxXGaxdhr4drqOQNy5qkLKmT3x6tWNUQ4stOcfZ4Tb4&_nc_zt=23&_nc_ht=scontent.fhex6-1.fna&_nc_gid=K_yy_EHvkm9-jytbsL-Mwg&oh=00_AfnApF-cC5dUlsW30n4DnPNXvH32vQceqVdSLktOkwiFxQ&oe=69390C60",
    nombre: "Residencial Jade",
  },
];

const Confianza = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonios.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="confianza-section">
      <div className="confianza-fila-principal">

        {/* Lado izquierdo */}
        <div className="confianza-textos">
          <p className="confianza-etiqueta">Inversores que confían en nosotros</p>
          <h2 className="confianza-titulo">
            Más de 1000 clientes <br />
            <span className="confianza-subtitulo">confían</span>
          </h2>

          <div className="confianza-puntos">
            {testimonios.map((_, i) => (
              <span
                key={i}
                className={i === index ? "punto activo" : "punto"}
                onClick={() => setIndex(i)}
              ></span>
            ))}
          </div>
        </div>

        {/* Lado derecho */}
        <div className="confianza-testimonio">
          <p className="confianza-mensaje">“{testimonios[index].mensaje}”</p>
          <p className="confianza-info">
            {testimonios[index].nombre} — {testimonios[index].lugar}
          </p>
        </div>
      </div>

  {/* Showcase de proyectos */}
<div className="proyectos-showcase">
  <div className="proyectos-track">
    {[...logos, ...logos].map((logo, i) => (
      <div key={i} className="proyecto-card">
        <img src={logo.img} className="proyecto-img" alt={logo.nombre} />
        <p className="proyecto-nombre">{logo.nombre}</p>
      </div>
    ))}
  </div>
</div>

    </section>
  );
};

export default Confianza;
