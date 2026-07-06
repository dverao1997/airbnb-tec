import type { ContentModule } from "./types";

export const ciudad: ContentModule = {
  id: "ciudad",
  title: { es: "Mi Ciudad (Cuenca)", en: "My City (Cuenca)" },
  icon: "compass",
  submodules: [
    {
      id: "movilidad-ciudad",
      title: {
        es: "Conectividad y Movilidad Urbana",
        en: "Urban Mobility & Connectivity",
      },
      focus: {
        es: "Guía rápida para dominar el transporte de Cuenca.",
        en: "A quick guide to getting around Cuenca.",
      },
      cards: [
        {
          id: "tranvia",
          icon: "train-front",
          title: { es: "El Tranvía de Cuenca", en: "The Cuenca Tram" },
          subtitle: { es: "El medio más rápido.", en: "The fastest way to get around." },
          pills: [
            {
              es: "Costo: $0.40 sencillo / $0.35 con tarjeta",
              en: "Fare: $0.40 single / $0.35 with card",
            },
            {
              es: "Comprar boleto o validar tarjeta antes de subir",
              en: "Buy ticket or tap card before boarding",
            },
            { es: "Horario: 06:00 a 22:00", en: "Hours: 6:00 AM to 10:00 PM" },
          ],
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: {
                es: "Parada más cercana en Google Maps",
                en: "Nearest stop on Google Maps",
              },
              value: "https://maps.google.com/?q=estacion+tranvia+Terminal+Terrestre+Cuenca",
            },
            {
              type: "url",
              icon: "external-link",
              label: { es: "Ver ruta completa del Tranvía", en: "View full tram route" },
              value: "https://www.tranviadecuenca.gob.ec/",
            },
          ],
        },
        {
          id: "buses-urbanos",
          icon: "bus",
          title: { es: "Autobuses Urbanos", en: "City Buses" },
          pills: [
            { es: "Costo: $0.35 el pasaje", en: "Fare: $0.35 per ride" },
            {
              es: "Pago obligatorio con Tarjeta Urbania (no efectivo)",
              en: "Urbania card required (no cash accepted)",
            },
            { es: "Línea 22 (A 3 cuadras)", en: "Line 22 (3 blocks away)" },
            { es: "Línea 2 (A 3 cuadras)", en: "Line 2 (3 blocks away)" },
          ],
          actions: [
            {
              type: "url",
              icon: "external-link",
              label: {
                es: "¿Cómo moverme en bus? (Abrir Moovit)",
                en: "How do I get around by bus? (Open Moovit)",
              },
              value: "https://moovitapp.com/",
            },
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver parada Línea 22 en Maps", en: "View Line 22 stop on Maps" },
              value: "https://maps.google.com/?q=parada+bus+linea+22+Cuenca",
            },
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver parada Línea 2 en Maps", en: "View Line 2 stop on Maps" },
              value: "https://maps.google.com/?q=parada+bus+linea+2+Cuenca",
            },
          ],
        },
        {
          id: "taxis-transporte",
          icon: "car",
          title: {
            es: "Taxis y Aplicaciones de Transporte",
            en: "Taxis & Ride-Hailing Apps",
          },
          body: {
            es: "Taxis amarillos son seguros y legales; exigir siempre el taxímetro de día (de noche aplica tarifa mínima). En Cuenca también operan de forma segura aplicaciones de transporte privado.",
            en: "Yellow taxis are safe and legal; always request the meter during the day (a minimum fare applies at night). Private ride-hailing apps also operate safely in Cuenca.",
          },
          actions: [
            {
              type: "url",
              icon: "external-link",
              label: {
                es: "Descargar Azuay Driver (App Local)",
                en: "Download Azuay Driver (Local App)",
              },
              value: "https://azuaydriver.com/",
            },
            {
              type: "url",
              icon: "external-link",
              label: { es: "Abrir Uber", en: "Open Uber" },
              value: "https://www.uber.com/",
            },
          ],
        },
        {
          id: "terminal-aeropuerto",
          icon: "plane",
          title: {
            es: "Conexión con Terminal y Aeropuerto",
            en: "Terminal & Airport Connections",
          },
          body: {
            es: "La Terminal Terrestre y el Aeropuerto Mariscal Lamar quedan a una distancia muy corta del alojamiento en taxi o usando las líneas de bus del sector.",
            en: "The Bus Terminal and Mariscal Lamar Airport are both a short distance from the accommodation by taxi or local bus lines.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ruta hacia la Terminal Terrestre", en: "Route to the Bus Terminal" },
              value: "https://maps.google.com/?q=Terminal+Terrestre+Cuenca",
            },
            {
              type: "maps",
              icon: "map-pin",
              label: {
                es: "Ruta hacia el Aeropuerto Mariscal Lamar",
                en: "Route to Mariscal Lamar Airport",
              },
              value: "https://maps.google.com/?q=Aeropuerto+Mariscal+Lamar+Cuenca",
            },
          ],
        },
      ],
    },
    {
      id: "gastronomia",
      title: {
        es: 'Pasaporte Gastronómico y "Huecas"',
        en: "Gastronomic Passport & Local Gems",
      },
      cards: [
        {
          id: "mercados",
          icon: "shopping-basket",
          title: { es: "Mercados Populares", en: "Popular Markets" },
          subtitle: { es: "El corazón de la comida típica.", en: "The heart of traditional food." },
          body: {
            es: "Vivir la experiencia de un mercado cuencano es obligatorio: comida fresca, limpia, económica y con la sazón auténtica de la ciudad.",
            en: "Experiencing a Cuenca market is a must: fresh, clean, affordable food with the city's authentic flavor.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: {
                es: "Mercado 10 de Agosto (Hornado, Calle Larga)",
                en: "10 de Agosto Market (Hornado, Calle Larga)",
              },
              value: "https://maps.google.com/?q=Mercado+10+de+Agosto+Cuenca",
            },
            {
              type: "maps",
              icon: "map-pin",
              label: {
                es: "Mercado 3 de Noviembre (Mote Pillo, Mariscal Lamar)",
                en: "3 de Noviembre Market (Mote Pillo, Mariscal Lamar)",
              },
              value: "https://maps.google.com/?q=Mercado+3+de+Noviembre+Cuenca",
            },
          ],
        },
        {
          id: "huecas-mote",
          icon: "soup",
          title: { es: 'Las "Huecas" del Mote', en: 'Local "Hueca" Spots' },
          subtitle: { es: "Sabor callejero y tradicional.", en: "Traditional street flavor." },
          body: {
            es: "El mote es el rey de la mesa cuencana. Estas son las paradas obligatorias que todo local conoce.",
            en: "Mote (hominy) is king of the Cuenca table. These are the must-visit spots every local knows.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Los Motes de la Jefatura", en: "Los Motes de la Jefatura" },
              value: "https://maps.google.com/?q=Los+Motes+de+la+Jefatura+Cuenca",
            },
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Motes del Patio", en: "Motes del Patio" },
              value: "https://maps.google.com/?q=Motes+del+Patio+Cuenca",
            },
          ],
        },
        {
          id: "restaurantes-emblematicos",
          icon: "wine",
          title: {
            es: "Restaurantes Emblemáticos e Icónicos",
            en: "Iconic Restaurants",
          },
          body: {
            es: "Restaurantes de renombre que han llevado la gastronomía cuencana y de fusión a otro nivel.",
            en: "Renowned restaurants that have taken Cuenca and fusion cuisine to another level.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Tiesto's Café Restaurant", en: "Tiesto's Café Restaurant" },
              value: "https://maps.google.com/?q=Tiestos+Cafe+Restaurant+Cuenca",
            },
            {
              type: "maps",
              icon: "map-pin",
              label: {
                es: "Raymipampa (junto a la Catedral)",
                en: "Raymipampa (next to the Cathedral)",
              },
              value: "https://maps.google.com/?q=Raymipampa+Cuenca",
            },
          ],
        },
        {
          id: "cuy-asado",
          icon: "flame",
          title: { es: "La Experiencia del Cuy Asado", en: "The Roasted Cuy Experience" },
          body: {
            es: "El plato patrimonial por excelencia de la región andina, preparado al carbón con técnica tradicional.",
            en: "The signature heritage dish of the Andean region, charcoal-grilled using traditional technique.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Restaurante Guajibamba", en: "Restaurante Guajibamba" },
              value: "https://maps.google.com/?q=Restaurante+Guajibamba+Cuenca",
            },
          ],
        },
      ],
    },
    {
      id: "turismo-imperdibles",
      title: { es: "Los Imperdibles de Cuenca", en: "Cuenca's Must-Sees" },
      focus: {
        es: "El circuito clásico que todo turista debe recorrer.",
        en: "The classic circuit every tourist should cover.",
      },
      cards: [
        {
          id: "catedral",
          icon: "landmark",
          title: {
            es: "Catedral de la Inmaculada Concepción y Parque Calderón",
            en: "Cathedral of the Immaculate Conception & Calderón Park",
          },
          image: "",
          body: {
            es: "El corazón de la ciudad. Es obligatorio fotografiar sus icónicas cúpulas celestes.",
            en: "The heart of the city. Its iconic sky-blue domes are a must-photograph.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver ubicación en Google Maps", en: "View location on Google Maps" },
              value: "https://maps.google.com/?q=Catedral+Inmaculada+Concepcion+Cuenca",
            },
          ],
        },
        {
          id: "barranco",
          icon: "waves",
          title: { es: "El Barranco y el Puente Roto", en: "El Barranco & the Broken Bridge" },
          body: {
            es: "El paseo peatonal más hermoso de Cuenca junto al río Tomebamba, ideal para caminar al atardecer.",
            en: "Cuenca's most beautiful riverside walk along the Tomebamba, perfect at sunset.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver ubicación en Google Maps", en: "View location on Google Maps" },
              value: "https://maps.google.com/?q=El+Barranco+Puente+Roto+Cuenca",
            },
          ],
        },
        {
          id: "mirador-turi",
          icon: "mountain",
          title: { es: "Mirador de Turi", en: "Turi Viewpoint" },
          body: {
            es: "La mejor postal panorámica de la ciudad. Cuenta con columpios extremos y restaurantes en la cima.",
            en: "The best panoramic view of the city, with extreme swings and restaurants at the top.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver ubicación en Google Maps", en: "View location on Google Maps" },
              value: "https://maps.google.com/?q=Mirador+de+Turi+Cuenca",
            },
          ],
        },
        {
          id: "cajas",
          icon: "trees",
          title: { es: "Parque Nacional Cajas", en: "Cajas National Park" },
          body: {
            es: "Naturaleza pura a 30 minutos de la ciudad. Ideal para senderismo entre lagunas glaciares (requiere ropa abrigada e impermeable).",
            en: "Pure nature 30 minutes from the city. Great for hiking among glacial lagoons (bring warm, waterproof clothing).",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver ubicación en Google Maps", en: "View location on Google Maps" },
              value: "https://maps.google.com/?q=Parque+Nacional+Cajas",
            },
          ],
        },
      ],
    },
    {
      id: "turismo-joyas",
      title: { es: 'Joyas Ocultas ("Cuenca Secreta")', en: 'Hidden Gems ("Secret Cuenca")' },
      focus: {
        es: "Espacios de gran valor patrimonial fuera del radar del turismo masivo.",
        en: "Highly valuable heritage spots off the mass-tourism radar.",
      },
      cards: [
        {
          id: "pumapungo",
          icon: "bird",
          title: {
            es: "Parque Arqueológico y Jardín Etnobotánico Pumapungo",
            en: "Pumapungo Archaeological Park & Ethnobotanical Garden",
          },
          body: {
            es: "Detrás del museo estatal se esconde un pasadizo hacia vestigios incas y un jardín con plantas medicinales ancestrales y un centro de rescate de aves.",
            en: "Behind the state museum lies a passage to Inca ruins, a garden of ancestral medicinal plants, and a bird rescue center.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver ubicación en Google Maps", en: "View location on Google Maps" },
              value: "https://maps.google.com/?q=Parque+Pumapungo+Cuenca",
            },
          ],
        },
        {
          id: "herrerias",
          icon: "hammer",
          title: {
            es: "Calle de las Herrerías y Plaza de El Vergel",
            en: "Calle de las Herrerías & El Vergel Plaza",
          },
          body: {
            es: "Una de las calles más antiguas de Cuenca, famosa por sus talleres de forja de hierro y por los mejores tamales, humitas y quimbolitos con café filtrado.",
            en: "One of Cuenca's oldest streets, known for its ironwork workshops and for the best tamales, humitas and quimbolitos with filtered coffee.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver ubicación en Google Maps", en: "View location on Google Maps" },
              value: "https://maps.google.com/?q=Calle+de+las+Herrerias+Cuenca",
            },
          ],
        },
        {
          id: "sombreros-ortega",
          icon: "sparkles",
          title: {
            es: "Museo y Talleres de Sombreros Ortega",
            en: "Homero Ortega Hat Museum & Workshops",
          },
          body: {
            es: "Recorrido histórico gratuito para ver cómo se elaboran a mano los auténticos sombreros de paja toquilla (Panama Hats).",
            en: "A free historical tour showing how genuine Panama hats are handmade from toquilla straw.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver ubicación en Google Maps", en: "View location on Google Maps" },
              value: "https://maps.google.com/?q=Homero+Ortega+Cuenca",
            },
          ],
        },
      ],
    },
    {
      id: "turismo-consejos",
      title: { es: "Consejos de Oro del Anfitrión", en: "Host's Golden Tips" },
      focus: {
        es: "Recomendaciones para evitar malas experiencias o pérdidas de tiempo.",
        en: "Tips to avoid bad experiences or wasted time.",
      },
      cards: [
        {
          id: "clima",
          icon: "cloud-rain",
          title: { es: "El Clima de Cuenca", en: "Cuenca's Weather" },
          body: {
            es: "En Cuenca puedes experimentar sol radiante, lluvia y frío en un mismo día. Sal siempre con una chaqueta ligera y un paraguas, sin importar cómo se vea el cielo por la mañana.",
            en: "In Cuenca you can experience bright sun, rain and cold all in one day. Always carry a light jacket and umbrella, no matter how the sky looks in the morning.",
          },
          actions: [],
        },
        {
          id: "cupulas-catedral",
          icon: "clock",
          title: { es: "Cómo subir a las Cúpulas de la Catedral", en: "Climbing the Cathedral Domes" },
          body: {
            es: "El acceso cuesta $2 USD. El mejor horario es a las 16:30; la luz del atardecer es perfecta y hay menos afluencia de personas.",
            en: "Access costs $2 USD. The best time is 4:30 PM; the sunset light is perfect and there are fewer crowds.",
          },
          actions: [],
        },
        {
          id: "domingos",
          icon: "calendar",
          title: { es: "Los Domingos en la Ciudad", en: "Sundays in the City" },
          body: {
            es: "Los domingos por la tarde la mayoría de museos, tiendas y restaurantes del Centro Histórico cierran. Aprovecha ese día para el Parque Nacional Cajas o un paseo por el río Tomebamba.",
            en: "On Sunday afternoons, most museums, shops and restaurants in the Historic Center close. Use the day for Cajas National Park or a walk along the Tomebamba river.",
          },
          actions: [],
        },
      ],
    },
    {
      id: "seguridad",
      title: {
        es: "Manual de Seguridad, Clima y Asistencia",
        en: "Safety, Weather & Assistance Guide",
      },
      cards: [
        {
          id: "emergencias",
          icon: "siren",
          title: { es: "Números de Emergencia", en: "Emergency Numbers" },
          subtitle: {
            es: "Líneas de asistencia disponibles las 24 horas del día.",
            en: "Assistance lines available 24 hours a day.",
          },
          actions: [
            {
              type: "tel",
              icon: "phone",
              label: { es: "Llamar al ECU 911", en: "Call ECU 911" },
              value: "911",
            },
            {
              type: "tel",
              icon: "phone",
              label: { es: "Llamar a la Policía Turística", en: "Call the Tourist Police" },
              value: "+593-7-2827770",
            },
          ],
        },
        {
          id: "seguridad-ciudadana",
          icon: "eye",
          title: { es: "Consejos de Seguridad Ciudadana", en: "Personal Safety Tips" },
          subtitle: {
            es: "Cuenca es una de las ciudades más seguras del país, pero siempre conviene prevenir.",
            en: "Cuenca is one of the safest cities in the country, but prevention always helps.",
          },
          pills: [
            {
              es: "Cuida mochilas y celulares en buses y mercados concurridos",
              en: "Watch your bags and phone on buses and busy markets",
            },
            {
              es: "De noche, regresa en taxi de aplicación o amarillo registrado",
              en: "At night, return using an app taxi or a registered yellow taxi",
            },
          ],
          actions: [],
        },
        {
          id: "moneda-horarios",
          icon: "banknote",
          title: { es: "Moneda, Pagos y Horarios Comerciales", en: "Currency, Payments & Business Hours" },
          pills: [
            {
              es: "Se usa el dólar americano; evita billetes de $50 o $100",
              en: "US Dollar is used; avoid $50 or $100 bills",
            },
            {
              es: "Horario comercial: 09:00 a 19:00, reducido los domingos",
              en: "Business hours: 9 AM to 7 PM, reduced on Sundays",
            },
          ],
          actions: [],
        },
        {
          id: "hospitales",
          icon: "cross",
          title: { es: "Centros de Salud y Hospitales Cercanos", en: "Nearby Health Centers & Hospitals" },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Hospital Monte Sinaí (Privado)", en: "Hospital Monte Sinaí (Private)" },
              value: "https://maps.google.com/?q=Hospital+Monte+Sinai+Cuenca",
            },
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Hospital Santa Inés (Privado)", en: "Hospital Santa Inés (Private)" },
              value: "https://maps.google.com/?q=Hospital+Santa+Ines+Cuenca",
            },
          ],
        },
      ],
    },
  ],
};
