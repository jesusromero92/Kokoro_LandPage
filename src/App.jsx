import { useEffect, useState } from 'react';
import Inicio from './pages/inicio';
import './components/Menu/noScrollbarStyle';  // Importing the no-scrollbar style

export default function App() {
  const [logoCargado, setLogoCargado] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = '/logo_kokoro.png';
    img.onload = () => setLogoCargado(true);
  }, []);

  useEffect(() => {
    // If there is a hash in the URL, remove it without reloading
    if (window.location.hash) {
      const cleanUrl = window.location.origin + window.location.pathname + window.location.search;
      window.history.replaceState(null, '', cleanUrl);
    }
    window.scrollTo(0, 0); // Scroll to top without smooth scroll
  }, []);

  if (!logoCargado) {
    return null; // Or <div className="bg-white h-screen" />
  }

  return <Inicio />;
}
