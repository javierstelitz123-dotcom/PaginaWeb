
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

// COMPONENTES GLOBALES
import Header from "./components/Header";
import FooterProfesional from "./components/FooterProfesional";
import ScrollToTopButton from "./components/ScrollToTopButton";
import Preloader from "./components/Preloader";

// PÁGINAS
import Inicio from "./pages/Inicio";
import Contacto from "./pages/Contacto";
import Nosotros from "./pages/Nosotros";
import Proyectos from "./pages/Proyectos";
import FAQ from "./pages/FAQ";

import Proyecto1 from "./pages/Proyecto1";
import Proyecto2 from "./pages/Proyecto2";
import Proyecto3 from "./pages/Proyecto3";
import Proyecto4 from "./pages/Proyecto4";
import Proyecto5 from "./pages/Proyecto5";
import Proyecto6 from "./pages/Proyecto6";
import Proyecto7 from "./pages/Proyecto7";
import Proyecto8 from "./pages/Proyecto8";

import BlogGrupoDimher from "./components/BlogGrupoDimher";
import Blog1 from "./pages/Blog1";

import Nagua from "./pages/Nagua";
import Bonao from "./pages/Bonao";
import Ciudades from "./pages/Ciudades";

import ProyectoRouter from "./pages/ProyectoRouter";

// COMPROBACIÓN DE IMPORTACIONES
const componentes = {
  Header,
  FooterProfesional,
  ScrollToTopButton,
  Preloader,
  Inicio,
  Contacto,
  Nosotros,
  Proyectos,
  FAQ,
  Proyecto1,
  Proyecto2,
  Proyecto3,
  Proyecto4,
  Proyecto5,
  Proyecto6,
  Proyecto7,
  Proyecto8,
  BlogGrupoDimher,
  Blog1,
  Nagua,
  Bonao,
  Ciudades,
  ProyectoRouter,
};

console.table(
  Object.entries(componentes).map(([nombre, componente]) => ({
    componente: nombre,
    tipo: typeof componente,
    tieneDefault: Boolean(componente?.default),
    tipoReact: componente?.$$typeof
      ? String(componente.$$typeof)
      : "No aplica",
  }))
);

// CONTENIDO PRINCIPAL
function AppContent() {
  const location = useLocation();
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      {/* PRELOADER */}
     {loading && (
  <div className="preloader">
    Cargando Grupo Dimher...
  </div>
)}

      {/* CONTENIDO PRINCIPAL */}
      <div
        style={{
          opacity: loading ? 0 : 1,
          transition: "opacity 0.4s ease",
        }}
      >
        <Header />

        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/proyectos" element={<Proyectos />} />
          <Route path="/faq" element={<FAQ />} />

          {/* BLOG */}
          <Route path="/blog" element={<BlogGrupoDimher />} />
          <Route path="/blog1" element={<Blog1 />} />

          {/* PROYECTOS */}
          <Route path="/proyecto1" element={<Proyecto1 />} />
          <Route path="/proyecto2" element={<Proyecto2 />} />
          <Route path="/proyecto3" element={<Proyecto3 />} />
          <Route path="/proyecto4" element={<Proyecto4 />} />
          <Route path="/proyecto5" element={<Proyecto5 />} />
          <Route path="/proyecto6" element={<Proyecto6 />} />
          <Route path="/proyecto7" element={<Proyecto7 />} />
          <Route path="/proyecto8" element={<Proyecto8 />} />

          {/* CIUDADES */}
          <Route path="/ciudades" element={<Ciudades />} />
          <Route path="/nagua" element={<Nagua />} />
          <Route path="/bonao" element={<Bonao />} />

          {/* RUTA DINÁMICA */}
          <Route
            path="/proyecto/:id"
            element={<ProyectoRouter />}
          />

          {/* RUTAS ADICIONALES */}
          <Route path="/residencial-dimher" element={<Proyecto5 />} />
          <Route path="/villas-americano" element={<Proyecto1 />} />
          <Route path="/residencial-dona-amalia-2" element={<Proyecto2 />} />
          <Route path="/residencial-don-soto" element={<Proyecto3 />} />
          <Route path="/residencial-dona-amalia" element={<Proyecto4 />} />
          <Route path="/residencial-don-bumba" element={<Proyecto6 />} />
          <Route path="/residencial-los-alamos" element={<Proyecto7 />} />
        </Routes>

        <ScrollToTopButton />
        <FooterProfesional />
      </div>
    </>
  );
}

// APLICACIÓN
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
