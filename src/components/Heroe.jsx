import React, { useState, useEffect, useRef } from "react";

const images = [
  "/background1.jpg",
  "/background3.png",
  "/background1.png",
  "/background4.jpg",
  "/background5.jpg",
];

const descriptionItems = [
  "Pollo frito al estilo tradicional. Crujiente por fuera, jugoso por dentro.",
  "Disfruta también de nuestras hamburguesas gourmet.",
  "Ensaladas frescas, bocadillos y raciones.",
  "Todo tipo de frituras. ¡Perfecto para compartir y repetir!",
];

export default function Heroe() {
  const [index, setIndex] = useState(0);
  const timeoutRef = useRef(null);
  const [showTitle, setShowTitle] = useState(false);
  const [showCarousel, setShowCarousel] = useState(false);
  const [showDescription, setShowDescription] = useState(false);
  const [visibleItems, setVisibleItems] = useState(0);

  useEffect(() => {
    timeoutRef.current = setTimeout(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearTimeout(timeoutRef.current);
  }, [index]);

  useEffect(() => {
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      setTimeout(() => setShowTitle(true), 300);
      setTimeout(() => setShowCarousel(true), isMobile ? 800 : 0);
      setTimeout(() => setShowDescription(true), isMobile ? 1300 : 800);
    };

    handleResize(); // Inicializa el estado en el primer render

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (showDescription) {
      let i = 0;
      const interval = setInterval(() => {
        setVisibleItems((prev) => Math.min(prev + 1, descriptionItems.length));
        i++;
        if (i >= descriptionItems.length) clearInterval(interval);
      }, 400);
      return () => clearInterval(interval);
    }
  }, [showDescription]);

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + images.length) % images.length);
    clearTimeout(timeoutRef.current);
  };

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % images.length);
    clearTimeout(timeoutRef.current);
  };

  return (
    <section
      id="inicio"
      className="relative h-screen min-h-[500px] flex items-center justify-center px-2 sm:px-6 text-center overflow-hidden bg-black"
    >
      <div className="hidden md:block absolute inset-0 w-full h-full z-0 bg-black">
        {images.map((img, i) => (
          <img
            key={img}
            src={img}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            draggable={false}
          />
        ))}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <button
        onClick={prevSlide}
        aria-label="Anterior"
        className="hidden md:flex items-center justify-center absolute top-1/2 left-6 -translate-y-1/2 z-30 bg-black/70 hover:bg-[#9b2226] text-white rounded-full w-14 h-14 transition"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={nextSlide}
        aria-label="Siguiente"
        className="hidden md:flex items-center justify-center absolute top-1/2 right-6 -translate-y-1/2 z-30 bg-black/70 hover:bg-[#9b2226] text-white rounded-full w-14 h-14 transition"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Sección móvil */}
      <div className="w-full flex flex-col md:hidden">
        <h2
          className={`font-child-marker text-2xl xs:text-3xl font-extrabold text-[#9b2226] mb-3 pt-4 drop-shadow-lg z-10 relative mx-auto hero-underline transition duration-700 transform ${
            showTitle ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}
          style={{ width: "fit-content" }}
        >
          Auténtico sabor Grill
        </h2>

        <div
          className={`relative w-full flex items-center justify-center transition-opacity duration-700 ${
            showCarousel ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="relative w-full h-[230px] xs:h-[270px] sm:h-[320px] overflow-hidden rounded-xl">
            {images.map((img, i) => (
              <img
                key={img}
                src={img}
                alt=""
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                  i === index ? "opacity-100" : "opacity-0"
                }`}
                draggable={false}
              />
            ))}
            <div className="absolute inset-0 bg-black/30 rounded-xl"></div>

            <button
              onClick={prevSlide}
              aria-label="Anterior"
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-black/60 hover:bg-[#9b2226] text-white rounded-full w-9 h-9 flex items-center justify-center transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              aria-label="Siguiente"
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-black/60 hover:bg-[#9b2226] text-white rounded-full w-9 h-9 flex items-center justify-center transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div
          className={`mt-8 px-1 transition duration-700 transform ${
            showDescription ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}
        >
          <p className="text-base xs:text-lg text-white mb-5 drop-shadow leading-relaxed">
            Pollo frito al estilo tradicional. Crujiente por fuera, jugoso por dentro.
            <br />
            Nuestra carta también ofrece hamburguesas caseras, ensaladas frescas, bocadillos
            clásicos y deliciosas frituras. ¡El sabor de Andalucía en cada plato!
          </p>
        </div>
      </div>

      {/* Sección PC */}
      <div className="hidden md:flex relative z-10 w-full flex-col items-center justify-center">
        <h2
          className={`font-child-marker text-4xl md:text-6xl font-extrabold text-[#9b2226] mb-4 hero-underline-pc relative transition duration-700 transform ${
            showTitle ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}
        >
          Auténtico sabor Grill
        </h2>

        <ul
          className={`text-lg md:text-xl text-white drop-shadow max-w-2xl mx-auto space-y-3 transition duration-700 transform ${
            showDescription ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}
        >
          {descriptionItems.slice(0, visibleItems).map((item, i) => (
            <li
              key={i}
              className={`flex items-start gap-2 opacity-0 ${
                i % 2 === 0 ? "animate-slide-in-left" : "animate-slide-in-right"
              }`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 flex-shrink-0 text-[#9b2226] mt-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <style jsx>{`
        .hero-underline,
        .hero-underline-pc {
          position: relative;
          display: inline-block;
        }
        .hero-underline::after,
        .hero-underline-pc::after {
          content: "";
          display: block;
          position: absolute;
          left: 0;
          bottom: -2px;
          width: 100%;
          height: 4px;
          background-color: #9b2226; /* Rojo especificado */
          border-radius: 4px;
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-slide-in-left {
          animation: slideInLeft 0.6s ease forwards;
        }

        .animate-slide-in-right {
          animation: slideInRight 0.6s ease forwards;
        }
      `}</style>
    </section>
  );
}