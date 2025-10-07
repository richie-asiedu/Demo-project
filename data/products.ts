export type Product = {
  id: number;
  name: string;
  price: string;
  img?: string;
  category?: string;
  description?: string;
  newArrival?: boolean;
  featured?: boolean;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Iphone 16",
    price: "$699",
    img: "/SmartP.png",
    category: "Smartphones",
    description: "Powerful performance in a slim design.",
    newArrival: true,
    featured: true,
  },
  {
    id: 2,
    name: "AirBeat Pro",
    price: "$199",
    img: "/AirP.png",
    category: "Audio",
    description: "Noise-cancelling true wireless earbuds.",
    newArrival: true,
    featured: true,
  },
  {
    id: 3,
    name: "Turbo Charger",
    price: "$29",
    img: "/TurboP.png",
    category: "Chargers",
    description: "Fast charging USB-C adapter.",
    newArrival: false,
    featured: false,
  },
  {
    id: 4,
    name: "Slim Laptop",
    price: "$999",
    img: "/SlimLapT.png",
    category: "Laptops",
    description: "Lightweight laptop for creators.",
    newArrival: false,
    featured: true,
  },
  {
    id: 5,
    name: "Extension Board Pro",
    price: "$39",
    img: "/EB.png",
    category: "Accessories",
    description: "Surge-protected extension with multiple ports.",
    newArrival: true,
    featured: false,
  },
  {
    id: 6,
    name: "Comfy Earphones",
    price: "$49",
    img: "/EarP.png",
    category: "Audio",
    description: "Comfort-fit wired earphones.",
    newArrival: false,
    featured: false,
  },
  {
    id: 7,
    name: "Pixel Case",
    price: "$19",
    img: "/Pcases.png",
    category: "Accessories",
    description: "Durable protective phone case.",
    newArrival: false,
    featured: false,
  },
  {
    id: 8,
    name: "Wireless Power Bank",
    price: "$59",
    img: "/PB.png",
    category: "Power",
    description: "High-capacity wireless charging bank.",
    newArrival: true,
    featured: true,
  },
];
