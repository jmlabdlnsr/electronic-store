"use client";

import { useCart } from "@/context/CartContext";
import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Image from "next/image";

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, totalPrice } = useCart();

  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />
      
      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-900 z-[101] shadow-2xl border-l border-white/5 flex flex-col animate-slide-in">
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag size={20} className="text-blue-500" />
            <h2 className="text-xl font-black text-white italic tracking-tighter uppercase">Keranjang Anda</h2>
          </div>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-2 hover:bg-white/5 rounded-full text-slate-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6 text-slate-500">
                <ShoppingBag size={40} />
              </div>
              <p className="text-slate-400 italic tracking-wide">Keranjang Anda masih kosong.</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 group">
                <div className="w-20 h-20 bg-white/5 rounded-xl flex-shrink-0 p-2 border border-white/5 group-hover:border-blue-500/20 transition-colors">
                  <Image 
                    src={item.image} 
                    alt={item.title} 
                    width={80} 
                    height={80} 
                    className="w-full h-full object-contain mix-blend-screen"
                  />
                </div>
                <div className="flex-grow min-w-0">
                  <h4 className="text-white font-bold text-sm truncate uppercase italic tracking-tighter mb-1">
                    {item.title}
                  </h4>
                  <div className="text-blue-500 font-black text-sm mb-3">
                    {formatRupiah(item.price)}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center bg-slate-800 rounded-lg overflow-hidden border border-white/5">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1.5 hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-3 text-white text-xs font-bold">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1.5 hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-500 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-white/5 bg-slate-800/20 space-y-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-slate-400 text-xs font-bold uppercase tracking-widest italic">Total Pembayaran</span>
              <span className="text-2xl font-black text-white italic tracking-tighter">
                {formatRupiah(totalPrice)}
              </span>
            </div>
            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-xl transition-all hover:scale-[1.02] active:scale-95 shadow-lg shadow-blue-600/20 uppercase tracking-widest text-sm italic">
              Checkout Sekarang
            </button>
          </div>
        )}
      </div>
    </>
  );
}
