import Link from "next/link";
import { Zap, Github, Twitter, Instagram, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-white/5 pt-32 pb-16 overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full -z-10" />
      
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-20 mb-32">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 group mb-8">
              <div className="bg-blue-600 p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
                <Zap size={24} className="text-white fill-current" />
              </div>
              <span className="text-3xl font-black tracking-tighter text-white uppercase italic">VIBE<span className="text-blue-500">CORE</span></span>
            </Link>
            <p className="text-slate-500 text-lg font-light leading-relaxed mb-12 italic tracking-wide max-w-md">
              Masa depan bukan sekadar tujuan, itu adalah getaran. Bergabunglah dengan para elit yang mendefinisikan ritme digital berikutnya bersama VibeCore.
            </p>
            <div className="flex gap-6">
              {[Twitter, Github, Instagram, Mail].map((Icon, idx) => (
                <button key={idx} className="p-4 bg-white/5 border border-white/5 rounded-2xl text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-500 transition-all active:scale-95 shadow-lg hover:shadow-blue-600/20">
                  <Icon size={20} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-[10px] mb-10 italic">Ekosistem Inti</h4>
            <ul className="space-y-6 text-slate-500 text-sm font-bold uppercase tracking-widest italic">
              <li><Link href="/" className="hover:text-blue-500 transition-colors">Hub Neural</Link></li>
              <li><Link href="/" className="hover:text-blue-500 transition-colors">Perangkat Kuantum</Link></li>
              <li><Link href="/" className="hover:text-blue-500 transition-colors">Layar Aether</Link></li>
              <li><Link href="/" className="hover:text-blue-500 transition-colors">Audio Bio-Sinkron</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-[10px] mb-10 italic">Perusahaan</h4>
            <ul className="space-y-6 text-slate-500 text-sm font-bold uppercase tracking-widest italic">
              <li><Link href="/" className="hover:text-blue-500 transition-colors">Etika</Link></li>
              <li><Link href="/" className="hover:text-blue-500 transition-colors">Dampak Global</Link></li>
              <li><Link href="/" className="hover:text-blue-500 transition-colors">Sinkronisasi Mitra</Link></li>
              <li><Link href="/" className="hover:text-blue-500 transition-colors">Frekuensi Karier</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5 pt-16">
          <div className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] italic">
            © 2026 VibeCore Industries. Seluruh Hak Cipta Dilindungi Undang-Undang.
          </div>
          <div className="flex gap-12 text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] italic">
            <Link href="/" className="hover:text-blue-500">Protokol Privasi</Link>
            <Link href="/" className="hover:text-blue-500">Node Layanan</Link>
            <Link href="/" className="hover:text-blue-500">Matriks Cookie</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
