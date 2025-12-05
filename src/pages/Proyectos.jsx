import React from "react";
import "./Proyectos.css";
import { MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { HashLink } from "react-router-hash-link";





const proyecto1 =
  "https://grupodimher.com/assets/images/property/gallery/682ec1858da4a1747894661.jpg";

const proyecto2 =
  "https://grupodimher.com/assets/images/property/gallery/682ebf84a7eca1747894148.jpg";

const proyecto3 =
  "https://grupodimher.com/assets/images/property/thumb/682eba0839c291747892744.jpg";

const proyecto4 =
  "https://novaris.grupodimher.com/documentos/empresas/877/pr8/FEP76RK2EQ6X2A8AQ4YRFW8F87537XQDY6P3T0P6NS121EVP8R6TLJZQML6T.jpg";

const proyecto5 =
  "http://localhost:3000/static/media/imagen6.6537134f4d778a8758df.jpg";

const proyecto6 =
  "https://grupodimher.com/assets/images/property/gallery/682eb643ae3e61747891779.jpeg";

  const proyecto7 =
"https://grupodimher.com/assets/images/property/gallery/682ead7934db81747889529.jpg";

const proyecto8 =
  "https://grupodimher.com/assets/images/property/gallery/67f8e5d9499731744365017.jpg";

const Proyectos = () => {
  const navigate = useNavigate();

  return (
    <section className="proyectos-section">
      <div className="background-shapes"></div>

      <div className="proyectos-content">
        <div className="imagen-container">
         
          <div id="proyectos-header" className= "overlay-text"><strong>Proyectos</strong></div>
        </div>

        <div className="proyectos-grid">
          {/* Proyecto 1 */}
          <div className="proyecto-card">
            <img src={proyecto1} alt="Villas el Americano" className="proyecto-img" />
            <div className="proyecto-info">
              <h3 className="proyecto-nombre">Villas el Americano</h3>
              <div className="proyecto-ubicacion">
                <MapPin className="icono-ubicacion" />
                <span>Bonao</span>
              </div>
              <button className="btn-detalles" onClick={() => navigate("/proyecto1")}>
                Detalles
              </button>
            </div>
          </div>

          {/* Proyecto 2 */}
          <div className="proyecto-card">
            <img src={proyecto2} alt="Residencial Doña Amalia 2" className="proyecto-img" />
            <div className="proyecto-info">
              <h3 className="proyecto-nombre">Residencial Doña Amalia 2</h3>
              <div className="proyecto-ubicacion">
                <MapPin className="icono-ubicacion" />
                <span>Bonao</span>
              </div>
              <button className="btn-detalles" onClick={() => navigate("/proyecto2")}>
                Detalles
              </button>
            </div>
          </div>

          {/* Proyecto 3 */}
          <div className="proyecto-card">
            <img src={proyecto3} alt="Residencial Don Soto" className="proyecto-img" />
            <div className="proyecto-info">
              <h3 className="proyecto-nombre">Residencial Don Soto</h3>
              <div className="proyecto-ubicacion">
                <MapPin className="icono-ubicacion" />
                <span>Bonao</span>
              </div>
              <button className="btn-detalles" onClick={() => navigate("/proyecto3")}>
                Detalles
              </button>
            </div>
          </div>

          {/* Proyecto 4 */}
          <div className="proyecto-card">
            <img src={proyecto4} alt="Residencial Doña Amalia" className="proyecto-img" />
            <div className="proyecto-info">
              <h3 className="proyecto-nombre">Residencial Doña Amalia</h3>
              <div className="proyecto-ubicacion">
                <MapPin className="icono-ubicacion" />
                <span>Bonao</span>
              </div>
              <button className="btn-detalles" onClick={() => navigate("/proyecto4")}>
                Detalles
              </button>
            </div>
          </div>

          {/* ✅ Proyecto 5 */}
          <div className="proyecto-card">
            <img src={proyecto5} alt="Residencial Dimher" className="proyecto-img" />
            <div className="proyecto-info">
              <h3 className="proyecto-nombre">Residencial Dimher</h3>
              <div className="proyecto-ubicacion">
                <MapPin className="icono-ubicacion" />
                <span>Bonao</span>
              </div>
              <button className="btn-detalles" onClick={() => navigate("/proyecto5")}>
                Detalles
              </button>
            </div>
          </div>

          {/* ✅ Proyecto 6 */}
          <div className="proyecto-card">
            <img src={proyecto6} alt="Residencial Don Bumba" className="proyecto-img" />
            <div className="proyecto-info">
              <h3 className="proyecto-nombre">Residencial Don Bumba</h3>
              <div className="proyecto-ubicacion">
                <MapPin className="icono-ubicacion" />
                <span>Bonao</span>
              </div>
              <button className="btn-detalles" onClick={() => navigate("/proyecto6")}>
                Detalles
              </button>
            </div>
          </div>
{/* ✅ Proyecto 7 */}
          <div className="proyecto-card">
            <img src={proyecto7} alt="Residencial los Alamos" className="proyecto-img" />
            <div className="proyecto-info">
              <h3 className="proyecto-nombre">Residencial los Alamos</h3>
              <div className="proyecto-ubicacion">
                <MapPin className="icono-ubicacion" />
                <span>Bonao</span>
              </div>
              <button className="btn-detalles" onClick={() => navigate("/proyecto7")}>
                Detalles
              </button>
            </div>
          </div>
          {/* ✅ Proyecto 8 */}
          <div className="proyecto-card">
            <img src={proyecto8} alt="Residencial los Alamos" className="proyecto-img" />
            <div className="proyecto-info">
              <h3 className="proyecto-nombre">Vista Sol</h3>
              <div className="proyecto-ubicacion">
                <MapPin className="icono-ubicacion" />
                <span>Nagua</span>
              </div>
              <button className="btn-detalles" onClick={() => navigate("/proyecto8")}>
                Detalles
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Proyectos;
