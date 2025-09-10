import React from "react";

const OFERTAS = [
  { nombre: "Pollo", precio: "10,00€" },
  { nombre: "Pollo y Patatas", precio: "13,00€" },
  { nombre: "Pollo y Ensalada", precio: "14,00€" },
  { nombre: "Pollo y Surtido de Croquetas", precio: "14,50€" },
  { nombre: "Pollo, Patatas y Lagrimitas", precio: "15,50€" },
  { nombre: "Pollo, Patatas y 1/4 Pescado", precio: "17,00€" },
  { nombre: "Pollo, Patatas, Pimientos Fritos y 1/4 de Fritura a Elegir", precio: "19,00€" },
];

function OfertaCard({ nombre, precio }) {
  return (
    <div
      className="bg-white border border-gray-200 rounded-2xl shadow-lg flex flex-col pl-6 pr-6 py-5 w-[220px] min-h-[160px] mx-auto group relative mb-4 overflow-hidden cursor-pointer"
    >
      <div className="absolute left-0 top-0 bottom-0 w-2 bg-red-600 rounded-l-2xl z-0" />
      <div className="relative z-10 flex flex-col h-full">
        <h4 className="text-base xs:text-lg font-bold uppercase transition-colors duration-300 text-gray-900 group-hover:text-red-700">
          {nombre}
        </h4>
        <span className="mt-auto text-red-700 font-extrabold text-lg tracking-wide">
          {precio}
        </span>
      </div>
    </div>
  );
}

export default function Ofertas() {
  return (
    <section
      id="ofertas"
      className="pt-0 pb-12 bg-white px-2 sm:px-6 flex justify-center"
    >
      <div className="w-full max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {OFERTAS.map((oferta, i) => (
            <OfertaCard key={i} nombre={oferta.nombre} precio={oferta.precio} />
          ))}
        </div>
      </div>
    </section>
  );
}
