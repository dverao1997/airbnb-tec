import type { ContentModule } from "./types";

export const alojamiento: ContentModule = {
  id: "alojamiento",
  title: { es: "Mi Alojamiento", en: "My Accommodation" },
  icon: "house",
  submodules: [
    {
      id: "checkin",
      title: { es: "Bienvenida y Check-In", en: "Welcome & Check-In" },
      cards: [
        {
          id: "checkin-card",
          icon: "key-round",
          title: { es: "Bienvenida", en: "Welcome" },
          subtitle: {
            es: "Gracias por hospedarte con nosotros.",
            en: "Thanks for staying with us.",
          },
          body: {
            es: "Sigue estos pasos para ingresar: ubicación de la caja de llaves, código de acceso, y cómo abrir la puerta principal.",
            en: "Follow these steps to get in: key box location, access code, and how to open the main door.",
          },
          actions: [],
        },
      ],
    },
    {
      id: "reglas",
      title: { es: "Reglas de la Casa", en: "House Rules" },
      cards: [
        {
          id: "reglas-card",
          icon: "shield",
          title: { es: "Reglas de la Casa", en: "House Rules" },
          pills: [
            { es: "No fumar", en: "No smoking" },
            { es: "No fiestas / No eventos", en: "No parties / No events" },
            { es: "Horarios de silencio", en: "Quiet hours" },
            {
              es: "Política de mascotas (según aplique)",
              en: "Pet policy (if applicable)",
            },
          ],
          actions: [],
        },
      ],
    },
    {
      id: "equipamiento",
      title: {
        es: "Equipamiento y Manuales de Uso",
        en: "Equipment & How-To Guides",
      },
      focus: {
        es: "Presiona cada equipo para ver instrucciones visuales.",
        en: "Tap each appliance for visual instructions.",
      },
      cards: [
        {
          id: "agua-caliente",
          icon: "droplet",
          title: { es: "Sistema de Agua Caliente", en: "Hot Water System" },
          image: "",
          body: {
            es: "Indicación exacta de hacia dónde girar la llave o cómo encender el calefón.",
            en: "Exact guidance on which way to turn the valve or how to turn on the water heater.",
          },
          actions: [],
        },
        {
          id: "cocina",
          icon: "flame",
          title: { es: "Uso de la Cocina", en: "Using the Kitchen" },
          image: "",
          body: {
            es: "Pasos rápidos para encender las hornillas o la inducción de forma segura.",
            en: "Quick steps to safely turn on the burners or induction stove.",
          },
          actions: [],
        },
        {
          id: "tv",
          icon: "tv",
          title: { es: "Televisión (Smart TV)", en: "TV (Smart TV)" },
          image: "",
          body: {
            es: "Qué control usar y cómo acceder a las plataformas de streaming.",
            en: "Which remote to use and how to access streaming apps.",
          },
          actions: [],
        },
        {
          id: "alexa",
          icon: "speaker",
          title: { es: "Asistente Virtual (Alexa)", en: "Voice Assistant (Alexa)" },
          body: {
            es: 'Comandos de voz útiles, ej. "Alexa, pon música", "Alexa, cómo estará el clima en Cuenca".',
            en: 'Useful voice commands, e.g. "Alexa, play music", "Alexa, what\'s the weather in Cuenca".',
          },
          actions: [],
        },
        {
          id: "cafetera",
          icon: "coffee",
          title: { es: "Cafetera", en: "Coffee Maker" },
          body: {
            es: "Proporción de agua/café y botón de encendido.",
            en: "Water-to-coffee ratio and power button.",
          },
          actions: [],
        },
        {
          id: "lavadora",
          icon: "shirt",
          title: { es: "Lavadora y Secadora", en: "Washer & Dryer" },
          body: {
            es: "Selección del ciclo rápido recomendado para el huésped.",
            en: "Recommended quick-cycle setting for guests.",
          },
          actions: [],
        },
        {
          id: "refrigerador",
          icon: "refrigerator",
          title: {
            es: "Refrigerador / Microondas / Licuadora",
            en: "Fridge / Microwave / Blender",
          },
          body: {
            es: "Ajustes básicos de temperatura o potencia.",
            en: "Basic temperature or power settings.",
          },
          actions: [],
        },
        {
          id: "lamparas",
          icon: "flashlight",
          title: {
            es: "Lámparas Recargables (Dormitorios)",
            en: "Rechargeable Lamps (Bedrooms)",
          },
          body: {
            es: "Ubicación física en los cuartos. Son para uso en caso de emergencia o cortes de energía.",
            en: "Physical location in the bedrooms. For use during emergencies or power outages.",
          },
          actions: [],
        },
      ],
    },
    {
      id: "entretenimiento",
      title: { es: "Entretenimiento en Casa", en: "In-House Entertainment" },
      cards: [
        {
          id: "juegos-mesa",
          icon: "dices",
          title: { es: "Juegos de Mesa", en: "Board Games" },
          image: "",
          body: {
            es: 'Galería de los juegos de mesa disponibles y su ubicación física exacta (ej. "Ubicados en el cajón de la sala").',
            en: 'Gallery of available board games and their exact physical location (e.g. "Located in the living room drawer").',
          },
          actions: [],
        },
      ],
    },
    {
      id: "checkout",
      title: { es: "Proceso de Check-Out", en: "Check-Out Process" },
      cards: [
        {
          id: "checkout-card",
          icon: "clock",
          title: { es: "Antes de salir", en: "Before you leave" },
          pills: [
            { es: "Hora máxima de salida", en: "Maximum check-out time" },
            {
              es: "Apagar luces y electrodomésticos",
              en: "Turn off lights and appliances",
            },
            {
              es: "Dónde depositar la basura y dejar las llaves",
              en: "Where to leave the trash and the keys",
            },
          ],
          actions: [],
        },
      ],
    },
  ],
};
