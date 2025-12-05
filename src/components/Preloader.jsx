import React, { useEffect, useState } from "react";
import "./Preloader.css";

const Preloader = () => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Espera un momento antes de iniciar el fade-out
    const timer = setTimeout(() => {
      setFadeOut(true);
    }, 800); // ⬅ MENOS brusco, empieza fade-out rápido pero suave

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`preloader ${fadeOut ? "fade-out" : ""}`}>
      <img
        src="https://grupodimher.com/assets/images/logo_icon/logo.png"
        alt="Logo Dimher"
        className="preloader-logo"
      />
    </div>
  );
};

export default Preloader;
