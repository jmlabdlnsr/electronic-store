import Hero from "@/components/Hero";
import BrandStory from "@/components/BrandStory";
import Features from "@/components/Features";
import ProductGrid from "@/components/ProductGrid";
import { getElectronicsProducts } from "@/lib/api";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await getElectronicsProducts();

  return (
    <main className="min-h-screen bg-slate-900">
      <Hero />
      <BrandStory />
      <Features />
      <div className="pb-32">
        <div className="max-w-6xl mx-auto px-6 mb-20 flex flex-col md:flex-row md:items-center justify-between gap-10">
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
               <div className="w-12 h-[1px] bg-blue-600"></div>
               <span className="text-blue-500 text-[10px] font-black uppercase tracking-[0.4em] italic">Koleksi Terpilih</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter uppercase leading-[0.85]">
              Lengkapi Gaya <br /> <span className="text-slate-700">Hidup Digital Anda.</span>
            </h2>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6">
          <ProductGrid initialProducts={products} />
        </div>
      </div>
    </main>
  );
}
