import React, { useEffect, useState } from "react";
import SectionBanner from "../components/Banner";
import MenuCarouselSecuencial from "./Menu/MenuCarouselSecuencial";
import noScrollbarStyle from "./Menu/noScrollbarStyle";
import { MENUS } from "../data/menu-data";

export default function Menu({ id }) {
  const [visibleIndexes, setVisibleIndexes] = useState([]);
  const [alreadyShownIndexes, setAlreadyShownIndexes] = useState([]);

  // Marca como ya mostrados todos los índices que estén visibles
  useEffect(() => {
    setAlreadyShownIndexes((shown) =>
      [...new Set([...shown, ...visibleIndexes])]
    );
  }, [visibleIndexes]);

  useEffect(() => {
    if (!id) return;

    if (id === "menu" || id === "carta") {
      let idx = 0;
      setVisibleIndexes([]);
      const interval = setInterval(() => {
        setVisibleIndexes((prev) => {
          const next = prev.length < MENUS.length ? [...prev, prev.length] : prev;
          return next;
        });
        idx++;
        if (idx >= MENUS.length) clearInterval(interval);
      }, 200);
      return () => clearInterval(interval);
    } else if (id === "ofertas") {
      setVisibleIndexes([0]);
    } else {
      setVisibleIndexes([]);
    }
  }, [id]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const menuImageURL = "/carta_kokoro.png";

  return (
    <>
      <div className="hidden bg-yellow-600 bg-gray-800 bg-green-700 bg-red-600 bg-orange-700"></div>
      <style>{noScrollbarStyle}</style>

      <section id="carta" className="bg-black pt-12" style={{ scrollMarginTop: "80px" }}>
<SectionBanner style={{ backgroundColor: "black" }}>
  <div className="flex items-center justify-center">
    CARTA
    <a
      href={menuImageURL}
      download="carta-kokoro.png"
      aria-label="Descargar la carta"
      className="ml-4 text-white hover:text-blue-400 transition-colors duration-200"
      title="Descargar la carta"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={2}
        stroke="currentColor"
        className="w-7 h-7"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
        />
      </svg>
    </a>
  </div>
</SectionBanner>
      </section>

      <div className="bg-white px-2 sm:px-6 min-h-screen flex flex-col items-center">
        <div className="w-full max-w-6xl space-y-6 pt-4">
          <section id="ofertas" style={{ scrollMarginTop: "80px" }}>
            <MenuCarouselSecuencial
              titulo={MENUS[0].titulo}
              color={MENUS[0].color}
              colorLine={MENUS[0].colorLine}
              items={MENUS[0].items}
              visible={visibleIndexes.includes(0)}
              alreadyShown={alreadyShownIndexes.includes(0)}
              className="mt-6" // Added top margin to the carousel
            />
          </section>
          {MENUS.slice(1).map((section, i) => (
            <section
              id={section.titulo.toLowerCase()}
              key={section.titulo}
              style={{ scrollMarginTop: "80px" }}
            >
              <MenuCarouselSecuencial
                titulo={section.titulo}
                color={section.color}
                colorLine={section.colorLine}
                items={section.items}
                visible={visibleIndexes.includes(i + 1)}
                alreadyShown={alreadyShownIndexes.includes(i + 1)}
                className="mt-6" // Added top margin to the carousel
              />
            </section>
          ))}
        </div>

        {/* Modern Separator at the Top */}

        <div className="w-full flex flex-col items-center mt-24 mb-8">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 text-center drop-shadow-lg uppercase tracking-wide">
            ¿Quieres pedir a domicilio?
          </h3>
          <p className="text-lg font-medium text-gray-300 mb-3 text-center">
            Consulta nuestros precios de reparto a domicilio.
          </p>

          <a
            href="#reparto"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-lg transition duration-200 mt-6"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
              className="h-8 w-8 text-white"
            >
              <path d="M3 6a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v9h1.382a3 3 0 0 1 2.122.879l2.292 2.292A1 1 0 0 1 21 19h-1a3 3 0 1 1-6 0H10a3 3 0 1 1-6 0H3a1 1 0 0 1-1-1V6zm2 11a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm10 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm2-2V7H5v8h10z" />
            </svg>
            Ver precios de reparto
          </a>
        </div>
      </div>
    </>
  );
}
