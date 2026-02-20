import Skeleton from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-slate-900 pt-40 pb-32">
      <div className="container mx-auto px-6">
        <div className="h-4 w-32 bg-slate-800 rounded-full mb-12 animate-pulse" />
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-40">
          <div className="aspect-square bg-slate-800 rounded-3xl animate-pulse" />
          <div className="space-y-8">
            <div className="h-4 w-24 bg-slate-800 rounded-full animate-pulse" />
            <div className="h-16 w-3/4 bg-slate-800 rounded-2xl animate-pulse" />
            <div className="h-4 w-full bg-slate-800 rounded-full animate-pulse" />
            <div className="h-4 w-5/6 bg-slate-800 rounded-full animate-pulse" />
            <div className="h-20 w-full bg-slate-800 rounded-2xl animate-pulse" />
            <div className="flex justify-between">
               <div className="h-12 w-32 bg-slate-800 rounded-xl animate-pulse" />
               <div className="h-12 w-40 bg-slate-800 rounded-xl animate-pulse" />
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
