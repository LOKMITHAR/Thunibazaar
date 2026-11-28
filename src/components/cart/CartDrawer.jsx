import { useEffect } from 'react';
import { ArrowRight, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/currency';
import QuantitySelector from '../common/QuantitySelector';

export default function CartDrawer() {
  const { items, summary, isDrawerOpen, closeDrawer, updateQuantity, removeItem } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart drawer">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px]" onClick={closeDrawer} />

      <div className="fixed inset-y-0 right-0 flex w-full max-w-md flex-col border-l-2 border-borderStrong bg-bgPrimary">
        {/* Header */}
        <div className="flex items-center justify-between border-b-[1.5px] border-borderStrong bg-bgSurface px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5" />
            <h2 className="font-display text-lg font-bold">
              Your Cart ({summary.totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart drawer"
            className="flex h-9 w-9 items-center justify-center rounded-btn border-[1.5px] border-borderStrong bg-bgPrimary hover:bg-bgSecondary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Free shipping progress */}
        {summary.subtotal > 0 && (
          <div className="border-b border-borderSubtle bg-bgSecondary px-5 py-2.5 text-xs font-medium">
            {summary.remainingForFreeShipping > 0 ? (
              <span>
                Add <strong>{formatINR(summary.remainingForFreeShipping)}</strong> more for free
                pan-India shipping.
              </span>
            ) : (
              <span className="font-semibold text-accent">
                ✓ Unlocked Free Pan-India Shipping!
              </span>
            )}
          </div>
        )}

        {/* Items */}
        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border-[1.5px] border-borderStrong bg-bgSurface">
                <ShoppingBag className="h-6 w-6 text-textSecondary" />
              </div>
              <p className="font-display text-lg font-bold">Your cart is empty</p>
              <p className="mt-1 max-w-xs text-xs text-textSecondary">
                Explore ready-made graphic drops or design your own garment in the studio.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                <Link to="/shop" onClick={closeDrawer} className="tb-btn-primary text-xs">
                  Browse Shop
                </Link>
                <Link to="/custom-design" onClick={closeDrawer} className="tb-btn-accent text-xs">
                  Design Studio
                </Link>
              </div>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.cartItemId}
                className="tb-card flex gap-3.5 p-3"
              >
                <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-borderStrong bg-bgSecondary">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="line-clamp-1 font-display text-sm font-bold text-textPrimary">
                        {item.name}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-textSecondary">
                        <span className="font-mono font-semibold">Size: {item.size}</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1">
                          <span
                            className="inline-block h-2.5 w-2.5 rounded-full border border-borderStrong"
                            style={{ backgroundColor: item.colourHex }}
                          />
                          {item.colourName}
                        </span>
                        {item.isCustom && (
                          <span className="rounded-full bg-accentSoft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
                            Custom
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.cartItemId)}
                      aria-label={`Remove ${item.name}`}
                      className="rounded-md p-1 text-textSecondary hover:bg-bgSecondary hover:text-accent"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <QuantitySelector
                      compact
                      value={item.quantity}
                      onChange={(q) => updateQuantity(item.cartItemId, q)}
                    />
                    <span className="font-display text-sm font-bold">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer summary */}
        {items.length > 0 && (
          <div className="border-t-[1.5px] border-borderStrong bg-bgSurface p-5">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-textSecondary">
                <span>Subtotal</span>
                <span className="font-mono font-semibold text-textPrimary">
                  {formatINR(summary.subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-textSecondary">
                <span>Shipping</span>
                <span className="font-mono font-semibold text-textPrimary">
                  {summary.shipping === 0 ? 'FREE' : formatINR(summary.shipping)}
                </span>
              </div>
              <div className="flex justify-between border-t border-borderSubtle pt-2 font-display text-base font-bold">
                <span>Total</span>
                <span>{formatINR(summary.total)}</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <Link to="/cart" onClick={closeDrawer} className="tb-btn-secondary w-full text-xs">
                View Cart
              </Link>
              <Link to="/checkout" onClick={closeDrawer} className="tb-btn-accent w-full text-xs">
                <span>Checkout</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
