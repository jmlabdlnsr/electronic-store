"use client";

import Link from "next/link";
import { ShoppingCart, Zap, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { totalItems, setIsCartOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled || isMenuOpen ? "bg-slate-950/90 backdrop-blur-2xl py-4 border-b border-white/5 shadow-2xl" : "bg-transparent py-6"}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3 group relative z-50">
          <div className="bg-blue-600 p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-blue-600/20">
            <Zap size={18} className="text-white fill-current" />
          </div>
          <span className="text-xl font-black tracking-tighter text-white uppercase italic">VIBE<span className="text-blue-500">CORE</span></span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          <Link 
            href="/" 
            className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-all italic hover:tracking-[0.3em]"
          >
            Home
          </Link>
          <Link 
            href="/catalog" 
            className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-all italic hover:tracking-[0.3em]"
          >
            Catalog
          </Link>
        </div>

        <div className="flex items-center gap-6 relative z-50">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-white hover:text-blue-500 transition-colors"
          >
            <ShoppingCart size={22} />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full ring-4 ring-slate-950">
                {totalItems}
              </span>
            )}
          </button>
          
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-slate-950 transition-all duration-500 md:hidden ${isMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="flex flex-col items-center justify-center h-full gap-12">
          <Link 
            href="/" 
            onClick={() => setIsMenuOpen(false)}
            className="text-4xl font-black text-white italic tracking-tighter uppercase hover:text-blue-500 transition-colors"
          >
            Home
          </Link>
          <Link 
            href="/catalog" 
            onClick={() => setIsMenuOpen(false)}
            className="text-4xl font-black text-white italic tracking-tighter uppercase hover:text-blue-500 transition-colors"
          >
            Catalog
          </Link>
        </div>
      </div>
    </nav>
  );
}
