import Hero from "@/components/Hero";
import BrandStory from "@/components/BrandStory";
import Features from "@/components/Features";
import ProductGrid from "@/components/ProductGrid";
import { getElectronicsProducts } from "@/lib/api";

export default async function Home() {
  const products = await getElectronicsProducts();

  return (
    <>
      <Hero />
      <BrandStory />
      <Features />
      <div className="bg-slate-900 pb-32">
        <div className="container mx-auto px-6 mb-24">
          <div className="text-blue-500 text-xs font-black uppercase tracking-widest mb-6 animate-pulse">Ekosistem Kami</div>
          <h2 className="text-4xl md:text-5xl font-black text-white italic tracking-tighter uppercase leading-tight">
            Lengkapi Gaya Hidup <br /> Digital Anda.
          </h2>
        </div>
        <ProductGrid initialProducts={products} />
      </div>
    </>
  );
}
