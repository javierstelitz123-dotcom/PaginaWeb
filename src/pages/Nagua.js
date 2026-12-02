import React, { useState } from "react";
import "./Nagua.css";
import { FaMapMarkerAlt, FaArrowLeft } from "react-icons/fa"; 
import { useNavigate } from "react-router-dom";


import Vistasol from "../assets/vistasol.png";
import Dimher from "../assets/Dimher.png";
import Paraiso from "../assets/Paraiso.webp";
import Amalia2 from "../assets/amalia.png";
import Soto from "../assets/soto1.png";
import Bumba from "../assets/Bumba.webp";
import Amalia from "../assets/amalia.png";
import Alamos from "../assets/Alamos.png";

const Nagua = () => {
  const navigate = useNavigate();
  const [filtro, setFiltro] = useState(""); // input del usuario
  const [proyectosFiltrados, setProyectosFiltrados] = useState([]);
const [ubicacionFiltro, setUbicacionFiltro] = useState("todas");

  // Datos de proyectos disponibles
 const proyectos = [
  {
    nombre: "Vista Sol",
    ubicacion: "Nagua",
    imagen: Vistasol,
    rutaDetalle: "/proyecto8",
  },
  {
    nombre: "Residencial Dimher",
    ubicacion: "Bonao",
    imagen: Dimher,
    rutaDetalle: "/residencial-dimher",
  },
  {
    nombre: "Villas el Americano",
    ubicacion: "Bonao",
    imagen: Paraiso,
    rutaDetalle: "/villas-americano",
  },
  {
    nombre: "Residencial Doña Amalia 2",
    ubicacion: "Bonao",
    imagen: Amalia2,
    rutaDetalle: "/residencial-dona-amalia-2",
  },
  {
    nombre: "Residencial Don Soto",
    ubicacion: "Bonao",
    imagen: Soto,
    rutaDetalle: "/residencial-don-soto",
  },
  {
    nombre: "Residencial Don Bumba",
    ubicacion: "Bonao",
    imagen: Bumba,
    rutaDetalle: "/residencial-don-bumba",
  },
  {
    nombre: "Residencial Doña Amalia",
    ubicacion: "Bonao",
    imagen: Amalia,
    rutaDetalle: "/residencial-dona-amalia",
  },
  {
    nombre: "Residencial Los Álamos",
    ubicacion: "Bonao",
    imagen: Alamos,
    rutaDetalle: "/residencial-los-alamos",
  },
];


  // Función de filtrado mejorada
  const filtrarProyectos = () => {
    const filtrados = proyectos.filter((proyecto) => {
      const coincideNombre = proyecto.nombre
        .toLowerCase()
        .includes(filtro.toLowerCase());

      const coincideUbicacion =
        ubicacionFiltro === "todas" ||
        proyecto.ubicacion.toLowerCase() === ubicacionFiltro.toLowerCase();

      return coincideNombre && coincideUbicacion;
    });
    setProyectosFiltrados(filtrados);
  };

  // Volver a inicio
  const volverInicio = () => {
    navigate("/");
  };

  // Ir a detalle de proyecto
  const irADetalle = (ruta) => {
    navigate(ruta);
  };

  // Decide qué mostrar: filtrados o por defecto Vista Sol
  const mostrarProyectos =
    proyectosFiltrados.length > 0 ? proyectosFiltrados : [proyectos[0]];

  return (
    <>
      <section className="nagua-section">
        <div className="nagua-overlay">
          <h1 className="nagua-titulo">Nagua</h1>
        </div>
      </section>

      <div className="nagua-contenido">

        <div className="nagua-busqueda-card">
          <h3 className="nagua-busqueda-title">Buscar propiedad</h3>

          <input
            type="text"
            className="nagua-input"
            placeholder="¿Qué estás buscando?"
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
          />

        <select
  className="nagua-select"
  value={ubicacionFiltro}
  onChange={(e) => setUbicacionFiltro(e.target.value)}
>
  <option value="todas">Todas las ubicaciones</option>
  <option value="bonao">Bonao</option>
  <option value="nagua">Nagua</option>
</select>

          <button className="nagua-filtrar-btn" onClick={filtrarProyectos}>
            <FaMapMarkerAlt className="nagua-filtrar-icon" />
            Filtrar Ahora
          </button>
        </div>

        {/* Mostrar tarjetas */}
        <div className="nagua-tarjetas-wrapper">
          {mostrarProyectos.map((proyecto, index) => (
            <div className="nagua-card" key={index}>
              <img
                className="nagua-card-img"
                src={proyecto.imagen}
                alt={proyecto.nombre}
              />

              <div className="nagua-card-body">
                <h3 className="nagua-card-title">{proyecto.nombre}</h3>

                <div className="nagua-card-location">
                  <FaMapMarkerAlt className="location-icon" />
                  <span>{proyecto.ubicacion}</span>
                </div>

                <div className="nagua-card-footer">
                  
                  <button
                    className="nagua-detalles-btn"
                    onClick={() => irADetalle(proyecto.rutaDetalle)}
                  >
                    Detalles
                  </button>
                </div>
              </div>
     
            </div>
          ))}
        </div>

      </div>

      <button className="boton-volver" onClick={volverInicio}>
        <FaArrowLeft />
        Volver
      </button>
    </>
  );
};

export default Nagua;
