"use client";

import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  const scrollToProducts = () => {
    const productsSection = document.getElementById("products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full -z-10 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />

      <div className="container mx-auto px-6 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-xs font-bold uppercase tracking-widest mb-12 animate-pulse">
          <Sparkles size={14} /> Eksklusif: Koleksi Cakrawala 2026
        </div>
        
        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight tracking-tighter text-white uppercase italic">
          Hidupkan Gaya <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-600 to-blue-400">Masa Depan</span>
        </h1>
        
        <p className="max-w-2xl text-slate-400 text-lg md:text-xl font-light leading-relaxed mb-12 italic tracking-wide">
          Bukan sekadar perangkat, melainkan perpanjangan dari ambisi Anda. VibeCore menghadirkan teknologi elit yang dirancang untuk menyatu sempurna dengan ritme hidup digital Anda.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6">
          <button 
            onClick={scrollToProducts}
            className="group flex items-center gap-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 px-10 rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-500/20 uppercase tracking-widest text-sm"
          >
            Lihat Koleksi <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </button>
          <button className="flex items-center gap-4 bg-white/5 hover:bg-white/10 text-white font-bold py-5 px-10 rounded-full border border-white/10 transition-all hover:border-white/20 uppercase tracking-widest text-sm backdrop-blur-sm">
            Jelajahi Visi
          </button>
        </div>
      </div>
    </section>
  );
}
