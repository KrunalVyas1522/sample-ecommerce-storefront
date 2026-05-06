import headphones from "@/assets/product-headphones.jpg";
import watch from "@/assets/product-watch.jpg";
import lens from "@/assets/product-lens.jpg";
import earbuds from "@/assets/product-earbuds.jpg";
import keyboard from "@/assets/product-keyboard.jpg";
import speaker from "@/assets/product-speaker.jpg";
import drone from "@/assets/product-drone.jpg";
import ereader from "@/assets/product-ereader.jpg";

export type Category = "Audio" | "Wearables" | "Photography" | "Computing" | "Drones" | "Reading";

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: Category;
  image: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  features: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: "1",
    slug: "noir-pro-headphones",
    name: "Noir Pro Headphones",
    tagline: "Studio-grade silence, all day long.",
    description:
      "Reference-grade 40mm drivers with adaptive noise cancellation and a 60-hour battery. Engineered for producers, refined for everyone.",
    price: 349,
    originalPrice: 429,
    category: "Audio",
    image: headphones,
    rating: 4.8,
    reviews: 1284,
    inStock: true,
    features: ["Active Noise Cancellation", "60h battery life", "Hi-Res LDAC audio", "Memory foam cushions"],
  },
  {
    id: "2",
    slug: "atlas-smartwatch",
    name: "Atlas Smartwatch",
    tagline: "Time, refined.",
    description:
      "Sapphire crystal display, titanium frame, and a battery that lasts a week. Health, fitness, and notifications without the noise.",
    price: 499,
    category: "Wearables",
    image: watch,
    rating: 4.7,
    reviews: 892,
    inStock: true,
    features: ["AMOLED sapphire display", "7-day battery", "ECG + SpO₂", "5 ATM water resistance"],
  },
  {
    id: "3",
    slug: "prism-50mm-lens",
    name: "Prism 50mm f/1.2 Lens",
    tagline: "Light, captured.",
    description:
      "A fast prime lens with 11-blade circular aperture for buttery bokeh and tack-sharp detail across the frame.",
    price: 1299,
    category: "Photography",
    image: lens,
    rating: 4.9,
    reviews: 412,
    inStock: true,
    features: ["f/1.2 aperture", "Weather-sealed body", "Silent autofocus", "Aspherical elements"],
  },
  {
    id: "4",
    slug: "echo-earbuds",
    name: "Echo Earbuds",
    tagline: "Disappear into sound.",
    description:
      "Featherweight true-wireless earbuds with spatial audio, 8-hour playback, and a wireless charging case.",
    price: 199,
    originalPrice: 229,
    category: "Audio",
    image: earbuds,
    rating: 4.6,
    reviews: 2104,
    inStock: true,
    features: ["Spatial audio", "8h + 24h case", "IPX5 sweat-proof", "Wireless charging"],
  },
  {
    id: "5",
    slug: "halo-mechanical-keyboard",
    name: "Halo Mechanical Keyboard",
    tagline: "Every keystroke, intentional.",
    description:
      "Hot-swappable mechanical switches, per-key RGB, and an aircraft-grade aluminum body. Built for makers.",
    price: 229,
    category: "Computing",
    image: keyboard,
    rating: 4.8,
    reviews: 678,
    inStock: true,
    features: ["Hot-swap PCB", "Per-key RGB", "Aluminum body", "USB-C + 2.4GHz wireless"],
  },
  {
    id: "6",
    slug: "pulse-portable-speaker",
    name: "Pulse Portable Speaker",
    tagline: "Room-filling. Pocket-sized.",
    description:
      "360° immersive sound with deep bass radiator. 18-hour battery and IP67 dust + waterproof body.",
    price: 159,
    category: "Audio",
    image: speaker,
    rating: 4.5,
    reviews: 1532,
    inStock: true,
    features: ["360° sound", "18h battery", "IP67 rated", "Stereo pairing"],
  },
  {
    id: "7",
    slug: "skyline-drone",
    name: "Skyline Drone",
    tagline: "Cinema in the sky.",
    description:
      "4K HDR camera on a 3-axis gimbal, 35-minute flight time, and obstacle avoidance in all directions.",
    price: 1099,
    originalPrice: 1299,
    category: "Drones",
    image: drone,
    rating: 4.7,
    reviews: 326,
    inStock: false,
    features: ["4K/60 HDR", "35 min flight", "Omnidirectional sensors", "Foldable design"],
  },
  {
    id: "8",
    slug: "leaf-ereader",
    name: "Leaf E-Reader",
    tagline: "A library, in your hand.",
    description:
      "300 PPI E-Ink display with adjustable warm light. Weeks of battery and waterproof for poolside reading.",
    price: 179,
    category: "Reading",
    image: ereader,
    rating: 4.6,
    reviews: 944,
    inStock: true,
    features: ["300 PPI E-Ink", "Warm + cool light", "IPX8 waterproof", "Weeks of battery"],
  },
];

export const CATEGORIES: Category[] = [
  "Audio",
  "Wearables",
  "Photography",
  "Computing",
  "Drones",
  "Reading",
];

export const getProductBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const getProductById = (id: string) => PRODUCTS.find((p) => p.id === id);
