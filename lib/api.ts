export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: "smartphone" | "laptop" | "audio" | "monitor" | "wearable";
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

const LOCAL_PRODUCTS: Product[] = [
  {
    id: 101,
    title: "VibeCore X1 Ultra",
    price: 18999000,
    description: "Smartphone flagship dengan layar LTPO 120Hz dan prosesor Neural Core Gen 3. Kamera 200MP untuk detail tanpa batas.",
    category: "smartphone",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?q=80&w=1000&auto=format&fit=crop",
    rating: { rate: 4.9, count: 850 }
  },
  {
    id: 102,
    title: "NeuralBook Pro 16",
    price: 34500000,
    description: "Laptop workstation untuk profesional kreatif. Didukung oleh GPU Quantum Vibe untuk rendering secepat kilat.",
    category: "laptop",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1000&auto=format&fit=crop",
    rating: { rate: 4.8, count: 320 }
  },
  {
    id: 103,
    title: "Aether Pods Max",
    price: 8299000,
    description: "Headphone dengan Active Noise Cancellation tercanggih. Audio spasial yang menyinkronkan ritme hidup Anda.",
    category: "audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop",
    rating: { rate: 4.7, count: 1240 }
  },
  {
    id: 104,
    title: "Horizon 4K Curved",
    price: 12499000,
    description: "Monitor melengkung 49 inci dengan akurasi warna 100% DCI-P3. Pengalaman visual paling imersif di kelasnya.",
    category: "monitor",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1000&auto=format&fit=crop",
    rating: { rate: 4.9, count: 150 }
  },
  {
    id: 105,
    title: "VibeBand Pulse 5",
    price: 2850000,
    description: "Smartwatch dengan sensor kesehatan bio-metrik real-time. Melacak tidur, stres, dan performa fisik Anda.",
    category: "wearable",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop",
    rating: { rate: 4.6, count: 2100 }
  },
  {
    id: 106,
    title: "VibeCore Mini G2",
    price: 11200000,
    description: "Smartphone compact dengan performa raksasa. Pas di genggaman, kuat untuk segala kebutuhan digital.",
    category: "smartphone",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1000&auto=format&fit=crop",
    rating: { rate: 4.7, count: 450 }
  },
  {
    id: 107,
    title: "Quantum Blade 14",
    price: 27999000,
    description: "Laptop gaming tertipis di dunia. Power tanpa batas untuk gaming AAA di mana saja.",
    category: "laptop",
    image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=1000&auto=format&fit=crop",
    rating: { rate: 4.8, count: 180 }
  },
  {
    id: 108,
    title: "Sonic Sync Buds",
    price: 3650000,
    description: "Earbuds nirkabel dengan latensi nol. Sempurna untuk gaming dan meeting profesional.",
    category: "audio",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=1000&auto=format&fit=crop",
    rating: { rate: 4.5, count: 3200 }
  }
];

export async function getElectronicsProducts(): Promise<Product[]> {
  return LOCAL_PRODUCTS;
}

export async function getProductById(id: string): Promise<Product | null> {
  const product = LOCAL_PRODUCTS.find(p => p.id === parseInt(id));
  return product || null;
}
