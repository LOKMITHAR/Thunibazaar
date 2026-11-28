import { Check } from 'lucide-react';

export default function ColourSelector({ colours, selectedColour, onSelect, showLabel = true }) {
  return (
    <div>
      {showLabel && selectedColour && (
        <p className="mb-2 text-xs font-medium text-textSecondary">
          Colour: <span className="font-semibold text-textPrimary">{selectedColour.name}</span>
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2.5" role="radiogroup" aria-label="Select colour">
        {colours.map((colour) => {
          const isActive = selectedColour?.name === colour.name;
          const isLight = ['#F', '#E', '#D', '#C', '#B'].some((p) =>
            colour.hex.toUpperCase().startsWith(p)
          );
          return (
            <button
              key={colour.name}
              type="button"
              role="radio"
              aria-checked={isActive}
              aria-label={colour.name}
              title={colour.name}
              onClick={() => onSelect(colour)}
              className={`relative flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
                isActive ? 'scale-110 border-accent ring-2 ring-borderStrong ring-offset-2' : 'border-borderStrong hover:scale-105'
              }`}
              style={{ backgroundColor: colour.hex }}
            >
              {isActive && (
                <Check className={`h-4 w-4 ${isLight ? 'text-textPrimary' : 'text-white'}`} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
