import React, { useState, useEffect, useRef } from "react";

export default function MenuCard({ nombre, descripcion, precio, colorLine }) {
  const [visible, setVisible] = useState(false);
  const cardRef = useRef(null);

  // Configuración del IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Detectar si el card está en vista
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Solo activamos la visibilidad la primera vez
            if (!visible) {
              setVisible(true);
            }
          }
        });
      },
      { threshold: 0.5 } // Cuando el 50% del card esté visible, activar la animación
    );

    // Iniciar la observación del card
    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    // Limpiar el observer al desmontar el componente
    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, [visible]); // Dependemos de `visible` para no ejecutar más veces

  let desc = null;
  let mainPrecio = precio;
  if (precio?.includes("1/4")) {
    const match = precio.match(/(1\/4)(\s*=\s*)([\d,]+€)/);
    if (match) {
      desc = "1/4";
      mainPrecio = match[3];
    }
  }
  const showDescription = !desc && descripcion;

  return (
    <div
      ref={cardRef}
      className={`
        bg-white border border-gray-200 rounded-2xl shadow-lg flex flex-col items-center mx-auto group relative mb-6 overflow-hidden cursor-pointer
        transition-all duration-700 hover:scale-105
        ${visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-6 pointer-events-none"
        }
        ${"w-[90%] sm:w-[350px]"} // Móvil: 90% de ancho, en pantallas grandes mantiene el tamaño original
        ${"h-full sm:h-[450px]"} // Móvil: altura completa, en pantallas grandes mantiene el tamaño original
      `}
    >
      <div
        className={`absolute left-0 top-0 bottom-0 w-2 ${colorLine} rounded-l-2xl z-0`}
      />
      {/* Borde azul en hover con borde personalizado */}
      <div
        className="absolute inset-0 border-[1.5px] border-transparent group-hover:border-blue-500 rounded-2xl transition-all"
      />
      <div className="relative z-10 flex flex-col h-full items-center justify-between px-4 py-4">
        {/* Imagen expandida ocupando el 70% del height */}
        <img
          src="/logo_kokoro.png"
          alt="Logo"
          className="w-full h-[70%] object-cover mb-4" // Imagen expandida para cubrir el 70% del card
        />
        <h4 className={`
            text-xl font-bold uppercase transition-colors duration-300
            text-gray-900 group-hover:text-[#D42128] text-center w-full
        `}>
          {nombre}
        </h4>
        <span className="mt-2 text-green-700 font-extrabold text-lg tracking-wide text-center w-full">
          {mainPrecio}
        </span>
        {desc && (
          <p className="text-gray-500 text-sm mt-1 mb-2 font-bold text-center w-full">
            {desc}
          </p>
        )}
        {showDescription && (
          <p className="text-gray-500 text-sm mt-1 mb-2 text-center w-full">
            {descripcion}
          </p>
        )}
      </div>
    </div>
  );
}
