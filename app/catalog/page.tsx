"use client";

import { useEffect, useState } from "react";
import { getElectronicsProducts, Product } from "@/lib/api";
import ProductGrid from "@/components/ProductGrid";
import Skeleton from "@/components/Skeleton";

export default function CatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  // Implementasi CSR: Pengambilan data di sisi klien (browser)
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const data = await getElectronicsProducts();
        setProducts(data);
      } catch (error) {
        console.error("Gagal mengambil data produk (CSR):", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 pt-48 pb-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6 text-blue-500">
               <div className="w-12 h-[1px] bg-current"></div>
               <span className="text-[10px] font-black uppercase tracking-[0.4em] italic">Arsip Digital</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-[0.85] mb-8">
              Katalog <br /> <span className="text-slate-700">Hub VibeCore.</span>
            </h1>
            <p className="text-slate-500 text-sm md:text-base font-medium italic tracking-widest uppercase opacity-70 leading-relaxed">
              Eksplorasi seluruh frekuensi perangkat masa depan yang tersedia di ekosistem kami saat ini.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-[500px] w-full bg-slate-900/50 rounded-[2.5rem] animate-pulse border border-white/5" />
            ))}
          </div>
        ) : (
          <ProductGrid initialProducts={products} />
        )}
      </div>
    </div>
  );
}
