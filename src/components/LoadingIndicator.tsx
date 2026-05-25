export function LoadingIndicator() {
  return (
    <div className="flex items-center gap-1.5 py-2">
      <span className="h-2 w-2 animate-pulse rounded-full bg-teal-300/80" />
      <span className="h-2 w-2 animate-pulse rounded-full bg-teal-300/60 [animation-delay:120ms]" />
      <span className="h-2 w-2 animate-pulse rounded-full bg-teal-300/40 [animation-delay:240ms]" />
    </div>
  );
}