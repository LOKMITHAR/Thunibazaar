import { Minus, Plus } from 'lucide-react';

export default function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
  compact = false,
}) {
  const buttonSize = compact ? 'h-8 w-8' : 'h-10 w-10';
  const textWidth = compact ? 'w-8 text-xs' : 'w-10 text-sm';

  return (
    <div className="inline-flex items-center overflow-hidden rounded-btn border-[1.5px] border-borderStrong bg-bgSurface">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className={`flex ${buttonSize} items-center justify-center border-r-[1.5px] border-borderStrong transition hover:bg-bgSecondary disabled:opacity-40`}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className={`text-center font-mono font-semibold ${textWidth}`}>{value}</span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className={`flex ${buttonSize} items-center justify-center border-l-[1.5px] border-borderStrong transition hover:bg-bgSecondary disabled:opacity-40`}
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
