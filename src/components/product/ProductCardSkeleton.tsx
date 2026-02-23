export default function ProductCardSkeleton() {
  return (
    <div
      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100
      dark:border-slate-800 overflow-hidden animate-pulse"
    >
      <div className="aspect-square bg-slate-200 dark:bg-slate-800" />
      <div className="p-3 space-y-2">
        <div className="h-3 w-16 bg-slate-200 dark:bg-slate-700 rounded" />
        <div className="h-4 w-full bg-slate-200 dark:bg-slate-700 rounded" />
        <div className="h-4 w-3/4 bg-slate-200 dark:bg-slate-700 rounded" />
        <div className="h-3 w-24 bg-slate-200 dark:bg-slate-700 rounded" />
        <div className="flex justify-between items-center pt-1">
          <div className="h-5 w-14 bg-slate-200 dark:bg-slate-700 rounded" />
          <div className="h-8 w-24 bg-slate-200 dark:bg-slate-700 rounded-xl" />
        </div>
      </div>
    </div>
  );
}
