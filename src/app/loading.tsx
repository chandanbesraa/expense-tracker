// app/loading.tsx (NO "use client" here)
export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black text-white">
      <div className="text-center space-y-2 animate-pulse">
        <h1 className="text-2xl font-bold tracking-widest text-purple-400">
          EXPENSE TRACKER
        </h1>
        <p className="text-sm text-gray-300">Loading page...</p>
      </div>
    </div>
  );
}
