import car1 from "@/assets/car-1.jpg";
import car2 from "@/assets/car-2.jpg";
import car3 from "@/assets/car-3.jpg";
import car4 from "@/assets/car-4.jpg";
import car5 from "@/assets/car-5.jpg";

export type Car = {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  km: number;
  transmission: "Manual" | "Automático";
  fuel: "Gasolina" | "Diésel" | "Híbrido";
  location: string;
  image: string;
  seller: { name: string; verified: boolean; rating: number; phone: string };
  featured?: boolean;
  aiSummary: string;
  description: string;
};

export const cars: Car[] = [
  {
    id: "1",
    brand: "Honda",
    model: "Civic Touring",
    year: 2020,
    price: 289000,
    km: 42000,
    transmission: "Automático",
    fuel: "Gasolina",
    location: "CDMX, Roma Norte",
    image: car1,
    seller: { name: "Autos del Valle", verified: true, rating: 4.8, phone: "525512345678" },
    featured: true,
    aiSummary: "Sedán premium con bajo kilometraje, único dueño y servicio de agencia. Excelente estado estético y mecánico.",
    description: "Honda Civic Touring 2020 con todos los servicios de agencia. Quemacocos, asientos de piel, Apple CarPlay. Único dueño, sin choques.",
  },
  {
    id: "2",
    brand: "Volkswagen",
    model: "Jetta GLI",
    year: 2019,
    price: 245000,
    km: 58000,
    transmission: "Manual",
    fuel: "Gasolina",
    location: "Guadalajara, Jalisco",
    image: car2,
    seller: { name: "Carlos M.", verified: true, rating: 4.9, phone: "523312345678" },
    aiSummary: "Deportivo familiar con motor turbo, transmisión manual y mantenimiento al día. Ideal para entusiastas.",
    description: "Jetta GLI 2.0T con 230 hp. Llantas nuevas, frenos recientes. Documentos en regla, factura original.",
  },
  {
    id: "3",
    brand: "Toyota",
    model: "Hilux 4x4",
    year: 2021,
    price: 489000,
    km: 35000,
    transmission: "Automático",
    fuel: "Diésel",
    location: "Monterrey, NL",
    image: car3,
    seller: { name: "Pickups MTY", verified: true, rating: 4.7, phone: "528112345678" },
    featured: true,
    aiSummary: "Pickup robusta 4x4 con motor diésel. Perfecta para trabajo pesado o aventura. Mantenimiento de agencia.",
    description: "Hilux Doble Cabina 4x4 Diésel. Estribos, tapa de batea, rines deportivos. Ideal para campo.",
  },
  {
    id: "4",
    brand: "Nissan",
    model: "Versa Sense",
    year: 2022,
    price: 219000,
    km: 28000,
    transmission: "Manual",
    fuel: "Gasolina",
    location: "Puebla, Pue.",
    image: car4,
    seller: { name: "María L.", verified: false, rating: 4.5, phone: "522212345678" },
    aiSummary: "Sedán económico, bajo consumo y prácticamente nuevo. Excelente primer auto.",
    description: "Versa Sense estándar, factura de agencia, garantía vigente. Rendimiento de 18 km/l.",
  },
  {
    id: "5",
    brand: "Mazda",
    model: "Mazda 3 Hatchback",
    year: 2020,
    price: 279000,
    km: 47000,
    transmission: "Automático",
    fuel: "Gasolina",
    location: "Cancún, Q. Roo",
    image: car5,
    seller: { name: "Costa Autos", verified: true, rating: 4.6, phone: "529981234567" },
    aiSummary: "Hatchback con diseño Kodo, interior premium y excelente manejo. Equipado con tecnología i-Activsense.",
    description: "Mazda 3 HB i-Grand Touring. Head-up display, Bose audio, asientos de piel calefactables.",
  },
];

export const brands = ["Todas", "Honda", "Volkswagen", "Toyota", "Nissan", "Mazda", "Ford", "Chevrolet"];
export const locations = ["Todo México", "CDMX", "Guadalajara", "Monterrey", "Puebla", "Cancún"];

export const formatMXN = (n: number) =>
  new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(n);
