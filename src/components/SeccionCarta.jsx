import React, { useEffect, useState, useRef } from 'react';
import { MENUS } from '../data/menu-data'; // Importa el archivo que contiene los menús

const SeccionCarta = () => {
  const [loaded, setLoaded] = useState(false);
  const [currentIndices, setCurrentIndices] = useState([0, 1]); // State to hold two indices
  const [allItems, setAllItems] = useState([]);
  const intervalRef = useRef(null); // Use useRef to hold the interval ID

  // Utility function to get two distinct random indices
  const getDistinctRandomIndices = (arrayLength) => {
    if (arrayLength < 2) return [0, 0]; // If not enough items, just return 0,0

    let index1 = Math.floor(Math.random() * arrayLength);
    let index2 = Math.floor(Math.random() * arrayLength);

    // Keep generating index2 until it's different from index1
    while (index2 === index1) {
      index2 = (index2 + 1) % arrayLength; // Increment and wrap around to find a different index
    }
    return [index1, index2];
  };

  useEffect(() => {
    const combinedItems = MENUS.flatMap(menu => menu.items);
    setAllItems(combinedItems);

    if (combinedItems.length >= 2) {
      setCurrentIndices(getDistinctRandomIndices(combinedItems.length));
    } else if (combinedItems.length === 1) {
      setCurrentIndices([0, 0]);
    }
  }, []); // Run once on mount to initialize allItems

  const startInterval = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current); // Clear any existing interval
    }
    intervalRef.current = setInterval(() => {
      // This function will be called every 5 seconds
      if (allItems.length > 0) {
        if (allItems.length === 1) {
          setCurrentIndices([0, 0]);
        } else {
          setCurrentIndices(getDistinctRandomIndices(allItems.length));
        }
        setLoaded(false); // Trigger animation for new items
      }
    }, 5000);
  };

  useEffect(() => {
    if (allItems.length > 0) {
      startInterval(); // Start the interval once allItems is loaded
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current); // Clean up on unmount
      }
    };
  }, [allItems.length]); // Re-start interval only if allItems.length changes

  useEffect(() => {
    setLoaded(true); // Set loaded to true to trigger fade-in animation for new items
  }, [currentIndices]); // Trigger animation when currentIndices change

  const currentItem1 = allItems.length > 0 ? allItems[currentIndices[0]] : null;
  const currentItem2 = allItems.length > 1 ? allItems[currentIndices[1]] : null;

  useEffect(() => {
    if (currentItem1) {
      console.log("Mostrando producto aleatorio 1:", currentItem1.nombre);
    }
    if (currentItem2) {
      console.log("Mostrando producto aleatorio 2:", currentItem2.nombre);
    }
  }, [currentItem1, currentItem2]); // Log only when displayed items actually change

  if (!currentItem1) {
    return (
      <div className="flex justify-center items-center bg-white pt-12" style={{ minHeight: '300px', color: 'black' }}>
        <p>No hay elementos de menú disponibles para mostrar.</p>
      </div>
    );
  }

  return (
    <div id="carta" className="flex justify-center items-center bg-black py-12 px-4 sm:px-6 lg:px-8" style={{ scrollMarginTop: '50px' }}>
      <div className="w-full max-w-7xl text-white"> {/* Max width for the entire section */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 h-full"> {/* Main content row */}

          {/* Left Column: Title, Paragraph, Buttons */}
          <div className="w-full sm:w-1/2 flex flex-col justify-start mt-auto text-center sm:text-left">
<h2 className="font-child-marker text-[clamp(2rem,_5vw,_3.5rem)] font-bold mb-1 text-red-800 whitespace-nowrap overflow-hidden text-ellipsis sm:text-3xl sm:text-5xl lg:text-6xl xl:text-7xl" style={{ fontFamily: 'Child Marker', fontWeight: 'bold', marginBottom: '0.25rem', color: '#9b2226' }}>
  Nuestra Carta
</h2>

            {/* Tailwind-based Divider with thinner line */}
<hr className="w-full mt-2 mb-6" style={{ border: '1px solid #9b2226' }} />


            <p className="text-xl font-bold mb-4 text-white">
              Bienvenidos a nuestra carta, donde podrás explorar nuestra selección de platos deliciosos.
              Cada uno de nuestros menús está cuidadosamente preparado para ofrecerte una experiencia única.
            </p>

            {/* Centered Buttons */}
            <div className="flex flex-wrap gap-4 mt-8 justify-center w-full">
              <a
                href="/carta_kokoro.png"
                download="carta_kokoro.png"
                className="bg-red-800 text-white font-child-marker py-3 px-6 rounded-lg text-lg hover:bg-red-700 text-center whitespace-nowrap flex-grow sm:flex-grow-0 sm:max-w-[calc(50%-0.5rem)]"
              >
                Descargar
              </a>
              <a
                href="/carta_kokoro.png"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-800 text-white font-child-marker py-3 px-6 rounded-lg text-lg hover:bg-red-700 text-center whitespace-nowrap flex-grow sm:flex-grow-0 sm:max-w-[calc(50%-0.5rem)]"
              >
                Ver Carta
              </a>
            </div>

            {/* Mobile Image Display (only currentItem1) - Hidden on sm and above */}
            <div className="mt-8 flex justify-center sm:hidden">
              <img
                src={currentItem1.foto}
                alt={currentItem1.nombre}
                className={`w-60 h-auto object-cover rounded-lg transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}
              />
            </div>
          </div>

          {/* Right Column: Desktop/Tablet Images (currentItem1 and currentItem2) - Hidden below sm */}
          <div className="hidden sm:flex w-full sm:w-1/2 flex-wrap justify-around items-center gap-4">
            <div className="w-full sm:w-[calc(50%-0.5rem)] flex justify-center"> {/* Use calc for gap */}
              <img
                src={currentItem1.foto}
                alt={currentItem1.nombre}
                className={`w-full max-w-sm h-auto object-cover rounded-lg transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}
              />
            </div>
            {currentItem2 && (
              <div className="w-full sm:w-[calc(50%-0.5rem)] flex justify-center"> {/* Use calc for gap */}
                <img
                  src={currentItem2.foto}
                  alt={currentItem2.nombre}
                  className={`w-full max-w-sm h-auto object-cover rounded-lg transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}
                />
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default SeccionCarta;
