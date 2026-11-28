import { ArrowUpRight, Paintbrush, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import PriceDisplay from '../common/PriceDisplay';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';

export default function ProductCard({ product }) {
  const { addItem, openDrawer } = useCart();
  const { showToast } = useToast();

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultColour = product.colours[0];
    const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: defaultSize,
      colourName: defaultColour.name,
      colourHex: defaultColour.hex,
      quantity: 1,
      category: product.category,
      isCustom: false,
    });
    showToast(`Added ${product.name} (${defaultSize}) to cart.`);
    openDrawer();
  };

  return (
    <article className="group tb-card flex flex-col overflow-hidden transition-transform duration-150 hover:-translate-y-0.5">
      <Link
        to={`/product/${product.id}`}
        className="relative block aspect-[4/5] overflow-hidden border-b-[1.5px] border-borderStrong bg-bgSecondary"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full border border-borderStrong bg-bgPrimary/95 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-textPrimary">
            {product.category}
          </span>
          {product.bestseller && (
            <span className="rounded-full border border-borderStrong bg-accent px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
              Best Seller
            </span>
          )}
        </div>
        <span
          aria-hidden="true"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-borderStrong bg-bgSurface opacity-0 transition-opacity group-hover:opacity-100"
        >
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="line-clamp-2 font-display text-base font-bold text-textPrimary transition-colors group-hover:text-accent">
              {product.name}
            </h3>
          </Link>

          <div className="mt-2 flex items-center justify-between gap-2">
            <PriceDisplay price={product.price} originalPrice={product.originalPrice} size="md" />
            <div className="flex items-center gap-1" aria-label="Available colours">
              {product.colours.slice(0, 4).map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="h-3.5 w-3.5 rounded-full border border-borderStrong"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-5 gap-2">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="tb-btn-primary col-span-4 px-3 py-2 text-xs"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Quick Add</span>
          </button>
          <Link
            to={`/custom-design?garment=${product.studioCategory}`}
            title="Customize in Studio"
            aria-label={`Customize ${product.category} in Studio`}
            className="tb-btn-secondary col-span-1 px-0 py-2"
          >
            <Paintbrush className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
