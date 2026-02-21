"use client";

import { ShoppingCart, Star, Zap, Shield, Globe, ArrowLeft, Cpu, Box, Truck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Image from "next/image";
import ProductCard from "./ProductCard";
import { Product } from "@/lib/api";

export default function ProductDetailView({ product, recommendations }: { product: Product, recommendations: Product[] }) {
  const { addToCart } = useCart();

  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen pt-48 pb-32 bg-slate-950 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/5 blur-[160px] rounded-full -z-10 animate-pulse" />
      
      <div className="max-w-6xl mx-auto px-6">
        <Link href="/" className="inline-flex items-center gap-4 text-slate-500 hover:text-white transition-all uppercase tracking-[0.3em] font-black text-[10px] italic mb-16 group">
          <div className="p-2 bg-white/5 border border-white/5 rounded-lg group-hover:bg-blue-600 group-hover:border-blue-500 transition-colors">
            <ArrowLeft size={14} />
          </div>
          Kembali ke Ekosistem
        </Link>

        <div className="grid lg:grid-cols-12 gap-16 items-start mb-48">
          {/* Product Image Section (Col-5) */}
          <div className="lg:col-span-5 lg:sticky lg:top-40">
            <div className="relative aspect-square bg-slate-900 border border-white/5 rounded-[2rem] p-8 flex items-center justify-center overflow-hidden shadow-2xl">
              <div className="absolute top-6 left-6 z-20">
                <span className="px-4 py-2 bg-blue-600 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] text-white italic">
                   ID: #{product.id}
                </span>
              </div>
              
              <Image 
                src={product.image} 
                alt={product.title} 
                width={500}
                height={500}
                className="relative z-10 w-full h-full object-contain drop-shadow-[0_40px_80px_rgba(0,0,0,0.5)] transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/5 via-transparent to-transparent" />
            </div>
            
            <div className="grid grid-cols-4 gap-4 mt-6">
               {[...Array(4)].map((_, i) => (
                 <div key={i} className="aspect-square bg-slate-900 border border-white/5 rounded-xl opacity-30 hover:opacity-100 hover:border-blue-500/50 transition-all cursor-pointer p-2 flex items-center justify-center">
                    <Image src={product.image} alt="thumb" width={80} height={80} className="object-contain max-h-full" />
                 </div>
               ))}
            </div>
          </div>

          {/* Product Info Section (Col-7) */}
          <div className="lg:col-span-7 flex flex-col pt-4">
            <div className="inline-flex items-center gap-2 text-blue-500 text-[10px] font-black uppercase tracking-[0.4em] mb-6 italic">
              <Zap size={14} className="fill-current" /> Spesifikasi Premium
            </div>
            
            <h1 className="text-4xl md:text-5xl font-black text-white italic tracking-tighter uppercase leading-[1.1] mb-8">
              {product.title}
            </h1>

            <div className="flex items-center gap-6 mb-10 pb-8 border-b border-white/5">
              <div className="flex gap-1 text-blue-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className={i < Math.floor(product.rating.rate) ? "fill-current" : "opacity-20"} />
                ))}
              </div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest italic">{product.rating.count} Verifikasi</span>
              <div className="h-1 w-1 bg-slate-700 rounded-full" />
              <span className="text-[10px] font-black text-green-500 uppercase tracking-widest italic">In Stock</span>
            </div>

            <div className="space-y-10">
              <div>
                <h4 className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em] mb-4 italic">Ringkasan Unit</h4>
                <p className="text-slate-400 text-base md:text-lg font-medium leading-relaxed italic tracking-wide">
                  {product.description}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: <Shield size={16} />, label: "Garansi", val: "10 Tahun" },
                  { icon: <Truck size={16} />, label: "Logistik", val: "Instan" },
                  { icon: <Box size={16} />, label: "Kondisi", val: "Elite" },
                ].map((item, i) => (
                  <div key={i} className="p-5 bg-slate-900 border border-white/5 rounded-2xl group hover:border-blue-500/30 transition-colors">
                    <div className="text-blue-500 mb-3">{item.icon}</div>
                    <div className="text-[8px] text-slate-600 font-black uppercase tracking-widest italic mb-1">{item.label}</div>
                    <div className="text-white font-black text-[10px] uppercase tracking-tighter italic">{item.val}</div>
                  </div>
                ))}
              </div>

              <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row md:items-end justify-between gap-10">
                <div>
                  <span className="block text-[10px] text-slate-500 font-black uppercase tracking-[0.4em] mb-2 italic">Alokasi Kredit</span>
                  <div className="text-5xl font-black text-white italic tracking-tighter">
                    {formatRupiah(product.price)}
                  </div>
                </div>
                
                <button 
                  onClick={() => addToCart(product)}
                  className="group relative flex items-center justify-center gap-4 bg-blue-600 text-white font-black py-6 px-12 rounded-2xl transition-all hover:bg-blue-500 hover:scale-105 active:scale-95 shadow-xl shadow-blue-600/20 uppercase tracking-[0.2em] text-[10px] italic"
                >
                  <ShoppingCart size={20} /> Amankan Perangkat
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Recommendations Section */}
        <div className="pt-40 border-t border-white/5">
           <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
              <div>
                <div className="text-blue-500 text-[11px] font-black uppercase tracking-[0.4em] mb-4 animate-pulse italic">Sinergi Perangkat</div>
                <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase leading-[0.9]">
                  LENGKAPI <br />
                  <span className="text-slate-700">EKOSISTEM ANDA.</span>
                </h2>
              </div>
              
              <Link href="/catalog" className="group flex items-center gap-4 text-white/50 hover:text-white transition-colors border-b border-white/10 pb-2 hover:border-blue-500">
                 <span className="text-[10px] font-black uppercase tracking-widest italic">Semua Produk</span>
                 <ArrowLeft size={16} className="rotate-180 group-hover:translate-x-2 transition-transform" />
              </Link>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {recommendations.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
