import { FaUser } from "react-icons/fa"; // Instala react-icons si no lo tienes

export default function Footer() {

  const scrollToSection = (e, id) => {
    e.preventDefault(); // Prevent the default anchor link behavior (adding # to URL)
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start' // 'start' aligns the top of the element with the top of the viewport
      });
    }
  };

  return (
    <footer className="bg-[#841717] text-white py-6 text-center flex flex-col items-center gap-4">
      <p>
        © {new Date().getFullYear()} Kokoro Grill. Todos los derechos reservados.
      </p>

      {/* Secciones de navegación en el footer */}
      <div className="flex flex-wrap justify-center gap-6 mt-4">
        {/* Use a placeholder href and an onClick handler */}
        <a href="#inicio" onClick={(e) => scrollToSection(e, 'inicio')} className="hover-underline">Inicio</a>
        <a href="#carta" onClick={(e) => scrollToSection(e, 'carta')} className="hover-underline">Carta</a>
        <a href="#reparto" onClick={(e) => scrollToSection(e, 'reparto')} className="hover-underline">Reparto</a>
        <a href="#contacto" onClick={(e) => scrollToSection(e, 'contacto')} className="hover-underline">Contacto</a>
        <a href="#galeria" onClick={(e) => scrollToSection(e, 'galeria')} className="hover-underline">Galeria</a>

      </div>

      {/* Información de autor */}
      <div className="flex items-center justify-center gap-2 mt-1">
        <FaUser className="text-lg" />
        <span className="font-semibold tracking-wide">Jesús Romero</span>
      </div>

      {/* Estilo para el subrayado en los enlaces */}
      <style>{`
        .hover-underline {
          position: relative;
          padding-bottom: 2px;
          color: white;
          transition: color 0.2s;
        }
        .hover-underline::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0;
          height: 2.5px;
          background-color: #b91c1c;
          transition: width 0.3s cubic-bezier(.57,2,.47,.58);
          border-radius: 3px;
        }
        .hover-underline:hover::after {
          width: 100%;
        }
      `}</style>
    </footer>
  );
}