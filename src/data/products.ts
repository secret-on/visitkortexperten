export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  features: string[];
  popular?: boolean;
  url: string;
}

export const products: Product[] = [
  {
    id: "standard",
    name: "Standard Visitkort",
    description: "Klassiska visitkort i hög kvalitet. Perfekt för dig som vill ha en professionell och tidlös look.",
    price: "Från 249 kr",
    image: "https://www.visitkortexperten.se/visitkort-exempel-bilder/visitkort_laminerat_9.jpg",
    features: ["350g papper", "Dubbelsidig tryck", "Snabb leverans", "Gratis designhjälp"],
    url: "https://www.visitkortexperten.se/bestallning/standardvisitkort-bestallning.asp"
  },
  {
    id: "lux",
    name: "Lux Visitkort",
    description: "Exklusiva visitkort med lyxig känsla. Välj bland premium-papper och elegant finish.",
    price: "Från 449 kr",
    image: "https://www.visitkortexperten.se/visitkort-exempel-bilder/visitkort_expensive_lack.jpg",
    features: ["400g premium papper", "Matt laminering", "Fyllnadstryck", "Gratis provtryck"],
    popular: true,
    url: "https://www.visitkortexperten.se/bestallning/luxvisitkort-bestallning.asp"
  },
  {
    id: "lackerat",
    name: "Lackerade Visitkort",
    description: "Lackerade visitkort ger en exklusiv känsla med glansig yta som sticker ut.",
    price: "Från 399 kr",
    image: "https://www.visitkortexperten.se/visitkort-exempel-bilder/visitkort_lackerat_1.jpg",
    features: ["Delvis lackerad yta", "Matt laminering", "Friktionsfritt", "Premium look"],
    url: "https://www.visitkortexperten.se/bestallning/lackeradevisitkort-bestallning.asp"
  },
  {
    id: "folierat",
    name: "Guldfolierade Visitkort",
    description: "Stilrena visitkort med elegant guldfolie som ger en exklusiv känsla.",
    price: "Från 549 kr",
    image: "https://www.visitkortexperten.se/visitkort-exempel-bilder/visitkort_guld_6.jpg",
    features: ["Guldfoliering", "Matt laminering", "Raka eller rundade hörn", "Unik design"],
    url: "https://www.visitkortexperten.se/bestallning/guldfolieradevisitkort-bestallning.asp"
  },
  {
    id: "silverfolierat",
    name: "Silverfolierade Visitkort",
    description: "Snygga visitkort med silverfolie för en modern och exklusiv look.",
    price: "Från 549 kr",
    image: "https://www.visitkortexperten.se/visitkort-exempel-bilder/visitkort_silver_13.jpg",
    features: ["Silverfoliering", "Matt laminering", "Stilren känsla", "Udda design"],
    url: "https://www.visitkortexperten.se/bestallning/silverfolieradevisitkort-bestallning.asp"
  },
  {
    id: "tra",
    name: "Trä Visitkort",
    description: "Miljövänliga visitkort i äkta trä. Unik och naturlig känsla.",
    price: "Från 599 kr",
    image: "https://www.visitkortexperten.se/visitkort-exempel-bilder/visitkort_laminerat_25.jpg",
    features: ["Äkta trämaterial", "Miljövänligt", "Unik struktur", "Naturlig look"],
    url: "https://www.visitkortexperten.se/bestallning/trakort-bestallning.asp"
  },
  {
    id: "plast",
    name: "Plastkort Visitkort",
    description: "Hållbara plastkort med hög kvalitet och lång livslängd.",
    price: "Från 349 kr",
    image: "https://www.visitkortexperten.se/visitkort-exempel-bilder/visitkort_plastkort_29.jpg",
    features: ["Hållbart plastmaterial", "Dubbelsidig tryck", "Vattentåligt", "Tåligt"],
    url: "https://www.visitkortexperten.se/bestallning/visitkortplast-bestallning.asp"
  },
  {
    id: "transparent",
    name: "Transparenta Plastkort",
    description: "Moderna transparenta visitkort som sticker ut och ger ett minnesvärt intryck.",
    price: "Från 449 kr",
    image: "https://www.visitkortexperten.se/visitkort-exempel-bilder/visitkort_lack_51.jpg",
    features: ["Gennomskinlig plast", "Modern look", "Unik design", "Hållbart"],
    url: "https://www.visitkortexperten.se/bestallning/visitkorttransparanta-bestallning.asp"
  },
  {
    id: "metall",
    name: "Metall Visitkort",
    description: "Exklusiva metallkort som verkligen sticker ut och ger ett bestående intryck.",
    price: "Från 899 kr",
    image: "https://www.visitkortexperten.se/visitkort-exempel-bilder/visitkort_metallvisitkort_45.jpg",
    features: ["Äkta metall", "Laseretsad text", "Premium känsla", "Bestående"],
    url: "https://www.visitkortexperten.se/bestallning/metallvisitkort-bestallning.asp"
  },
  {
    id: "express",
    name: "Express Visitkort",
    description: "Snabb leverans när du behöver dina visitkort akut. Levereras på bara 2-3 dagar.",
    price: "Från 399 kr",
    image: "https://www.visitkortexperten.se/visitkort-exempel-bilder/visitkort_laminerat_12.jpg",
    features: ["2-3 dagars leverans", "Hög kvalitet", "Samma designalternativ", "Brådskande"],
    url: "https://www.visitkortexperten.se/bestallning/expressvisitkort-bestallning.asp"
  },
  {
    id: "miljovanligt",
    name: "Miljövänliga Visitkort",
    description: "Hållbara visitkort tillverkade av återvunnet material för miljömedvetna företag.",
    price: "Från 299 kr",
    image: "https://www.visitkortexperten.se/visitkort-exempel-bilder/visitkort_laminerat_53.jpg",
    features: ["Återvunnet material", "Miljömärkt", "Svanen", "Hållbart"],
    url: "https://www.visitkortexperten.se/bestallning/miljovanliga-visitkort-bestallning.asp"
  },
  {
    id: "relief",
    name: "Relief Visitkort",
    description: "Visitkort med relieftryck som ger en taktil och exklusiv upplevelse.",
    price: "Från 499 kr",
    image: "https://www.visitkortexperten.se/visitkort-exempel-bilder/visitkort_expensive_guld.jpg",
    features: ["Relieftryck", "Taktilt intryck", "Exklusiv känsla", "Unik struktur"],
    url: "https://www.visitkortexperten.se/bestallning/reliefvisitkort-bestallning.asp"
  }
];

export const companyInfo = {
  name: "VisitkortExperten",
  tagline: "Dina professionella visitkort",
  email: "info@visitkortexperten.se",
  phone: "031-339 13 13",
  address: "Box 10084, 434 21 Kungsbacka",
  openingHours: "Mån-Fre: 08:00-17:00",
  website: "https://www.visitkortexperten.se"
};
