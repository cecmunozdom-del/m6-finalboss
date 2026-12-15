// src/app/plantas/loading.js
export default function LoadingPlantas() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3].map((n) => (
        <div
          key={n}
          className="h-56 animate-pulse rounded-2xl border border-stone-200 bg-stone-200/60 p-6"
        />
      ))}
    </div>
  );
}