import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatINR } from '../../utils/currency';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/shop?category=${encodeURIComponent(category.id)}`}
      className="group tb-card flex flex-col overflow-hidden transition-transform duration-150 hover:-translate-y-0.5"
    >
      <div className="relative aspect-[4/4] overflow-hidden border-b-[1.5px] border-borderStrong bg-bgSecondary">
        <img
          src={category.image}
          alt={category.label}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute bottom-3 left-3 rounded-full border border-borderStrong bg-bgPrimary/95 px-3 py-1 font-mono text-[11px] font-semibold text-textPrimary">
          From {formatINR(category.startingPrice)}
        </span>
      </div>
      <div className="flex flex-1 items-center justify-between gap-3 p-4">
        <div>
          <h3 className="font-display text-lg font-bold text-textPrimary">{category.label}</h3>
          <p className="mt-0.5 line-clamp-2 text-xs text-textSecondary">{category.tagline}</p>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-borderStrong bg-bgSurface transition-colors group-hover:bg-textPrimary group-hover:text-bgPrimary">
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
