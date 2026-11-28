import { ArrowRight, Paintbrush, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import EmptyState from '../../components/common/EmptyState';
import QuantitySelector from '../../components/common/QuantitySelector';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatINR } from '../../utils/currency';

export default function CartPage() {
  const { items, summary, updateQuantity, removeItem, clearCart } = useCart();
  const { showToast } = useToast();

  return (
    <div className="py-8 sm:py-12">
      <div className="tb-container">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-[1.5px] border-borderStrong pb-6">
          <div>
            <span className="tb-badge bg-bgSecondary text-textPrimary">Shopping Bag</span>
            <h1 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              Your Cart ({summary.totalCount})
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={() => {
                clearCart();
                showToast('Cart cleared.', 'info');
              }}
              className="text-xs font-semibold text-textSecondary underline hover:text-accent"
            >
              Clear Entire Cart
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-10">
            <EmptyState
              icon={ShoppingBag}
              title="Your shopping cart is empty"
              description="Browse our ready-to-wear graphic drops or open the Custom Design Studio to create your own print."
              actionLabel="Continue Shopping"
              actionTo="/shop"
            />
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            {/* Cart Items List */}
            <div className="space-y-4 lg:col-span-8">
              {items.map((item) => (
                <article
                  key={item.cartItemId}
                  className="tb-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
                >
                  <div className="h-32 w-28 shrink-0 overflow-hidden rounded-xl border-[1.5px] border-borderStrong bg-bgSecondary">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h2 className="font-display text-lg font-bold">{item.name}</h2>
                          {item.isCustom && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-borderStrong bg-accentSoft px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-accent">
                              <Paintbrush className="h-3 w-3" />
                              Custom Print
                            </span>
                          )}
                        </div>
                        <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-textSecondary">
                          <span className="font-mono font-semibold text-textPrimary">
                            Size: {item.size}
                          </span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1.5">
                            <span
                              className="h-3 w-3 rounded-full border border-borderStrong"
                              style={{ backgroundColor: item.colourHex }}
                            />
                            {item.colourName}
                          </span>
                          <span>•</span>
                          <span>Unit: {formatINR(item.price)}</span>
                        </div>
                        {item.customSummary && (
                          <p className="mt-1.5 font-mono text-[11px] text-textSecondary">
                            {item.customSummary}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          removeItem(item.cartItemId);
                          showToast(`Removed ${item.name} from cart.`, 'info');
                        }}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-btn border border-borderSubtle p-2 text-textSecondary transition hover:border-borderStrong hover:bg-bgSecondary hover:text-accent"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-borderSubtle pt-3">
                      <QuantitySelector
                        value={item.quantity}
                        onChange={(qty) => updateQuantity(item.cartItemId, qty)}
                      />
                      <div className="text-right">
                        <p className="font-mono text-[11px] text-textSecondary">Item Subtotal</p>
                        <p className="font-display text-lg font-bold">
                          {formatINR(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4">
              <div className="tb-card sticky top-24 p-6">
                <h2 className="font-display text-xl font-bold">Order Summary</h2>
                <div className="mt-5 space-y-3 border-b border-borderSubtle pb-4 text-sm">
                  <div className="flex justify-between text-textSecondary">
                    <span>Subtotal ({summary.totalCount} items)</span>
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
                  {summary.remainingForFreeShipping > 0 && (
                    <p className="rounded-xl bg-bgSecondary px-3 py-2 text-xs text-textSecondary">
                      Add <strong>{formatINR(summary.remainingForFreeShipping)}</strong> more to
                      unlock free pan-India shipping.
                    </p>
                  )}
                </div>

                <div className="mt-4 flex items-baseline justify-between">
                  <span className="font-display text-base font-bold">Total</span>
                  <span className="font-display text-2xl font-bold">
                    {formatINR(summary.total)}
                  </span>
                </div>

                <div className="mt-6 space-y-3">
                  <Link to="/checkout" className="tb-btn-accent w-full py-3.5">
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link to="/shop" className="tb-btn-secondary w-full">
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
