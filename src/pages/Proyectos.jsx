import React, { useState, useEffect } from "react";
import "./Proyectos.css";
import { MapPin, ArrowUpRight, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Paraiso from "../assets/Paraiso.webp";
import Saman from "../assets/saman.webp";
import Soto from "../assets/soto1.png";
import Amalia from "../assets/amalia.png";
import Dimher from "../assets/Dimher.png";
import Bumba from "../assets/Bumba.webp";
import Alamos from "../assets/Alamos.png";
import Vistasol from "../assets/vistasol.png";

/* "galeria" repite la imagen como marcador: cámbiala por tus fotos reales. */
const proyectos = [
  { id: 1, numero: "01", nombre: "Paraiso Escondido", ubicacion: "Bonao", categoria: "Residencial exclusivo", etiqueta: "Edición destacada",
    resumen: "Un concepto residencial diseñado para quienes buscan amplitud, privacidad y armonía con el entorno natural de Bonao. Espacios pensados para el confort familiar contemporáneo.",
    detallesRapidos: ["Solares y Villas", "Acceso Controlado", "Entorno Natural"], ficha: { Tipo: "Solares y villas", Ambiente: "Natural y privado" },
    img: Paraiso, galeria: [Paraiso, Paraiso, Paraiso], ruta: "/proyecto1", formato: "destacado" },
  { id: 2, numero: "02", nombre: "Residencial El Samán", ubicacion: "Bonao", categoria: "Desarrollo habitacional",
    resumen: "La evolución de un proyecto consolidado. Infraestructura moderna, calles definidas y una ubicación estratégica con fácil conexión a las principales vías de la ciudad.",
    detallesRapidos: ["Segunda Etapa", "Servicios Básicos", "Alta Plusvalía"], ficha: { Etapa: "Segunda etapa", Ventaja: "Conexión vial" },
    img: Saman, ruta: "/proyecto2", formato: "vertical" },
  { id: 3, numero: "03", nombre: "Residencial Don Soto", ubicacion: "Bonao", categoria: "Urbanización residencial",
    resumen: "Tranquilidad y planificación urbana en un ambiente acogedor. Ideal tanto para construir el hogar familiar como para asegurar una inversión patrimonial sólida.",
    detallesRapidos: ["Zona Tranquila", "Trazado Urbano", "Inversión Segura"], ficha: { Uso: "Vivienda o inversión", Ambiente: "Tranquilo" },
    img: Soto, ruta: "/proyecto3", formato: "vertical" },
  { id: 4, numero: "04", nombre: "Residencial Doña Amalia", ubicacion: "Bonao", categoria: "Comunidad consolidada",
    resumen: "Nuestro proyecto insignia de crecimiento orgánico en Bonao, caracterizado por su ambiente familiar, seguridad y cercanía a centros educativos y comerciales.",
    detallesRapidos: ["Comunidad Activa", "Céntrico", "Listo para Construir"], ficha: { Estado: "Listo para construir", Cercanía: "Colegios y comercios" },
    img: Amalia, galeria: [Amalia, Amalia, Amalia], ruta: "/proyecto4", formato: "ancho" },
  { id: 5, numero: "05", nombre: "Residencial Dimher", ubicacion: "Bonao", categoria: "Sello arquitectónico",
    resumen: "Proyecto que lleva nuestra firma institucional. Combina diseño funcional, estándares de calidad constructiva y espacios pensados para perdurar en el tiempo.",
    detallesRapidos: ["Sello Dimher", "Diseño Funcional", "Excelente Ubicación"], ficha: { Firma: "Dimher", Enfoque: "Diseño funcional" },
    img: Dimher, ruta: "/proyecto5", formato: "vertical" },
  { id: 6, numero: "06", nombre: "Residencial Don Bumba", ubicacion: "Bonao", categoria: "Proyecto residencial",
    resumen: "Un espacio concebido bajo criterios de accesibilidad y bienestar, ofreciendo un entorno sereno sin alejarse del dinamismo comercial de Monseñor Nouel.",
    detallesRapidos: ["Fácil Acceso", "Ambiente Familiar", "Terrenos Amplios"], ficha: { Terrenos: "Amplios", Acceso: "Fácil" },
    img: Bumba, ruta: "/proyecto6", formato: "vertical" },
  { id: 7, numero: "07", nombre: "Residencial Los Álamos", ubicacion: "Bonao", categoria: "Entorno verde",
    resumen: "Inspirado en la frescura y serenidad de la naturaleza. Un proyecto pensado para disfrutar de un microclima agradable y vistas despejadas.",
    detallesRapidos: ["Áreas Verdes", "Clima Fresco", "Privacidad"], ficha: { Entorno: "Áreas verdes", Clima: "Fresco" },
    img: Alamos, ruta: "/proyecto7", formato: "vertical" },
  { id: 8, numero: "08", nombre: "Residencial Vista Sol", ubicacion: "Nagua", categoria: "Expansión Costa Norte", etiqueta: "Próximo a UASD Nagua",
    resumen: "Nuestra propuesta estratégica en la costa norte. Ubicado en una zona de alto crecimiento académico y residencial en Nagua, ideal para vivienda o renta.",
    detallesRapidos: ["Ubicación Estratégica", "Cerca de UASD", "Alto Retorno"], ficha: { Uso: "Vivienda o renta", Cercanía: "UASD Nagua" },
    img: Vistasol, galeria: [Vistasol, Vistasol, Vistasol], ruta: "/proyecto8", formato: "ancho" },
];


const pasos = [
  { t: "Conversamos", d: "Nos cuenta si busca vivienda, inversión o renta." },
  { t: "Visita", d: "Recorremos el terreno y vemos planos y disponibilidad." },
  { t: "Elige", d: "Revisamos opciones de solar y financiamiento." },
  { t: "Formaliza", d: "Firmamos con la documentación legal en regla." },
];

const Proyectos = () => {
  const navigate = useNavigate();
  const [activo, setActivo] = useState(0);
  const [zona, setZona] = useState("Todos");
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const lista = zona === "Todos" ? proyectos : proyectos.filter((p) => p.ubicacion === zona);
  const cuenta = (z) => proyectos.filter((p) => p.ubicacion === z).length;
  const irCatalogo = () => document.getElementById("pz-catalogo")?.scrollIntoView({ behavior: "smooth" });
  const elegirZona = (z) => { setZona(z); setTimeout(irCatalogo, 50); };

  return (
    <div className="pz">
      {/* HERO */}
      <header className="pz-hero">
        <img className="pz-hero-img" src={Paraiso} alt="" />
        <div className="pz-hero-shade" />
        <div className="pz-hero-in">
          <p className="pz-hero-kicker">Grupo Dimher · Bonao y Nagua</p>
          <h1>Tierra con futuro,<br />lista para su historia.</h1>
          <p className="pz-hero-lead">
            Ocho desarrollos residenciales planificados, con calles definidas, ubicaciones estratégicas y respaldo legal. Para construir su hogar o invertir con tranquilidad.
          </p>
          <div className="pz-hero-actions">
            <button className="pz-btn-sun" onClick={irCatalogo}>Ver proyectos <ArrowRight size={18} /></button>
            <button className="pz-btn-ghost" onClick={() => navigate("/contacto")}>Hablar con un asesor</button>
          </div>
        </div>
        <ul className="pz-hero-stats">
          <li><b>+14</b> desarrollos</li>
          <li><b>2</b> provincias</li>
          <li><b>100%</b> respaldo legal</li>
        </ul>
      </header>

{/* PORTAFOLIO: índice + imagen */}
<section className="pz-panels-wrap">
  <div className="pz-inner">
    <h2 className="pz-h2">Recorra el portafolio</h2>
  

    <div className="pz-show">
      {/* Índice (aquí vive la ubicación, no se repite abajo) */}
      <ul className="pz-index">
        {proyectos.map((p, i) => (
          <li key={p.id}>
            <button
              type="button"
              className={`pz-row ${activo === i ? "on" : ""}`}
              onMouseEnter={() => setActivo(i)}
              onFocus={() => setActivo(i)}
              onClick={() => setActivo(i)}
            >
              <span className="pz-row-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="pz-row-t">
                <strong>{p.nombre}</strong>
        
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Imagen + nombre y descripción */}
      <div className="pz-stage-wrap">
        <div
          className="pz-stage"
          role="link"
          tabIndex={0}
          onClick={() => navigate(proyectos[activo].ruta)}
          onKeyDown={(e) => e.key === "Enter" && navigate(proyectos[activo].ruta)}
        >
          {proyectos.map((p, i) => (
            <img
              key={p.id}
              src={p.img}
              alt={p.nombre}
              className={activo === i ? "on" : ""}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
            />
          ))}
        </div>

        <div className="pz-detail">
          <div className="pz-detail-main">
            <h3>{proyectos[activo].nombre}</h3>
            <p>{proyectos[activo].resumen}</p>
          </div>
          <button className="pz-link-sun" onClick={() => navigate(proyectos[activo].ruta)}>
            Ver proyecto <ArrowUpRight size={17} />
          </button>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* ZONAS */}
      <section className="pz-zonas">
        <button className={`pz-zona ${zona === "Todos" ? "on" : ""}`} onClick={() => elegirZona("Todos")}>
          <span className="pz-zona-n">{proyectos.length}</span><span>Todos los proyectos</span>
        </button>
        <button className={`pz-zona ${zona === "Bonao" ? "on" : ""}`} onClick={() => elegirZona("Bonao")}>
          <span className="pz-zona-n">{cuenta("Bonao")}</span><span>En Bonao, Monseñor Nouel</span>
        </button>
        <button className={`pz-zona ${zona === "Nagua" ? "on" : ""}`} onClick={() => elegirZona("Nagua")}>
          <span className="pz-zona-n">{cuenta("Nagua")}</span><span>En Nagua</span>
        </button>
      </section>

      {/* CATÁLOGO */}
      <main id="pz-catalogo" className="pz-cat">
        {lista.map((p, i) => (
          <article key={p.id} className={`pz-fila ${i % 2 ? "inv" : ""}`}>
            <div className="pz-fila-media" onClick={() => navigate(p.ruta)}>
              <img src={p.img} alt={p.nombre} loading="lazy" />
              {p.etiqueta && <span className="pz-tag-sun">{p.etiqueta}</span>}
              <div className="pz-thumbs">
                {(p.galeria || [p.img, p.img, p.img]).map((g, k) => (<img key={k} src={g} alt="" />))}
              </div>
            </div>
            <div className="pz-fila-txt">
              <span className="pz-big">{p.numero}</span>
              <p className="pz-cat-name">{p.categoria} · {p.ubicacion}</p>
              <h3>{p.nombre}</h3>
              <p className="pz-res">{p.resumen}</p>
              <dl className="pz-ficha">
                {Object.entries(p.ficha).map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
              </dl>
              <ul className="pz-tags">{p.detallesRapidos.map((t) => (<li key={t}>{t}</li>))}</ul>
              <button className="pz-btn-pine" onClick={() => navigate(p.ruta)}>Ver ficha técnica <ArrowUpRight size={18} /></button>
            </div>
          </article>
        ))}
      </main>

      {/* PROCESO */}
      <section className="pz-proceso">
        <h2 className="pz-h2 light">Del primer contacto a su solar</h2>
        <ol>
          {pasos.map((s, i) => (<li key={s.t}><span>{i + 1}</span><h4>{s.t}</h4><p>{s.d}</p></li>))}
        </ol>
      </section>

      {/* CIERRE */}
      <section className="pz-cierre">
        <h2>¿Qué proyecto encaja con usted?</h2>
        <p>Le enviamos planos, disponibilidad actualizada y opciones de financiamiento.</p>
        <button className="pz-btn-sun" onClick={() => navigate("/contacto")}>Solicitar información <ArrowRight size={18} /></button>
      </section>
    </div>
  );
};

export default Proyectos;