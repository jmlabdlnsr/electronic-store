"use client";

import { useState, useMemo } from "react";
import { Search, Filter, Cpu, Smartphone, Monitor, Laptop } from "lucide-react";
import ProductCard from "./ProductCard";
import { Product } from "@/lib/api";

export default function ProductGrid({ initialProducts }: { initialProducts: Product[] }) {
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  const categories = [
    { id: "all", label: "Semua Produk", icon: <Cpu size={16} /> },
    { id: "smartphone", label: "Smartphone", icon: <Smartphone size={16} /> },
    { id: "laptop", label: "Laptop", icon: <Laptop size={16} /> },
    { id: "audio", label: "Audio", icon: <Monitor size={16} /> },
    { id: "monitor", label: "Monitor", icon: <Monitor size={16} /> },
    { id: "wearable", label: "Wearable", icon: <Cpu size={16} /> },
  ];

  const filteredProducts = useMemo(() => {
    return initialProducts.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = selectedFilter === "all" || p.category === selectedFilter;
      return matchesSearch && matchesFilter;
    });
  }, [search, selectedFilter, initialProducts]);

  return (
    <div id="products" className="py-32 container mx-auto px-6 scroll-mt-24">
      <div className="flex flex-col items-center gap-12 mb-20">
        <div className="max-w-2xl w-full relative group">
          <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none group-focus-within:text-blue-500 transition-colors">
            <Search size={20} className="text-slate-500 group-focus-within:text-blue-500" />
          </div>
          <input 
            type="text" 
            placeholder="Cari Ekosistem VibeCore..."
            className="w-full bg-slate-800/40 border border-white/5 rounded-full py-5 pl-16 pr-8 text-white focus:outline-none focus:ring-2 focus:ring-blue-600/50 focus:border-blue-500 transition-all font-light italic tracking-widest text-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="w-full flex justify-center overflow-x-auto pb-4 no-scrollbar">
          <div className="flex gap-4 min-w-max px-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedFilter(cat.id)}
                className={`flex items-center gap-3 px-8 py-4 rounded-full border transition-all text-[10px] font-black uppercase tracking-widest italic whitespace-nowrap active:scale-95 ${
                  selectedFilter === cat.id 
                    ? "bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/20" 
                    : "bg-white/5 border-white/10 text-slate-400 hover:border-white/20 hover:text-white"
                }`}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-full py-40 text-center">
            <div className="inline-flex p-8 bg-slate-800/40 rounded-full border border-white/5 mb-8 text-slate-500">
               <Cpu size={48} className="animate-pulse" />
            </div>
            <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-4">Frekuensi Tidak Ditemukan.</h3>
            <p className="text-slate-500 italic tracking-wide">Tidak ada produk yang cocok dengan tanda tangan digital Anda saat ini.</p>
          </div>
        )}
      </div>
    </div>
  );
}
