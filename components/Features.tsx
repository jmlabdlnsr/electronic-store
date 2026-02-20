import { Shield, Zap, Globe, Cpu } from "lucide-react";

const features = [
  {
    icon: <Shield size={32} className="text-blue-500" />,
    title: "Tangguh & Elegan",
    description: "Dibangun dengan material premium yang biasa digunakan di industri dirgantara. Siap menghadapi tantangan waktu.",
  },
  {
    icon: <Zap size={32} className="text-blue-500" />,
    title: "Inovasi Terdepan",
    description: "Kami mendobrak batas setiap hari, menghadirkan teknologi tercanggih langsung ke tangan Anda tanpa kompromi.",
  },
  {
    icon: <Globe size={32} className="text-blue-500" />,
    title: "Visi Berkelanjutan",
    description: "Performa tinggi yang tetap ramah lingkungan. Kami berkomitmen pada masa depan yang lebih hijau.",
  },
  {
    icon: <Cpu size={32} className="text-blue-500" />,
    title: "Sistem Adaptif",
    description: "Kecerdasan buatan yang mempelajari ritme hidup Anda untuk memberikan performa paling optimal setiap saat.",
  }
];

export default function Features() {
  return (
    <section className="py-32 bg-slate-900 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24 max-w-2xl mx-auto">
          <div className="text-blue-500 text-xs font-black uppercase tracking-widest mb-6 animate-pulse">Eksklusivitas VibeCore</div>
          <h2 className="text-4xl md:text-5xl font-black text-white italic tracking-tighter uppercase leading-tight">
            Standar Baru Inovasi Digital.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="group p-10 bg-slate-800/40 border border-white/5 rounded-3xl hover:bg-slate-800 hover:border-blue-500/30 transition-all duration-500 hover:-translate-y-4 hover:shadow-2xl hover:shadow-blue-500/10"
            >
              <div className="mb-8 p-4 bg-slate-700/30 w-fit rounded-2xl group-hover:bg-blue-600/10 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-black text-white italic tracking-tighter uppercase mb-6">{feature.title}</h3>
              <p className="text-slate-400 font-light italic leading-relaxed text-sm tracking-wide">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
