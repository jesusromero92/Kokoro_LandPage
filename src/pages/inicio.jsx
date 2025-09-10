import React, { useState } from "react";
import Header from "../components/Header";
import Heroe from "../components/Heroe";
import Menu from "../components/Menu";
import SeccionCarta from "../components/SeccionCarta";
import Reparto from "../components/Reparto";
import Contacto from "../components/Contacto";
import Footer from "../components/Footer";
import Galeria from "../components/Galeria";
import styled, { createGlobalStyle, keyframes } from 'styled-components';

// Divider pequeño, grueso y rojo, solo visible en pantallas móviles
const ModernDivider = styled.div`
  width: 60px;  /* Hacer el divider más pequeño en ancho */
  height: 4px;  /* Hacerlo grueso */
  background-color: #9b2226;  /* Color rojo */
  margin: 2rem auto; /* Centrado y con espacio alrededor */
  border-radius: 2px;

  @media (min-width: 768px) {
    display: none; /* Ocultar en pantallas grandes */
  }
`;

// New styled component for the main content background
const MainContentWrapper = styled.div`
  background-color: #000000; /* Black background for the main content sections */
`;

export default function Inicio() {
  const [activeSectionId, setActiveSectionId] = useState("inicio");

  return (
    <div className="font-sans scroll-smooth">
      {/* Paso el setter para que Header pueda notificar el cambio */}
      <Header />
      <MainContentWrapper> {/* Use the new wrapper for background */}
        <main>
          <Heroe />
          
          {/* <Menu id={activeSectionId} /> */}
          <SeccionCarta />
          <Reparto />
          <Contacto />
          <Galeria />
        </main>
      </MainContentWrapper>
      <Footer />
    </div>
  );
}
