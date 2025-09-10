import React, { useEffect, useState } from 'react';
import { FaMapMarkerAlt } from 'react-icons/fa'; // Importamos el icono de ubicación

const Reparto = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <div id="reparto" className="flex justify-center items-center bg-black py-12 px-4 sm:px-6 lg:px-8" style={{ scrollMarginTop: '50px' }}>
        <div className="w-full max-w-7xl text-white"> {/* Max width for the entire section */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 h-full"> {/* Main content row */}
            {/* Left Column: Image (shown on large screens, hidden on mobile) */}
            <div className="w-full sm:w-1/2 flex justify-center items-center sm:block hidden sm:order-1">
              <img
                src="/reparto.jpg"
                alt="Reparto"
                className={`w-full h-full object-cover rounded-lg transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}
              />
            </div>

            {/* Right Column: Title, Paragraph, Buttons */}
            <div className="w-full sm:w-1/2 flex flex-col justify-center items-center sm:items-start text-center sm:text-left sm:order-2">
              <h2
                className="font-child-marker text-[clamp(1.5rem,_5vw,_3.5rem)] font-bold mb-1 text-red-800 whitespace-nowrap overflow-hidden text-ellipsis sm:text-3xl sm:text-5xl lg:text-6xl xl:text-7xl"
                style={{ fontFamily: 'Child Marker', fontWeight: 'bold', marginBottom: '0.25rem', color: '#9b2226' }}
              >
                Reparto a Domicilio
              </h2>

              {/* Tailwind-based Divider with thinner line */}
<hr className="w-full mt-2 mb-6" style={{ border: '1px solid #9b2226' }} />

              <p className="text-xl font-bold mb-4 text-white">
                Realizamos reparto a domicilio en los pueblos indicados, para que disfrutes de nuestros productos sin moverte de casa.
                Consulta tu zona y el coste del servicio:
              </p>
              <p className="text-xl mb-4 flex items-center" style={{ color: '#9b2226', fontFamily: 'Child Marker' }}>
                <FaMapMarkerAlt className="mr-3 text-red-800" />
                <span className="cursor-pointer relative" style={{ fontWeight: 'bold' }}>
                  Coria del Río 1,50€
                  <span className="absolute bottom-[-4px] left-0 w-full h-[2px] bg-red-800 transform scale-x-0 origin-bottom-right transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
                </span>
              </p>
              <p className="text-xl mb-4 flex items-center" style={{ color: '#9b2226', fontFamily: 'Child Marker' }}>
                <FaMapMarkerAlt className="mr-3 text-red-800" />
                <span className="cursor-pointer relative" style={{ fontWeight: 'bold' }}>
                  Puebla del Río 2,00€
                  <span className="absolute bottom-[-4px] left-0 w-full h-[2px] bg-red-800 transform scale-x-0 origin-bottom-right transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
                </span>
              </p>
              <p className="text-xl mb-4 flex items-center" style={{ color: '#9b2226', fontFamily: 'Child Marker' }}>
                <FaMapMarkerAlt className="mr-3 text-red-800" />
                <span className="cursor-pointer relative" style={{ fontWeight: 'bold' }}>
                  Palomares del Río 2,50€
                  <span className="absolute bottom-[-4px] left-0 w-full h-[2px] bg-red-800 transform scale-x-0 origin-bottom-right transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
                </span>
              </p>
            </div>

            {/* Mobile Image (shown only on mobile and hidden on larger screens) */}
            <div className="sm:hidden w-full flex justify-center items-center mt-4">
              <img
                src="/reparto.jpg"
                alt="Reparto"
                className={`w-full h-auto object-cover rounded-lg transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Reparto;
