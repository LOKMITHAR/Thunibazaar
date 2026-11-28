import { formatINR } from '../../utils/currency';

export default function PriceDisplay({ price, originalPrice, size = 'md', className = '' }) {
  const sizeClasses = {
    sm: 'text-sm font-semibold',
    md: 'text-base font-bold',
    lg: 'text-2xl font-bold',
  };

  return (
    <div className={`inline-flex items-baseline gap-2 ${className}`}>
      <span className={`font-display text-textPrimary ${sizeClasses[size] || sizeClasses.md}`}>
        {formatINR(price)}
      </span>
      {originalPrice && originalPrice > price && (
        <span className="text-xs font-medium text-textSecondary line-through">
          {formatINR(originalPrice)}
        </span>
      )}
    </div>
  );
}
