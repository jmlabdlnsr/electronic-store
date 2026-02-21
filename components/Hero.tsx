"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full -z-10 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full" />

      <div className="container mx-auto px-6 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 text-[10px] font-black uppercase tracking-[0.4em] mb-12 animate-pulse italic">
          <Sparkles size={14} /> Eksklusif: Koleksi Cakrawala 2026
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.85] tracking-tighter text-white uppercase italic">
          Hidupkan Gaya <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-600 to-blue-400">Masa Depan</span>
        </h1>
        
        <p className="max-w-2xl text-slate-400 text-sm md:text-base font-medium leading-relaxed mb-12 italic tracking-widest uppercase opacity-70">
          Bukan sekadar perangkat, melainkan perpanjangan dari ambisi Anda. VibeCore menghadirkan teknologi elit yang dirancang untuk menyatu sempurna dengan ritme hidup digital Anda.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6">
          <Link 
            href="/catalog"
            className="group flex items-center gap-4 bg-blue-600 hover:bg-blue-700 text-white font-black py-6 px-12 rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-xl shadow-blue-600/20 uppercase tracking-widest text-xs italic"
          >
            Mulai Eksplorasi <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </Link>
          <button className="flex items-center gap-4 bg-white/5 hover:bg-white/10 text-white font-black py-6 px-12 rounded-2xl border border-white/10 transition-all hover:border-white/20 uppercase tracking-widest text-xs italic backdrop-blur-sm">
            Jelajahi Visi
          </button>
        </div>
      </div>
    </section>
  );
}
