import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DrawerMenu from './DrawerMenu'; // Assuming DrawerMenu is in the same directory or correctly imported

const menuItems = [
  { name: "Inicio", href: "inicio" },
  { name: "Carta", href: "carta" },
  { name: "Reparto", href: "reparto" },
  { name: "Contacto", href: "contacto" },
  { name: "Galeria", href: "galeria" },
];

export default function Header({ setTriggeredSectionAnimation }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState(null);
  const timeoutRef = useRef(null);

  // Clears timeout on unmount or activeSectionId change
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: 'auto', block: 'start' });

      // Set as active
      setActiveSectionId(id);

      // Remove active state after 6 seconds
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setActiveSectionId(null);
      }, 6000);

      setDrawerOpen(false);

      if (setTriggeredSectionAnimation) {
        setTriggeredSectionAnimation(id);
      }
    }
  };

  const isActive = (id) => activeSectionId === id;

  return (
    <header className="fixed w-full z-50 shadow h-[80px] bg-black">
      <div className="relative max-w-6xl mx-auto flex items-center h-full px-4">
        {/* MOBILE NAVIGATION */}
        <div className="flex w-full items-center justify-between md:hidden">
          <div className="flex items-center min-w-0 flex-shrink overflow-hidden">
            <img
              src="/logo_kokoro.png"
              alt="Freiduría Kokoro"
              className="h-16 w-auto mr-2"
              draggable={false}
            />
            <span className="text-xl font-extrabold uppercase tracking-wide text-white truncate">
              Kokoro Grill
            </span>
          </div>
          <button
            onClick={() => setDrawerOpen((v) => !v)}
            className="p-2 ml-2 flex-shrink-0"
            aria-label="Abrir menú"
          >
            {drawerOpen ? (
              <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                fill="none"
                viewBox="0 0 24 24"
                stroke="white"
                className="transition-transform duration-200 transform rotate-90"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </motion.svg>
            ) : (
              <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                fill="none"
                viewBox="0 0 24 24"
                stroke="white"
                className="transition-transform duration-200"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16" />
              </motion.svg>
            )}
          </button>
        </div>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden md:flex items-center w-full">
          <div className="flex-1 flex justify-end pr-6">
            <ul className="flex gap-4 text-sm font-extrabold uppercase tracking-wide">
              {menuItems.slice(1, 3).map(({ name, href }) => (
                <li key={href}>
                  <a
                    href={`#${href}`}
                    onClick={(e) => scrollToSection(e, href)}
                    className={`hover-underline ${isActive(href) ? "active" : ""} text-white`}
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative top-3 z-20 p-2">
            <a href="#inicio" onClick={(e) => scrollToSection(e, "inicio")}>
              <img
                src="/logo_kokoro.png"
                alt="Freiduría Kokoro"
                className="h-24 w-auto cursor-pointer"
              />
            </a>
          </div>
          <div className="flex-1 flex justify-start pl-6">
            <ul className="flex gap-4 text-sm font-extrabold uppercase tracking-wide">
              {menuItems.slice(3).map(({ name, href }) => (
                <li key={href}>
                  <a
                    href={`#${href}`}
                    onClick={(e) => scrollToSection(e, href)}
                    className={`hover-underline ${isActive(href) ? "active" : ""} text-white`}
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* DRAWER MENU FOR MOBILE */}
      <AnimatePresence>
        {drawerOpen && (
          <DrawerMenu
            onClose={() => setDrawerOpen(false)}
            menuItems={menuItems}
            activeHash={activeSectionId}
            scrollToSection={scrollToSection}
          />
        )}
      </AnimatePresence>

      {/* White border at the bottom of the header with a subtle shadow for softness and transparency */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] border-t border-white" style={{ boxShadow: '0 0 8px rgba(255,255,255,0.2)' }}></div>

      {/* STYLES FOR ANIMATED UNDERLINE */}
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
          background-color: #b91c1c; /* Darker red for hover effect (from active state) */
          transition: width 0.3s cubic-bezier(.57,2,.47,.58), height 0.2s ease-in-out, background-color 0.2s ease-in-out;
          border-radius: 3px;
        }
        .hover-underline:hover::after {
          width: 100%;
        }
        .hover-underline.active::after {
          width: 100%;
          height: 3.5px; /* Slightly thicker when active */
          background-color: #b91c1c; /* Darker red when active */
        }
      `}</style>
    </header>
  );
}