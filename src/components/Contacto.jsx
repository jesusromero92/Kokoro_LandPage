import React, { useEffect, useState } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa'; // Importar más iconos

const Contacto = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <div id="reparto" className="flex justify-center items-center bg-black py-12 px-4 sm:px-6 lg:px-8" style={{ scrollMarginTop: '50px' }}>
        <div className="w-full max-w-7xl text-white"> {/* Max width for the entire section */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 h-full"> {/* Main content row */}
            {/* Contenedor de texto */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center px-4">
              <h2
                className="font-child-marker text-[clamp(2rem,_5vw,_3.5rem)] font-bold mb-1 text-red-800 whitespace-nowrap overflow-hidden text-ellipsis sm:text-3xl sm:text-5xl lg:text-6xl xl:text-7xl text-center lg:text-left"
                style={{ fontFamily: 'Child Marker', fontWeight: 'bold', marginBottom: '0.25rem', color: '#9b2226' }}
              >
                Contacto
              </h2>

              {/* Tailwind-based Divider with thinner line */}
              <hr className="w-full mt-2 mb-6" style={{ border: '1px solid #9b2226' }} />

              {/* The following paragraphs will now inherit the alignment from their parent div */}
              <p className="text-lg font-bold mb-4 text-white">
                Si tienes alguna duda, pregunta o comentario, no dudes en ponerte en contacto con nosotros. Estamos aquí para ayudarte.
              </p>
              <p className="text-lg font-bold mb-4 text-red-800 flex items-center font-child-marker">
                <FaMapMarkerAlt className="mr-3 text-red-800" />
                <span className="cursor-pointer relative font-bold text-red-800">
                  Calle Betis Nº12, Coria del Río (Sevilla)
                  <span className="absolute bottom-[-4px] left-0 w-full h-[2px] bg-red-800 transform scale-x-0 origin-bottom-right transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
                </span>
              </p>
              <p className="text-lg font-bold mb-4 text-red-800 flex items-center font-child-marker ">
                <FaPhoneAlt className="mr-3 text-red-800" />
                <span className="cursor-pointer relative font-bold text-red-800">
                  <a href="tel:+34668558090" className="text-red-800">668 55 80 90</a>
                </span>
              </p>
              <p className="text-lg font-bold mb-4 text-red-800 flex items-center font-child-marker">
                <FaEnvelope className="mr-3 text-red-800" />
                <span className="cursor-pointer relative font-bold text-red-800">
                  <a href="mailto:info@kokoro.es" className="text-red-800">info@kokoro.es</a>
                </span>
              </p>
            </div>

            {/* Contenedor del mapa */}
            <div className="w-full lg:w-1/2">
              <div className="w-full h-[450px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3174.5819889268805!2d-6.05412442280284!3d37.28133834042835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1273596b164fed%3A0x7688282f54c9dbea!2sKokoro%20Grill%20%26%20Fried!5e0!3m2!1ses!2ses!4v1753375462518!5m2!1ses!2ses"
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contacto;