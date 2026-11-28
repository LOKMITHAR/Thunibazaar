import { RotateCcw } from 'lucide-react';
import { formatINR } from '../../utils/currency';

export default function FilterSidebar({
  categories,
  selectedCategory,
  onSelectCategory,
  maxPrice,
  priceLimit,
  onChangeMaxPrice,
  onReset,
}) {
  return (
    <aside className="tb-card space-y-6 p-5" aria-label="Product filters">
      <div className="flex items-center justify-between border-b border-borderSubtle pb-3">
        <h2 className="font-display text-base font-bold uppercase tracking-wide">Filters</h2>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-accent hover:underline"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-textSecondary">
          Category
        </h3>
        <div className="flex flex-wrap gap-2 lg:flex-col">
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className={`rounded-btn border-[1.5px] px-3.5 py-2 text-left text-xs font-semibold transition ${
              selectedCategory === 'All'
                ? 'border-borderStrong bg-textPrimary text-bgPrimary'
                : 'border-borderSubtle bg-bgPrimary text-textPrimary hover:border-borderStrong'
            }`}
          >
            All Categories
          </button>
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`rounded-btn border-[1.5px] px-3.5 py-2 text-left text-xs font-semibold transition ${
                  isActive
                    ? 'border-borderStrong bg-textPrimary text-bgPrimary'
                    : 'border-borderSubtle bg-bgPrimary text-textPrimary hover:border-borderStrong'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Filter */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-textSecondary">
            Max Price
          </h3>
          <span className="font-mono text-xs font-bold text-textPrimary">
            {formatINR(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={500}
          max={priceLimit}
          step={50}
          value={maxPrice}
          onChange={(e) => onChangeMaxPrice(Number(e.target.value))}
          aria-label="Filter by maximum price"
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-bgSecondary accent-accent"
        />
        <div className="mt-1.5 flex justify-between font-mono text-[11px] text-textSecondary">
          <span>{formatINR(500)}</span>
          <span>{formatINR(priceLimit)}</span>
        </div>
      </div>
    </aside>
  );
}
