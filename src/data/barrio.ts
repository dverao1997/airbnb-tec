import type { ContentModule } from "./types";

export const barrio: ContentModule = {
  id: "barrio",
  title: { es: "Mi Barrio", en: "My Neighborhood" },
  icon: "map-pin",
  submodules: [
    {
      id: "compras-emergencia",
      title: {
        es: "Compras de Emergencia (A pie)",
        en: "Emergency Shopping (On foot)",
      },
      focus: {
        es: "Cosas que resolver en menos de 5 minutos caminando.",
        en: "Things to sort out in under 5 minutes on foot.",
      },
      cards: [
        {
          id: "tienda-abastos",
          icon: "shopping-cart",
          title: {
            es: "Tienda de Abastos (Frente al edificio)",
            en: "Corner Store (Across the street)",
          },
          subtitle: {
            es: "Víveres, bebidas y snacks justo cruzando la calle.",
            en: "Groceries, drinks and snacks just across the street.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=tienda+abastos+Julio+Vinueza+Cuenca",
            },
          ],
        },
        {
          id: "panaderia",
          icon: "shopping-bag",
          title: {
            es: "Panadería del Barrio (A 1 cuadra)",
            en: "Neighborhood Bakery (1 block away)",
          },
          subtitle: {
            es: "Pan fresco y opciones para el desayuno a pocos pasos.",
            en: "Fresh bread and breakfast options a few steps away.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=panaderia+Julio+Vinueza+Cuenca",
            },
          ],
        },
        {
          id: "farmacia",
          icon: "pill",
          title: { es: "Farmacia (A 2 cuadras)", en: "Pharmacy (2 blocks away)" },
          subtitle: {
            es: "Medicamentos y artículos de cuidado personal cercanos.",
            en: "Nearby medicine and personal care items.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=farmacia+Manuel+Coello+Cuenca",
            },
          ],
        },
      ],
    },
    {
      id: "donde-comer",
      title: { es: "Dónde Comer Cerca", en: "Where to Eat Nearby" },
      focus: {
        es: "Mitigar el hambre rápido sin salir del sector.",
        en: "Quickly satisfy hunger without leaving the area.",
      },
      cards: [
        {
          id: "comida-rapida",
          icon: "utensils",
          title: {
            es: "Comida Rápida Express (A media cuadra)",
            en: "Quick Bite (Half a block away)",
          },
          subtitle: {
            es: "La opción más cercana para un antojo rápido.",
            en: "The closest option for a quick craving.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=comida+rapida+Julio+Vinueza+Cuenca",
            },
          ],
        },
        {
          id: "zona-restaurantes",
          icon: "utensils",
          title: {
            es: "Zona de Restaurantes (A 1.5 cuadras)",
            en: "Restaurant Row (1.5 blocks away)",
          },
          subtitle: {
            es: "Variedad de platos tradicionales y almuerzos.",
            en: "A variety of traditional dishes and lunch options.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=restaurantes+Manuel+Coello+Cuenca",
            },
          ],
        },
        {
          id: "polleria",
          icon: "utensils",
          title: {
            es: "Pollería Local (A 2 cuadras)",
            en: "Local Rotisserie (2 blocks away)",
          },
          subtitle: {
            es: "Pollo asado/broaster tradicional del sector.",
            en: "Traditional roast/broasted chicken from the area.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=polleria+Cuenca+Julio+Vinueza",
            },
          ],
        },
        {
          id: "plaza-iglesia",
          icon: "landmark",
          title: {
            es: "Plaza de la Iglesia (A 2 cuadras)",
            en: "Church Plaza (2 blocks away)",
          },
          subtitle: {
            es: "Entorno tradicional con puestos de comida rápida nocturna.",
            en: "Traditional setting with nighttime food stalls.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=plaza+iglesia+Cuenca+sector+Pacifico",
            },
          ],
        },
      ],
    },
    {
      id: "movilidad-barrio",
      title: {
        es: "Movilidad y Conectividad Urbana",
        en: "Mobility & Urban Connections",
      },
      focus: {
        es: "Cómo salir y moverse desde el barrio hacia el resto de Cuenca.",
        en: "How to get out and move around Cuenca from the neighborhood.",
      },
      cards: [
        {
          id: "taxis-apps",
          icon: "car",
          title: {
            es: "Taxis y Aplicaciones (Uber / Azuay Driver)",
            en: "Taxis & Apps (Uber / Azuay Driver)",
          },
          body: {
            es: "El alojamiento se encuentra en una calle pública de libre acceso. Puede tomar un taxi seguro en la puerta o solicitar vehículos por aplicación sin restricciones.",
            en: "The accommodation is on a public, freely accessible street. You can safely hail a taxi at the door or request an app-based ride without restrictions.",
          },
          actions: [],
        },
        {
          id: "bus-22",
          icon: "bus",
          title: {
            es: "Parada de Bus - Línea 22 (A 3 cuadras)",
            en: "Bus Stop - Line 22 (3 blocks away)",
          },
          subtitle: {
            es: "Conectividad directa hacia sectores clave del norte y centros comerciales.",
            en: "Direct connection to key northern areas and shopping centers.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: {
                es: "Ver parada y ruta en Google Maps",
                en: "View stop & route on Google Maps",
              },
              value: "https://maps.google.com/?q=parada+bus+linea+22+Cuenca",
            },
          ],
        },
        {
          id: "bus-2",
          icon: "bus",
          title: {
            es: "Parada de Bus - Línea 2 (A 3 cuadras)",
            en: "Bus Stop - Line 2 (3 blocks away)",
          },
          subtitle: {
            es: "Línea de autobús alternativa para traslados locales.",
            en: "Alternative bus line for local trips.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: {
                es: "Ver parada y ruta en Google Maps",
                en: "View stop & route on Google Maps",
              },
              value: "https://maps.google.com/?q=parada+bus+linea+2+Cuenca",
            },
          ],
        },
        {
          id: "emov",
          icon: "landmark",
          title: {
            es: "Punto de Referencia: Oficinas de la EMOV (A 4-5 cuadras)",
            en: "Landmark: EMOV Offices (4-5 blocks away)",
          },
          subtitle: {
            es: "Oficinas de la Empresa Pública Municipal de Movilidad, útil como referencia para transportistas.",
            en: "Municipal Mobility Authority offices, useful as a landmark for drivers.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Ver en Google Maps", en: "View on Google Maps" },
              value: "https://maps.google.com/?q=EMOV+Cuenca",
            },
          ],
        },
      ],
    },
    {
      id: "grandes-superficies",
      title: {
        es: "Grandes Superficies y Abastecimiento Mayor",
        en: "Supermarkets & Bulk Shopping",
      },
      focus: {
        es: "Para compras grandes de estancia larga (a ~1 km).",
        en: "For bigger shopping during longer stays (~1 km away).",
      },
      cards: [
        {
          id: "megatienda",
          icon: "shopping-cart",
          title: {
            es: "Megatienda del Sur (A menos de 1 km)",
            en: "Megatienda del Sur (Under 1 km)",
          },
          subtitle: {
            es: "Megasupermercado ideal para compras completas de alimentos y hogar.",
            en: "Large supermarket ideal for full grocery and household shopping.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=Megatienda+del+Sur+Cuenca",
            },
          ],
        },
        {
          id: "coralcentro",
          icon: "shopping-bag",
          title: {
            es: "Centro Comercial CoralCentro (A 1 km)",
            en: "CoralCentro Mall (1 km away)",
          },
          subtitle: {
            es: "Gran centro comercial con una amplia variedad de servicios y tiendas.",
            en: "Large mall with a wide variety of services and shops.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=CoralCentro+Cuenca",
            },
          ],
        },
        {
          id: "gasolinera",
          icon: "fuel",
          title: {
            es: "Estación de Servicio / Gasolinera (A menos de 1 km)",
            en: "Gas Station (Under 1 km)",
          },
          subtitle: {
            es: "Para abastecimiento de combustible o compras rápidas en tienda de conveniencia.",
            en: "For refueling or quick convenience-store shopping.",
          },
          actions: [
            {
              type: "maps",
              icon: "map-pin",
              label: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
              value: "https://maps.google.com/?q=gasolinera+cerca+de+Julio+Vinueza+Cuenca",
            },
          ],
        },
      ],
    },
  ],
};
