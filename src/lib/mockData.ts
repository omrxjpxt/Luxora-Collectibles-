export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  rating: number;
  stock: number;
  scale: string;
  material: string;
  featured?: boolean;
  bestSeller?: boolean;
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "p-001",
    name: "Apex R-Spec 911 GT3 RS",
    price: 349.99,
    category: "Sports Cars",
    image: "https://images.unsplash.com/photo-1503376712341-b84dc64ec397?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=750&q=90",
    description: "Meticulously crafted 1:18 scale model of the legendary track-focused sports car. Features opening doors, detailed engine bay, and functioning steering mechanism.",
    rating: 4.9,
    stock: 12,
    scale: "1:18",
    material: "Diecast Metal & Premium Plastics",
    featured: true,
    bestSeller: true,
  },
  {
    id: "p-002",
    name: "Classic V8 Mustang 1967",
    price: 289.50,
    category: "Muscle Cars",
    image: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=750&q=90",
    description: "An iconic piece of American muscle. Every detail from the classic grille to the chrome accents has been faithfully reproduced in high-density diecast metal.",
    rating: 4.7,
    stock: 8,
    scale: "1:24",
    material: "Diecast Metal",
    featured: true,
  },
  {
    id: "p-003",
    name: "Vanguard LaFerrari Aperta",
    price: 520.00,
    category: "Hypercars",
    image: "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=750&q=90",
    description: "The pinnacle of hybrid performance captured in stunning detail. This limited edition model boasts authentic paint matching and a fully realized carbon-fiber textured interior.",
    rating: 5.0,
    stock: 3,
    scale: "1:18",
    material: "Composite & Diecast Metal",
    featured: false,
    bestSeller: true,
  },
  {
    id: "p-004",
    name: "Monaco Grand Prix Racer 1955",
    price: 415.00,
    category: "Vintage Racing",
    image: "https://images.unsplash.com/photo-1524345388049-5f25bf02ab92?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=750&q=90",
    description: "A testament to the golden era of motorsport. Features a removable engine cowling exposing the intricate inline-8 engine, wire-spoke wheels, and leather-texture seats.",
    rating: 4.8,
    stock: 15,
    scale: "1:18",
    material: "Diecast Metal with Etched Components",
    featured: true,
  },
  {
    id: "p-005",
    name: "Eleganza V12 Spyder",
    price: 260.00,
    category: "Luxury",
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=750&q=90",
    description: "Experience the epitome of grand touring luxury. This model features a rich, deep gloss finish, functioning suspension, and intricately modeled dashboard dials.",
    rating: 4.5,
    stock: 22,
    scale: "1:24",
    material: "Diecast Metal",
    bestSeller: true,
  },
  {
    id: "p-006",
    name: "Tokyo Drift Spec R34",
    price: 310.00,
    category: "JDM",
    image: "https://images.unsplash.com/photo-1582255106198-a28a3f8fe43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&h=750&q=90",
    description: "Cult classic Japanese performance captured with stunning accuracy. Includes iconic midnight blue pearl paint and accurately replicated aerodynamic components.",
    rating: 4.9,
    stock: 5,
    scale: "1:18",
    material: "Diecast Metal",
    featured: true,
  }
];

export const MOCK_CATEGORIES = [
  "All",
  "Sports Cars",
  "Muscle Cars",
  "Hypercars",
  "Vintage Racing",
  "Luxury",
  "JDM"
];

// Dummy order states for the tracker
export type OrderStatus = "Pending" | "Confirmed" | "Processing" | "Shipped" | "Delivered";

export type OrderTrackInfo = {
  id: string;
  email: string;
  status: OrderStatus;
  estimatedDelivery: string;
};

export const MOCK_ORDERS: OrderTrackInfo[] = [
  {
    id: "ORD-9921",
    email: "customer@example.com",
    status: "Shipped",
    estimatedDelivery: "Oct 24, 2026",
  },
  {
    id: "ORD-1102",
    email: "test@test.com",
    status: "Processing",
    estimatedDelivery: "Oct 28, 2026",
  }
];
