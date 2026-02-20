"use client";

import { ShoppingCart, Star, Zap, Shield, Globe, ArrowLeft, Cpu } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Image from "next/image";
import ProductCard from "./ProductCard";
import { Product } from "@/lib/api";

export default function ProductDetailView({ product, recommendations }: { product: Product, recommendations: Product[] }) {
  const { addToCart } = useCart();

  return (
    <div className="min-h-screen pt-40 pb-32 bg-slate-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/5 blur-[120px] rounded-full -z-10" />
      
      <div className="container mx-auto px-6">
        <Link href="/" className="inline-flex items-center gap-4 text-slate-500 hover:text-white transition-colors uppercase tracking-[0.2em] font-black text-[10px] italic mb-12 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-2 transition-transform" /> Kembali ke Ekosistem
        </Link>

        <div className="grid lg:grid-cols-2 gap-20 items-center mb-40">
          <div className="relative group aspect-square bg-white/5 border border-white/5 rounded-3xl p-16 flex items-center justify-center overflow-hidden hover:border-blue-500/20 transition-all duration-700">
            <div className="absolute top-8 left-8 z-10 bg-blue-600/20 backdrop-blur-md px-4 py-2 rounded-full border border-blue-500/20 text-blue-400 text-xs font-black uppercase tracking-widest flex items-center gap-2">
              <Zap size={14} className="fill-current" /> Seri Inti Neural
            </div>
            <Image 
              src={product.image} 
              alt={product.title} 
              width={500}
              height={500}
              className="max-h-full max-w-full object-contain mix-blend-screen drop-shadow-2xl group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>

          <div>
            <div className="text-blue-500 text-xs font-black uppercase tracking-widest mb-6 animate-pulse italic">Detail Eksklusif</div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white italic tracking-tighter uppercase leading-tight mb-8">
              {product.title}
            </h1>

            <div className="flex items-center gap-4 mb-10">
              <div className="flex text-blue-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < Math.floor(product.rating.rate) ? "fill-current" : "opacity-30"} />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest italic">{product.rating.count} Pengguna Terverifikasi</span>
            </div>

            <p className="text-slate-400 text-lg md:text-xl font-light leading-relaxed mb-12 italic tracking-wide">
              {product.description}
            </p>

            <div className="grid grid-cols-2 gap-8 mb-16 border-y border-white/5 py-12">
              <div className="flex gap-4 items-center">
                <div className="p-3 bg-slate-800 rounded-xl text-blue-500"><Shield size={20} /></div>
                <div>
                  <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest italic">Perlindungan</div>
                  <div className="text-white font-bold text-sm tracking-tighter uppercase italic">Garansi 10 Tahun</div>
                </div>
              </div>
              <div className="flex gap-4 items-center">
                <div className="p-3 bg-slate-800 rounded-xl text-blue-500"><Globe size={20} /></div>
                <div>
                  <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest italic">Logistik</div>
                  <div className="text-white font-bold text-sm tracking-tighter uppercase italic">Pengiriman Global</div>
                </div>
              </div>
            </div>

            <div className="flex items-end justify-between gap-8">
              <div>
                <div className="text-xs text-slate-500 font-black uppercase tracking-widest mb-2 italic">Harga Investasi</div>
                <div className="text-5xl font-black text-white tracking-tighter italic">
                  {new Intl.NumberFormat("id-ID", {
                    style: "currency",
                    currency: "IDR",
                    minimumFractionDigits: 0,
                  }).format(product.price)}
                </div>
              </div>
              
              <button 
                onClick={() => addToCart(product)}
                className="group flex items-center gap-4 bg-blue-600 hover:bg-blue-700 text-white font-black py-6 px-12 rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-xl shadow-blue-600/20 uppercase tracking-widest text-xs italic"
              >
                <ShoppingCart size={24} /> Beli Sekarang
              </button>
            </div>
          </div>
        </div>

        <div className="pt-32 border-t border-white/5">
           <div className="flex items-center justify-between gap-8 mb-16">
              <div>
                <div className="text-blue-500 text-[10px] font-black uppercase tracking-widest mb-4 animate-pulse italic">Teknologi Pelengkap</div>
                <h2 className="text-3xl md:text-4xl font-black text-white italic tracking-tighter uppercase">Perluas Frekuensi Anda.</h2>
              </div>
           </div>
           
           <div className="grid md:grid-cols-3 gap-8">
              {recommendations.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
