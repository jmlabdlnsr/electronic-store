export default function Skeleton() {
  return (
    <div className="bg-slate-800/20 border border-white/5 rounded-3xl overflow-hidden animate-pulse">
      <div className="aspect-square bg-slate-700/20 flex items-center justify-center p-12">
        <div className="w-2/3 h-2/3 bg-slate-700/30 rounded-full shimmer" />
      </div>
      <div className="p-8">
        <div className="h-4 w-1/2 bg-slate-700/30 rounded-full mb-6 shimmer" />
        <div className="h-6 w-3/4 bg-slate-700/30 rounded-full mb-8 shimmer" />
        <div className="flex justify-between items-end">
          <div className="space-y-2">
            <div className="h-3 w-16 bg-slate-700/30 rounded-full shimmer" />
            <div className="h-8 w-24 bg-slate-700/30 rounded-full shimmer" />
          </div>
          <div className="h-12 w-32 bg-slate-700/30 rounded-2xl shimmer" />
        </div>
      </div>
    </div>
  );
}
