/**
 * CONFIGURACIÓN GLOBAL DEL SITIO — IoT Tech
 * Edita este archivo para actualizar datos de contacto, horarios, enlaces de mapas
 * y activar Google Analytics 4 cuando el cliente entregue su ID de medición.
 */
export const siteConfig = {
  brand: {
    name: "IoT Tech",
    legalEntity: "IoT Tech",
    taxId: "10203040",
    responsible: "José Acevedo",
    logoPath: "assets/logo.jpg",
    faviconPath: "assets/favicon.jpg"
  },
  contact: {
    phoneDisplay: "+57 3054213873",
    phoneHref: "tel:+573054213873",
    whatsappNumber: "573054213873",
    whatsappDefaultMessage: "Hola IoT Tech, me gustaría solicitar información sobre sus soluciones de Internet de las Cosas.",
    email: "comercial@iottech.com.co",
    address: "Carrera 13 #93 35 Bogotá, Colombia",
    coverage: "Latam",
    modality: "Mixto",
    schedule: "Lunes a viernes de 8:00 am a 6:00 pm, sábados de 8:00 am a 12:00 pm",
    mapsUrl: "https://maps.app.goo.gl/gmguYCddTYzzJvRZ8",
    // TODO [PENDIENTE CLIENTE]: Reemplazar cuando se tenga URL de inserción iframe oficial de Google Maps si se desea mapa embebido directo
    mapsEmbedQuery: "https://www.google.com/maps?q=Carrera+13+%2393+35,+Bogot%C3%A1,+Colombia&output=embed"
  },
  seo: {
    // TODO [PENDIENTE CLIENTE]: Configurar dominio definitivo en producción (ej. https://iottech.com.co)
    siteUrl: "",
    defaultOgImage: "assets/seccion1foto1.jpg"
  },
  analytics: {
    enabled: false,       // Cambiar a true únicamente cuando se ingrese un measurementId válido
    measurementId: ""     // Formato: G-XXXXXXXXXX
  }
};
