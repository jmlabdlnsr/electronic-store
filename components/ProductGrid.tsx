"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, Cpu, Smartphone, Monitor, Laptop, Zap } from "lucide-react";
import ProductCard from "./ProductCard";
import { Product } from "@/lib/api";

export default function ProductGrid({ initialProducts }: { initialProducts: Product[] }) {
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  const categories = [
    { id: "all", label: "Semua Produk", icon: <Zap size={14} /> },
    { id: "smartphone", label: "Smartphone", icon: <Smartphone size={14} /> },
    { id: "laptop", label: "Laptop", icon: <Laptop size={14} /> },
    { id: "audio", label: "Audio", icon: <Monitor size={14} /> },
    { id: "monitor", label: "Monitor", icon: <Monitor size={14} /> },
    { id: "wearable", label: "Wearable", icon: <Cpu size={14} /> },
  ];

  const filteredProducts = useMemo(() => {
    return initialProducts.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = selectedFilter === "all" || p.category === selectedFilter;
      return matchesSearch && matchesFilter;
    });
  }, [search, selectedFilter, initialProducts]);

  return (
    <div id="products" className="py-12 scroll-mt-32">
      {/* Control Panel */}
      <div className="flex flex-col gap-16 mb-24">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12">
          <div className="relative group flex-1 max-w-2xl">
            <div className="absolute inset-y-0 left-8 flex items-center pointer-events-none">
              <Search size={20} className="text-slate-600 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input 
              type="text" 
              placeholder="IDENTIFIKASI PERANGKAT..."
              className="w-full bg-slate-900 border border-white/5 rounded-3xl py-7 pl-20 pr-10 text-white focus:outline-none focus:border-blue-500/50 focus:ring-[12px] focus:ring-blue-500/5 transition-all font-black italic tracking-[0.3em] text-[11px]"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-6 px-6">
             <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-slate-500">
               <SlidersHorizontal size={20} />
             </div>
             <div>
               <span className="block text-[10px] font-black uppercase tracking-[0.3em] text-white italic">Filter Sistem</span>
               <span className="block text-[8px] font-bold uppercase tracking-widest text-slate-600">Aktif: {selectedFilter}</span>
             </div>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto pb-4 no-scrollbar">
          <div className="flex gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedFilter(cat.id)}
                className={`flex items-center gap-3 px-8 py-4 rounded-2xl border transition-all text-[9px] font-black uppercase tracking-widest italic whitespace-nowrap active:scale-95 ${
                  selectedFilter === cat.id 
                    ? "bg-white text-slate-950 border-white shadow-[0_0_30px_rgba(255,255,255,0.1)]" 
                    : "bg-slate-900 border-white/5 text-slate-500 hover:border-white/20 hover:text-white"
                }`}
              >
                {cat.icon} {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <div className="col-span-full py-40 text-center bg-slate-900/50 rounded-[3rem] border border-dashed border-white/5">
            <div className="inline-flex p-10 bg-slate-800 rounded-full mb-8 text-slate-600 animate-pulse">
               <Cpu size={48} />
            </div>
            <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase mb-4">Signal Lost.</h3>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest italic">Perangkat Tidak Terdeteksi Dalam Jangkauan Ini.</p>
          </div>
        )}
      </div>
    </div>
  );
}
