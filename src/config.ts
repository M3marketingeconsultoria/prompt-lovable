export const WHATSAPP = "5551993783949";
export const whatsLink = (msg = "Olá! Gostaria de agendar minha avaliação.") =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
export const INSTAGRAM = "https://www.instagram.com/esteticasusetealves/";
export const ENDERECO = "Avenida Liberdade, 1689 · Sala 8, 3º andar · Viamão/RS";
export const MAPS = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Avenida Liberdade, 1689, Viamão, RS");
