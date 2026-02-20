"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Star, Zap, Info } from "lucide-react";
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
    <div className="product-card group relative bg-slate-800/20 border border-white/5 rounded-3xl overflow-hidden hover:bg-slate-800/40 hover:border-blue-500/20 transition-all duration-700 flex flex-col h-full">
      <div className="relative aspect-square overflow-hidden p-8 bg-white/5 flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
        <div className="absolute top-4 left-4 z-10 bg-blue-600/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-blue-500/20 text-blue-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
          <Zap size={10} className="fill-current" /> Teknologi Masa Depan
        </div>
        <Image 
          src={product.image} 
          alt={product.title} 
          width={250}
          height={250}
          className="max-h-full max-w-full object-contain mix-blend-screen drop-shadow-2xl group-hover:rotate-3 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-black text-white italic tracking-tighter uppercase leading-tight line-clamp-1 group-hover:text-blue-500 transition-colors mb-4">
          {product.title}
        </h3>

        <div className="flex items-center gap-2 mb-6">
          <div className="flex text-blue-500">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} className={i < Math.floor(product.rating.rate) ? "fill-current" : "opacity-30"} />
            ))}
          </div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">({product.rating.count} Unit)</span>
        </div>

        <div className="mt-auto space-y-4">
          <div>
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1 italic">Harga Vibe</div>
            <div className="text-2xl font-black text-white tracking-tighter italic">
              {formatRupiah(product.price)}
            </div>
          </div>
          
          <div className="flex gap-2">
            <Link 
              href={`/product/${product.id}`}
              className="p-3 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/10 hover:border-white/20 transition-all active:scale-95 flex items-center justify-center"
            >
              <Info size={18} />
            </Link>
            <button 
              onClick={() => addToCart(product)}
              className="flex-grow flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white font-black py-3 rounded-xl transition-all active:scale-95 shadow-lg shadow-blue-600/10 uppercase tracking-widest text-[10px]"
            >
              <ShoppingCart size={16} /> Beli Sekarang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
