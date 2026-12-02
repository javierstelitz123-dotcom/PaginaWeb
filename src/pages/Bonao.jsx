import React, { useState } from "react";
import { FaMapMarkerAlt, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./Bonao.css";

import Vistasol from "../assets/vistasol.png";
import Dimher from "../assets/Dimher.png";
import Paraiso from "../assets/Paraiso.webp";
import Amalia2 from "../assets/amalia.png";
import Soto from "../assets/soto1.png";
import Bumba from "../assets/Bumba.webp";
import Amalia from "../assets/amalia.png";
import Alamos from "../assets/Alamos.png";


const Bonao = () => {
  const navigate = useNavigate();
  const [filtro, setFiltro] = useState(""); 
  const [proyectosFiltrados, setProyectosFiltrados] = useState([]);
  const [ubicacionFiltro, setUbicacionFiltro] = useState("todas");

  // Datos de proyectos de Bonao + Nagua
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

  // Filtrado
  const filtrarProyectos = () => {
    const filtrados = proyectos.filter((proyecto) => {
      const coincideNombre = proyecto.nombre.toLowerCase().includes(filtro.toLowerCase());
      const coincideUbicacion =
        ubicacionFiltro === "todas" ||
        proyecto.ubicacion.toLowerCase() === ubicacionFiltro.toLowerCase();
      return coincideNombre && coincideUbicacion;
    });
    setProyectosFiltrados(filtrados);
  };

  const volverInicio = () => {
    navigate("/");
  };

  const irADetalle = (ruta) => {
    navigate(ruta);
  };

  const mostrarProyectos = proyectosFiltrados.length > 0 ? proyectosFiltrados : proyectos;

  return (
    <>
      <section className="bonao-section">
        <div className="bonao-overlay">
          <h1 className="bonao-titulo">Bonao</h1>
        </div>
      </section>

      <div className="bonao-contenido">
        <div className="bonao-busqueda-card">
          <h3 className="bonao-busqueda-title">Buscar propiedad</h3>

          <input
            type="text"
            className="bonao-input"
            placeholder="¿Qué estás buscando?"
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
          />

          <select
            className="bonao-select"
            value={ubicacionFiltro}
            onChange={(e) => setUbicacionFiltro(e.target.value)}
          >
            <option value="todas">Todas las ubicaciones</option>
            <option value="bonao">Bonao</option>
            <option value="nagua">Nagua</option> {/* Nueva opción */}
          </select>

          <button className="bonao-filtrar-btn" onClick={filtrarProyectos}>
            <FaMapMarkerAlt className="bonao-filtrar-icon" />
            Filtrar Ahora
          </button>
        </div>

        <div className="bonao-tarjetas-wrapper">
          {mostrarProyectos.map((proyecto, index) => (
            <div className="bonao-card" key={index}>
              <img
                className="bonao-card-img"
                src={proyecto.imagen}
                alt={proyecto.nombre}
              />
              <div className="bonao-card-body">
                <h3 className="bonao-card-title">{proyecto.nombre}</h3>
                <div className="bonao-card-location">
                  <FaMapMarkerAlt className="location-icon" />
                  <span>{proyecto.ubicacion}</span>
                </div>
                <div className="bonao-card-footer">
                  <button
                    className="bonao-detalles-btn"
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

export default Bonao;
