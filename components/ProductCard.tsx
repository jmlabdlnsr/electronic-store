"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Star, Zap, ArrowUpRight } from "lucide-react";
import { Product } from "@/lib/api";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="group relative flex flex-col bg-slate-900 border border-white/5 rounded-[2.5rem] overflow-hidden transition-all duration-700 hover:border-blue-500/30 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] hover:-translate-y-2">
      {/* Container Gambar Gaya Galeri Premium */}
      <div className="relative aspect-square overflow-hidden bg-slate-950">
        {/* Lencana Kategori Melayang */}
        <div className="absolute top-6 left-6 z-20">
          <span className="px-4 py-2 bg-slate-950/60 backdrop-blur-xl border border-white/10 rounded-2xl text-[9px] font-black uppercase tracking-[0.3em] text-blue-400 italic">
            {product.category}
          </span>
        </div>

        {/* Ikon Detail Dinamis */}
        <Link 
          href={`/product/${product.id}`}
          className="absolute top-6 right-6 z-20 p-4 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl text-white opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0 hover:bg-blue-600 hover:border-blue-500 shadow-2xl"
        >
          <ArrowUpRight size={20} />
        </Link>

        {/* Foto Produk Full-Bleed */}
        <Image 
          src={product.image} 
          alt={product.title} 
          width={600}
          height={600}
          className="w-full h-full object-cover transition-all duration-[1.5s] ease-out group-hover:scale-110 group-hover:rotate-1"
        />
        
        {/* Overlay Gradasi Pro - Membuat transisi gambar ke konten lebih halus */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-black/20 opacity-80" />
        
        {/* Efek Cahaya Tepi (Inner Glow) */}
        <div className="absolute inset-0 border-[12px] border-slate-900/0 group-hover:border-blue-600/5 transition-all duration-700" />
      </div>

      {/* Konten Detail dengan Tipografi yang Diperhalus */}
      <div className="p-10 pt-8 flex flex-col flex-grow relative bg-slate-900">
        <div className="flex items-center gap-3 mb-6 opacity-40 group-hover:opacity-100 transition-opacity">
          <div className="flex gap-1 text-blue-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} className={i < Math.floor(product.rating.rate) ? "fill-current" : "opacity-20"} />
            ))}
          </div>
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest italic">{product.rating.count} Units</span>
        </div>

        <Link href={`/product/${product.id}`}>
          <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase leading-[1.1] line-clamp-2 mb-8 group-hover:text-blue-400 transition-colors">
            {product.title}
          </h3>
        </Link>

        {/* Footer Card */}
        <div className="mt-auto pt-8 border-t border-white/5 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-600 font-black uppercase tracking-[0.3em] italic mb-1">Base Price</span>
            <span className="text-2xl font-black text-white italic tracking-tighter group-hover:text-blue-500 transition-colors">
              {formatRupiah(product.price)}
            </span>
          </div>

          <button 
            onClick={() => addToCart(product)}
            className="p-5 bg-blue-600 rounded-[1.25rem] text-white transition-all duration-300 hover:bg-blue-500 hover:scale-105 active:scale-95 shadow-xl shadow-blue-600/10"
          >
            <ShoppingCart size={22} />
          </button>
        </div>
      </div>
    </div>
  );
}
