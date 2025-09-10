export const MENU = {
  Fritos: [
    { nombre: "Croquetas de puchero", precio: "1/4 = 5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Croquetas de jamón", precio: "1/4 = 5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Croquetas de huevo frito", precio: "1/4 = 5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Chorizo", precio: "1/4 = 5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Lagrimitas de pollo", precio: "1/4 = 5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Aceitunas", precio: "1/4 = 5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Boquerones", precio: "1/4 = 5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Adobo frito", precio: "1/4 = 5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Adobo", precio: "1/4 = 5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Choco", precio: "1/4 = 5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Taquitos de merluza", precio: "1/4 = 5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Huevas", precio: "1/4 = 5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Calamares", precio: "1/4 = 5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Patitas de chipirón", precio: "1/4 = 5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Gambas rebozadas", precio: "1/4 = 5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Muslitos de mar", precio: "1/4 = 5,00€", foto: "/logo_kokoro.png" },
  ],
  Bocadillos: [
    { nombre: "Ser. churrasco de pollo", precio: "4,50€", foto: "/logo_kokoro.png" },
    { nombre: "Ser. churrasco pollo completo", precio: "5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Serranito de lomo completo", precio: "5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Serranito de lomo", precio: "4,50€", foto: "/logo_kokoro.png" },
    { nombre: "Serranito de pollo", precio: "4,00€", foto: "/logo_kokoro.png" },
    { nombre: "Serranito de lomo adobado", precio: "4,00€", foto: "/logo_kokoro.png" },
    { nombre: "Serranito pollo solomillo flancha", precio: "5,00€", foto: "/logo_kokoro.png" },
    { nombre: "Baguette camembert", precio: "7,00€", foto: "/logo_kokoro.png" },
    { nombre: "Serranito del pollo", precio: "4,00€", foto: "/logo_kokoro.png" },
  ],
  Hamburguesas: [
    {
      nombre: "La Glosal",
      descripcion:
        "Pan brioche, 100% buey gallego, cheddar, lechuga, tomate, salsa bourbon, medallón de huevo casero, cebolla frita y patatas.",
      precio: "10,00€",
      foto: "/logo_kokoro.png",
    },
    {
      nombre: "La Kokoro",
      descripcion:
        "Pan brioche, 100% buey, salsa kokoro, lechuga, bacon, cebolla caramelizada y patatas.",
      precio: "7,50€",
      foto: "/logo_kokoro.png",
    },
  ],
  Ensaladas: [
    {
      nombre: "César",
      descripcion: "Pollo empanado, pollo frito, picatostes, parmesano y salsa césar.",
      precio: "5,00€",
      foto: "/logo_kokoro.png",
    },
    {
      nombre: "Ensalada del Sur",
      descripcion: "Brotes tiernos, dados de queso, tomate, atún, huevas, calamares y vinagreta.",
      precio: "5,00€",
      foto: "/logo_kokoro.png",
    },
    {
      nombre: "Kokoro",
      descripcion: "Brotes, tomate, cebolla, encurtidos y huevos rotos.",
      precio: "5,00€",
      foto: "/logo_kokoro.png",
    },
  ],
  Ofertas: [
    { nombre: "Pollo", precio: "10,00€", foto: "/logo_kokoro.png" },
    { nombre: "Pollo y patatas", precio: "13,00€", foto: "/logo_kokoro.png" },
    { nombre: "Pollo y ensalada", precio: "14,00€", foto: "/logo_kokoro.png" },
    { nombre: "Pollo y surtido de croquetas", precio: "14,50€", foto: "/logo_kokoro.png" },
    { nombre: "Pollo, patatas y lagrimitas", precio: "15,50€", foto: "/logo_kokoro.png" },
    { nombre: "Pollo, patatas y 1/4 pescado", precio: "17,00€", foto: "/logo_kokoro.png" },
    { nombre: "Pollo, patatas, pimientos fritos y 1/4 de fritura a elegir", precio: "19,00€", foto: "/logo_kokoro.png" },
  ],
};

export const MENUS = [
  { titulo: "¡¡Ofertas!!", color: "text-red-600", colorLine: "bg-red-600", items: MENU.Ofertas },
  { titulo: "Fritos", color: "text-yellow-600", colorLine: "bg-yellow-600", items: MENU.Fritos },
  { titulo: "Bocadillos", color: "text-blue-400", colorLine: "bg-blue-400", items: MENU.Bocadillos },  // Azul claro
  { titulo: "Hamburguesas", color: "text-orange-700", colorLine: "bg-orange-700", items: MENU.Hamburguesas },
  { titulo: "Ensaladas", color: "text-green-700", colorLine: "bg-green-700", items: MENU.Ensaladas },
];
