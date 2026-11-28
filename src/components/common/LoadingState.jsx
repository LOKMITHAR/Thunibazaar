export default function LoadingState({ message = 'Loading studio preview...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-3 rounded-card border-[1.5px] border-borderSubtle bg-bgSurface px-6 py-12 text-center"
    >
      <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-borderSubtle border-t-accent" />
      <p className="font-mono text-xs font-medium uppercase tracking-wider text-textSecondary">
        {message}
      </p>
    </div>
  );
}
