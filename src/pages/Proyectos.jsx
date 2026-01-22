import React from "react";
import "./Proyectos.css";
import { MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

/* ================= IMÁGENES ================= */
import Paraiso from "../assets/Paraiso.png";
import Amalia2 from "../assets/amalia2.png";
import Soto from "../assets/Soto.png";
import Amalia from "../assets/amalia.png";
import Dimher from "../assets/Dimher.png";
import Bumba from "../assets/Bumba.png";
import Alamos from "../assets/Alamos.png";
import Vistasol from "../assets/Vistasol.jpg";


/* ================= ARRAY DE PROYECTOS ================= */
const proyectos = [
  {
    id: 1,
    nombre: "Villas el Americano",
    ubicacion: "Bonao",
    img: Paraiso, 
    ruta: "/proyecto1",
  },
  {
    id: 2,
    nombre: "Residencial Doña Amalia 2",
    ubicacion: "Bonao",
    img: Amalia2,
    ruta: "/proyecto2",
  },
  {
    id: 3,
    nombre: "Residencial Don Soto",
    ubicacion: "Bonao",
    img: Soto,
    ruta: "/proyecto3",
  },
  {
    id: 4,
    nombre: "Residencial Doña Amalia",
    ubicacion: "Bonao",
    img: Amalia,
    ruta: "/proyecto4",
  },
  {
    id: 5,
    nombre: "Residencial Dimher",
    ubicacion: "Bonao",
    img: Dimher,
    ruta: "/proyecto5",
  },
  {
    id: 6,
    nombre: "Residencial Don Bumba",
    ubicacion: "Bonao",
    img: Bumba,
    ruta: "/proyecto6",
  },
  {
    id: 7,
    nombre: "Residencial Los Álamos",
    ubicacion: "Bonao",
    img: Alamos,
    ruta: "/proyecto7",
  },
{
  id: 8,
  nombre: "Vista Sol",
  ubicacion: "Nagua",
  img: Vistasol,
  ruta: "/proyecto8",
},
];

/* ================= COMPONENTE ================= */
const Proyectos = () => {
  const navigate = useNavigate();

  return (
    <section className="proyectos-section">
      <div className="background-shapes"></div>

      <div className="proyectos-content">
        <div className="imagen-container">
          <div id="proyectos-header" className="overlay-text">
            <strong>Proyectos</strong>
          </div>
        </div>

        {/* ================= GRID ================= */}
        <div className="proyectos-grid">
          {proyectos.map((proyecto) => (
            <div className="proyecto-card" key={proyecto.id}>
              <img
                src={proyecto.img}
                alt={proyecto.nombre}
                className="proyecto-img"
                loading="lazy"
              />

              <div className="proyecto-info">
                <h3 className="proyecto-nombre">{proyecto.nombre}</h3>

                <div className="proyecto-ubicacion">
                  <MapPin className="icono-ubicacion" />
                  <span>{proyecto.ubicacion}</span>
                </div>

                <button
                  className="btn-detalles"
                  onClick={() => navigate(proyecto.ruta)}
                >
                  Detalles
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Proyectos;
