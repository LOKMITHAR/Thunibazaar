export default function SizeSelector({ sizes, selectedSize, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Select size">
      {sizes.map((size) => {
        const isActive = selectedSize === size;
        return (
          <button
            key={size}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onSelect(size)}
            className={`min-w-[44px] rounded-btn border-[1.5px] px-3.5 py-2 font-mono text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              isActive
                ? 'border-borderStrong bg-textPrimary text-bgPrimary shadow-[2px_2px_0px_#D94826]'
                : 'border-borderStrong bg-bgSurface text-textPrimary hover:bg-bgSecondary'
            }`}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}
