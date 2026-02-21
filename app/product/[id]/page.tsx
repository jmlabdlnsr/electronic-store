import { getProductById, getElectronicsProducts } from "@/lib/api";
import ProductDetailView from "@/components/ProductDetailView";
import Link from "next/link";
import { Metadata } from "next";

// Implementasi SSG: Men-generate parameter rute secara statis saat build time
export async function generateStaticParams() {
  const products = await getElectronicsProducts();
  return products.map((product) => ({
    id: product.id.toString(),
  }));
}

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(id);
  return {
    title: `${product?.title || "Product"} | VibeCore`,
    description: product?.description || "Elite electronics by VibeCore",
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = await getProductById(id);
  const allProducts = await getElectronicsProducts();
  const recommendations = allProducts.filter(p => p.id.toString() !== id).slice(0, 3);

  if (!product) return (
    <div className="min-h-screen pt-40 container mx-auto px-6 text-center bg-slate-900">
      <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase mb-8">Node Tidak Ditemukan.</h2>
      <Link href="/" className="text-blue-500 font-bold uppercase tracking-widest text-sm hover:underline">Kembali ke Hub</Link>
    </div>
  );

  return (
    <div className="bg-slate-900 min-h-screen">
      <ProductDetailView product={product} recommendations={recommendations} />
    </div>
  );
}
