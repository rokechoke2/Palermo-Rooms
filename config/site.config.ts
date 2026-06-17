import type { SiteConfig } from "./site.types";

export const siteConfig: SiteConfig = {
  site: {
    url: "https://palermo-rooms.com",
    defaultLocale: "es",
  },
  business: {
    name: "Palermo Rooms",
    legalName: "Palermo Rooms",
    logoText: "Palermo Rooms",
    logo: "/palermo-rooms-logo.jpg",
    phone: "+54 9 11 0000-0000",
    whatsapp: "5491100000000",
    email: "hola@palermo-rooms.com",
    address: "Palermo Queen, Buenos Aires, Argentina",
    mapUrl: "https://maps.google.com/?q=Palermo+Queen+Buenos+Aires",
    instagram: "palermo.rooms",
    hours: {
      es: "Check-in: 14 hs · Check-out: 11 hs",
      en: "Check-in: 2 PM · Check-out: 11 AM",
    },
  },
  brand: {
    headingFont: "Playfair Display",
    bodyFont: "DM Sans",
  },
  sections: ["hero", "offerings", "spaces", "about", "contact"],
  hero: {
    eyebrow: {
      es: "Palermo Queen · Buenos Aires",
      en: "Palermo Queen · Buenos Aires",
    },
    title: {
      es: "Viví Buenos Aires como en casa",
      en: "Live Buenos Aires like at home",
    },
    subtitle: {
      es: "Una casona tradicional porteña en el corazón de Palermo Queen. Habitaciones privadas, espacios compartidos y todo el barrio a tus pies.",
      en: "A traditional Buenos Aires townhouse in the heart of Palermo Queen. Private rooms, shared spaces, and the whole neighborhood at your feet.",
    },
    ctaText: {
      es: "Consultar disponibilidad",
      en: "Check availability",
    },
    backgroundImage: "/palermo-rooms-exterior.jpg",
  },
  offerings: {
    kind: "products",
    title: {
      es: "Habitaciones",
      en: "Rooms",
    },
    subtitle: {
      es: "Privadas, tranquilas y listas para que te instales. Elegí la que mejor se adapta a vos.",
      en: "Private, quiet, and ready for you. Choose the one that suits you best.",
    },
    items: [
      {
        name: { es: "Habitación Single", en: "Single Room" },
        description: {
          es: "Cama individual, piso de madera, ventilación natural y todo el ambiente de la casona para vos.",
          en: "Single bed, wooden floors, natural ventilation, and the full atmosphere of the house for you.",
        },
        image: "/palermo-rooms-airbnb.png",
      },
      {
        name: { es: "Habitación Doble", en: "Double Room" },
        description: {
          es: "Cama matrimonial o twin, piso de madera, iluminación cálida y acceso directo al patio. Ideal para estadías largas.",
          en: "Queen or twin beds, wooden floors, warm lighting, and direct patio access. Ideal for longer stays.",
        },
        image: "/palermo-rooms-bedroom.jpg",
      },
      {
        name: { es: "Habitación Triple", en: "Triple Room" },
        description: {
          es: "Capacidad para tres personas. Amplia, con camas individuales y la misma calidez que el resto de la casa.",
          en: "Room for three. Spacious, with individual beds and the same warmth as the rest of the house.",
        },
        image: "/palermo-rooms-living-1.jpg",
      },
    ],
  },
  spaces: {
    title: {
      es: "Espacios compartidos",
      en: "Shared Spaces",
    },
    subtitle: {
      es: "Diseñados para que te sientas cómodo, como en casa.",
      en: "Designed so you feel comfortable, just like home.",
    },
    items: [
      {
        name: { es: "Salón principal", en: "Main Lounge" },
        description: {
          es: "Sofá amplio, TV por cable y puertas que abren al patio. El lugar perfecto para descansar.",
          en: "Wide sofa, cable TV, and doors opening to the patio. The perfect place to unwind.",
        },
        image: "/palermo-rooms-living-2.jpg",
      },
      {
        name: { es: "Patios internos", en: "Internal Patios" },
        description: {
          es: "Dos patios con luz natural, plantas y mesa con sillas. Aire libre en plena Buenos Aires.",
          en: "Two patios with natural light, plants, and a table with chairs. Open air in the heart of Buenos Aires.",
        },
        image: "/palermo-rooms-patio.jpg",
      },
      {
        name: { es: "Cocina equipada", en: "Fully Equipped Kitchen" },
        description: {
          es: "Heladera, horno, microondas, cafetera y todo lo que necesitás para organizarte.",
          en: "Fridge, oven, microwave, coffee maker, and everything you need to feel at home.",
        },
        image: "/palermo-rooms-kitchen.jpg",
      },
    ],
  },
  about: {
    eyebrow: {
      es: "Una casona con historia",
      en: "A house with history",
    },
    title: {
      es: "Tu próxima base en Buenos Aires",
      en: "Your next base in Buenos Aires",
    },
    body: {
      es: [
        "Palermo Rooms nació del deseo de ofrecer algo diferente: no un hotel frío, sino una casa real en el barrio más vibrante de Buenos Aires. Nuestra casona de arquitectura tradicional porteña tiene los pisos de madera, los patios internos y la luz que te hacen sentir en otra época — con todo el confort que necesitás hoy.",
        "Estamos a pasos de Av. Scalabrini Ortiz y Av. Córdoba, en pleno Palermo Queen. A veces estoy en la casa; si no, respondo mensajes en minutos. Todo está pensado para que llegues, te instalés y te movás por la ciudad como un local.",
      ],
      en: [
        "Palermo Rooms was born from the desire to offer something different: not a cold hotel, but a real home in Buenos Aires' most vibrant neighborhood. Our traditional Buenos Aires townhouse has wooden floors, internal patios, and the kind of light that makes you feel like you're in another era — with all the comfort you need today.",
        "We're steps from Av. Scalabrini Ortiz and Av. Córdoba, in the heart of Palermo Queen. Sometimes I'm in the house; if not, I reply to messages in minutes. Everything is set up so you arrive, settle in, and move around the city like a local.",
      ],
    },
    highlights: [
      { value: "4.87", label: { es: "Rating en Airbnb", en: "Airbnb Rating" } },
      { value: "11", label: { es: "Habitaciones", en: "Rooms" } },
      { value: "2", label: { es: "Patios internos", en: "Internal Patios" } },
    ],
    image: "/palermo-rooms-exterior-detail.jpg",
  },
  contact: {
    title: {
      es: "¿Cuándo llegás?",
      en: "When are you arriving?",
    },
    subtitle: {
      es: "Escribinos por WhatsApp para consultar disponibilidad y coordinar tu llegada. Te respondemos en minutos.",
      en: "Message us on WhatsApp to check availability and arrange your arrival. We reply in minutes.",
    },
    whatsappMessage: {
      es: "¡Hola! Quiero consultar disponibilidad en Palermo Rooms.",
      en: "Hi! I'd like to check availability at Palermo Rooms.",
    },
  },
  seo: {
    title: {
      es: "Palermo Rooms — Alojamiento temporal en Palermo, Buenos Aires",
      en: "Palermo Rooms — Short-term accommodation in Palermo, Buenos Aires",
    },
    description: {
      es: "Habitaciones privadas en una casona tradicional de Palermo Queen, Buenos Aires. A pasos de Av. Scalabrini Ortiz y Av. Córdoba. Ideal para estadías largas.",
      en: "Private rooms in a traditional Palermo Queen townhouse, Buenos Aires. Steps from Av. Scalabrini Ortiz and Av. Córdoba. Ideal for longer stays.",
    },
    keywords: [
      "alojamiento temporal palermo",
      "hospedaje palermo buenos aires",
      "habitaciones palermo queen",
      "alquiler temporario buenos aires",
      "palermo rooms",
    ],
    ogImage: "/palermo-rooms-exterior.jpg",
  },
};
