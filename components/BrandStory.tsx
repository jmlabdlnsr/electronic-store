export default function BrandStory() {
  return (
    <section className="py-32 bg-slate-900 border-y border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        <div className="relative group">
          <div className="absolute -inset-4 bg-blue-600/10 rounded-2xl blur-2xl group-hover:bg-blue-600/20 transition-all duration-700 -z-10" />
          <div className="aspect-square bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-white/10 flex items-center justify-center p-12 shadow-2xl overflow-hidden group-hover:border-blue-500/30 transition-all duration-700">
             <div className="relative w-full h-full border-2 border-blue-500/20 rounded-full animate-[spin_10s_linear_infinite] flex items-center justify-center">
                <div className="w-1/2 h-1/2 border-2 border-blue-400/30 rounded-full animate-[spin_6s_linear_infinite_reverse]" />
             </div>
             <div className="absolute text-7xl font-black text-blue-500/20 italic tracking-tighter uppercase select-none group-hover:text-blue-500/40 transition-colors">VIBECORE</div>
          </div>
        </div>

        <div>
          <div className="text-blue-500 text-xs font-black uppercase tracking-widest mb-6">Filosofi VibeCore</div>
          <h2 className="text-4xl md:text-5xl font-black text-white italic tracking-tighter uppercase leading-tight mb-8">
            Teknologi yang <br /> Memahami Anda.
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-8 font-light italic">
            VibeCore lahir dari sebuah pertanyaan sederhana: Mengapa perangkat tercanggih harus terasa kaku dan membosankan? Kami percaya bahwa inovasi sejati tidak hanya soal kecepatan, tapi soal rasa.
          </p>
          <p className="text-slate-400 text-lg leading-relaxed mb-12 font-light italic">
            Setiap komponen yang kami ciptakan dirancang untuk menyelaraskan ambisi Anda dengan keajaiban digital masa depan. Kami tidak hanya merakit alat; kami membangun harmoni hidup baru.
          </p>
          <div className="grid grid-cols-2 gap-8 border-t border-white/5 pt-12">
            <div>
              <div className="text-3xl font-black text-white tracking-tighter mb-2 italic">100%</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Inovasi Terpadu</div>
            </div>
            <div>
              <div className="text-3xl font-black text-white tracking-tighter mb-2 italic">TANPA</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest font-bold">Kompromi Kualitas</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
