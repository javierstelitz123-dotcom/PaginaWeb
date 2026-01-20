import React from "react";
import "./Proyectos.css";
import { MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { HashLink } from "react-router-hash-link";





const proyecto1 =
  "https://lh3.googleusercontent.com/rd-gg-dl/ABS2GSmHT8MznDx334FDBsbNiL5pvOS-zt8fDLkpvR9MdY5kLXvtYYoLOmhSUXbC8ermdJn42wRHHo4twO-UpN3tXrOwRVoMZbz3jD1FkHpPnvxfjIqpFIm8uwnS-MoFoGoL9W4ljj8lr9R4nL9bYrrpyuYzW9XgEgAkK6Ysccm56aIxfkDsUOGmYZjZGaXXt6Q5OaKFC-IWoT_hmxX67jeWSp3jmJ9dQSbwmTB8AUrf7GDO9mt0-vBrIZcaVSu0rJx1VYmdJ2rrfkna8GqvlS69cjjGEWMw3pJL7CPb4CE12uId2_5kTkQEZjxVpauTh02Ds3-iu70uw40SSaCUwe-FjSE00Q1iX5kiOPwtlnKyUSj79-LKe4Fa7e7VBhfA22xzgBrO5_o8bDo9OdnVMqb9wIlkSfDJ2ldbi52dKBh7uViqcoQ2zGWm-Apco3wt-UoZHVLPP9F2kKqG0eJT2P1GUSB6xWZ272px8bc4bLWf7NAQ7uCaFzRXCjh9abVoMyusE_ehvlpoDndjZjxdr7vHpwW-gm8ZNzdboutYs8_OIJuFDiDFnLlpycZePLO3t6iSI5K_I_rW7o5PFQtt8FnpzP7wReLXrQswvJZ322NJr1CvX3M7tCctAaeHbwZiymgy38v1dsN63T94aPxlF2DMocXVvO-IOsqV9sgJaxzXClfSZepFeIFzDw9zHnHacywTmy2MkgY4LrBZNR3ZLQGrFcnAkrqlsKb-zhg3ROqPg_gvmawiyyo5Cu64Jh_iUOeXf_kV3ffvcEI0KRVwK4NZ4X8i1eEobAy_TqTiulDGBMCNHJEXMLBTG1N7idNtaKSksV-8BdGRHj6wBW-AaTkzdNi8Ob8EYYbFTUE2gwMYVrwgXi8PL3erXv1ak_k1qrOPotXbqKwQEqMck7MOJS-rq7kMCZKfSXB7vNsfBBcMUK4nK0LkmNfe7eS9vmyAuHs539pymhF00TTZTkK3o9hyieFfv33GPp9rJPfyO4YCxGqr5tanqlfBEqzqwwp8wOAQ6T8SGHHngXG9_-ANHx0yMhpvrXDoKnJgcViSSuhzL6GyIJaJuTOP4Q_6mJzr9IuvMUGDvxmXEEp0vi0bdUfd16KZj9NiNEExvXGW-QiriOQyI-8otkMxXA5mcwG8bB-B9jScFj0RTDr7hGJ6ZhABjea2BtIQA1ETJGadgLvgLYPWF9ixLspy=s1024-rj";

const proyecto2 =
  "https://lh3.googleusercontent.com/rd-gg-dl/ABS2GSk29qqicoubalSMBR-FLanhbUtQ3pVozjCQy2pVRjPNCMXnYsKQu7V7fiS45_gA0L1PeIWTRSTPgPfc7lWMFOEON26153jYPRqiYK723jijE2noHpR8Dbx-wqeSf6dYos9PIVCfYERDprotIUGXWIZzmB-LCr_2t5a_t-0uATyvyhb7w6yJNu7F8ODXx357ewMT7vN3EsGjGgieNLNQjzFHozObSn2sSgOdrOZvC-qffHTyw686esK2oqJnKheB3ohReGBtrZH2hIO34hzmxes_gHG2LHu56PTpp1WxYRXrql-9ZiOCCRJjokqdKGTF114mFfpY6ghwRHs-cTvrsWRzo9RB6w4sszl6PbyspD68hDUczK5ANlaIVKytuIXha5mNtFYZgtVLm-B_dEvrvaOkMGGO46f1EucxEd9Th4M8n55fR7gfGggln443o_aTPkxlix4nlxHR6r6MrrSCTuLi9uPkITiUUtONFCmCOIoNcwwH3Dr7O_536NzwFlmaKl7BmxhNbVEnwOlhx2MMdi_rG5j1ejqtVRQWItoDsSbA7Z0ydczCxGUxCIadlRPbAi4bGYJViZ9dbq16wsl54mErlws5PBZyWwM82Rvj5z50ztdpIFHKMtBqd2HLLxPYRKm6Hd4FuPdRg1zCHuc4K_bLFcZVmrB1nmjDeUTOi2Wb3kmJQKbdr-2FVq9rTNWXmqUAxZG1RotLJCwDoNF-ZFuSIVYlmp5AbbnStQg1TstlNu6VMRHOmjUyzyoAuaUXEad_iY8VVbaLNnRPPO8anFIzJFHHG5Ga4IJOktWHOExHSIeJWQJE-i9-7l7qSR0CBJxIm1QqaQJpzwymaO_17wYjY2nNrQKd1tE1pSH9t-ZU82QymsFgPv_L-TZi5lkirmqkNre77IxJdtj9YJ5YagKJz76yKClB5KEJxew-bZidH85iEa_e4hZa-wubjQ3gD-yG1XseYRHNtyC6iSfzx6M9UZ6rqSqOAKtfeg3KvdnCdo9k-3cWfM5lLpTmbU2IoZtHQsAEdwK-ut15yzrQigAXbHxQRJkHfE_BYo9UaMOPHjz_WtpWq21Fvma8NY98scb0T0VrRNBtafaPG5saUCBOemi_maX_iVtaE2dAn7t9sNDwj_874jJx5f53pXTGEbUSF3WzNmAE_TulO1J7pgL6MR7JASVJNEcrVOOJ461ToTimqNw=s1024-rj";

const proyecto3 =
  "https://lh3.googleusercontent.com/rd-gg-dl/ABS2GSkge7QWZFbcsUKcpyqpWiuq6XPf-lmdKaI39EPAaQL39qxmT83Qsa35qyIszEAAiJTMXwR_Y2LTg2ZOM7orx87KBzRKeaB_zbtGZUIHWLA2zy507sL9Lm2H0qQki49LOS-6qGn2JTJVs6vyQM5D6OSMvMofjpGiCyzsfVOJtdRKuM3ZRiiOtrQ1MA2A-pGZk5KF8hMPa5Xq3rWW_pt87HfwkgfdsD-0-p6o5HBF-9QaZq6zB8xzJuIue0wLAsHOQwO3exTamrXi2YUYFjAKcKVIX8B6YHJEQV-0MW8LdkCljr3HmWEhVTViE7OInDlTUsgReQAkl3oYFUnxDt2zP_68bByikc05BWw8IEkTzlL58xakKMsER0dmbbWXuhAwD0Z_MGJAUWo3N2q_PgLA0QvoP6vZHye5uwBe5G9z4wu01jfjFiU2BjQW__Quw-9bt-QBEoTPKGymvKKp8TcaILf3VgLKE6YJW8kEN4ntnfiYIi6F7BgNhDcU1-1E7LuCQblyHuBNI5PfGiMkJwH5j6_6p_kmiwXrHKw9QzuhoxdkyJCIhzJgmpuwn2VM_iRsjrQusnu3SlAAEpHU-o1VwP8ZOZbPZCFcRR2AAxIYvJEqpAVFVfhsdv9nUQG93FcdQtFPcHOK0-Z-4ssoX3Z6wLJTvx8Oi17QIP90qnIzjillbvlnJNyMhwbyp3MzLm6kcAhfJdf7SSOKLRMEeHj7O3H5YC4eE5HZDFwyjVaN75pBrXlWTvImNDHbyGLnwYSSq1NS1-p1OaRjP2UrMBQEooz9oylOaexRYcrt8aTQbjA7DNccHa9tFWGKF2a0g8am9UAHqYQnaLl7XUNydvO5eg-O9HAnMepNtOyKoCsfXOOzZs4GGrJX4tnYL1DivrGqNRAy9VizPJj1FqSAlk-Un4Rf7F9RSrUkBxQLwDOIbZe3gAyQwRMqh4UCA-lN4r5GE8nTnY5NnVq2FKqI_aDoBbsAKd7cXk-rBuE95cU4ZeW2V10_QJLvTKWshvTADSG5w30gmbl74uqNuIeixUymN27mor5KHaqWIormsgaiIPpcYR3t6QE8ECFpy7EI60jGrMzwNONsEYSuukiHXtMQYqN_QcZ3M1XWnBRppGBlGNq-ukc9P12dKUUhVegbTBE2Dk1fqEJCoQf0sTGLuUUZ13kwiy1GsUf9Hu5AiFISKMwqCsO2Vwkg=s1024-rj";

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
