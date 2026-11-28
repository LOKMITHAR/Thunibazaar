import { useState } from 'react';
import { CheckCircle2, Info, Lock, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import EmptyState from '../../components/common/EmptyState';
import WhatsAppButton from '../../components/common/WhatsAppButton';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatINR, generateOrderReference } from '../../utils/currency';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: 'Tamil Nadu',
  pinCode: '',
};

export default function CheckoutPage() {
  const { items, summary, clearCart } = useCart();
  const { showToast } = useToast();

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digitsPhone = form.phone.replace(/\D/g, '');
    if (digitsPhone.length !== 10) {
      next.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (!form.address.trim() || form.address.trim().length < 8) {
      next.address = 'Please enter your complete delivery address.';
    }
    if (!form.city.trim()) {
      next.city = 'City is required.';
    }
    if (!form.state.trim()) {
      next.state = 'State is required.';
    }
    if (!/^\d{6}$/.test(form.pinCode.trim())) {
      next.pinCode = 'Enter a valid 6-digit PIN code.';
    }
    return next;
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast('Please fix the highlighted fields before submitting.', 'error');
      return;
    }

    const orderRef = generateOrderReference();
    const snapshot = {
      orderRef,
      customer: { ...form },
      items: [...items],
      summary: { ...summary },
      placedAt: new Date().toLocaleString('en-IN'),
    };
    setConfirmedOrder(snapshot);
    clearCart();
    showToast(`Prototype order ${orderRef} simulated successfully!`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="tb-container py-12 sm:py-16">
        <div className="tb-card mx-auto max-w-2xl bg-bgSurface p-6 sm:p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-borderStrong bg-accentSoft text-accent">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <span className="tb-badge mt-4 bg-bgSecondary text-textPrimary">
            Prototype Checkout Confirmation
          </span>
          <h1 className="mt-3 font-display text-3xl font-bold">Order Simulated!</h1>
          <p className="mt-2 text-sm text-textSecondary">
            Thank you, <strong>{confirmedOrder.customer.fullName}</strong>. Your frontend-only
            prototype order has been recorded and your cart has been cleared. No real payment was
            processed.
          </p>

          <div className="mt-6 rounded-card border-[1.5px] border-borderStrong bg-bgPrimary p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-borderSubtle pb-3">
              <div>
                <p className="font-mono text-[11px] uppercase text-textSecondary">Order Reference</p>
                <p className="font-mono text-lg font-bold text-accent">{confirmedOrder.orderRef}</p>
              </div>
              <div className="text-right">
                <p className="font-mono text-[11px] uppercase text-textSecondary">Total Amount</p>
                <p className="font-display text-xl font-bold">
                  {formatINR(confirmedOrder.summary.total)}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-xs text-textSecondary">
              <p>
                <strong className="text-textPrimary">Deliver to:</strong>{' '}
                {confirmedOrder.customer.address}, {confirmedOrder.customer.city},{' '}
                {confirmedOrder.customer.state} - {confirmedOrder.customer.pinCode}
              </p>
              <p>
                <strong className="text-textPrimary">Contact:</strong>{' '}
                {confirmedOrder.customer.phone} • {confirmedOrder.customer.email}
              </p>
              <p>
                <strong className="text-textPrimary">Items ({confirmedOrder.summary.totalCount}):</strong>{' '}
                {confirmedOrder.items
                  .map((i) => `${i.name} (${i.size} × ${i.quantity})`)
                  .join(', ')}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton
              variant="accent"
              className="flex-1"
              label="Send Order Summary via WhatsApp"
              message={`Hi Thunibazaar! Prototype Order Ref: ${confirmedOrder.orderRef} | Items: ${confirmedOrder.items
                .map((i) => `${i.name} (${i.size}, ${i.colourName}) x${i.quantity}`)
                .join('; ')} | Total: ${formatINR(confirmedOrder.summary.total)}`}
            />
            <Link to="/shop" className="tb-btn-secondary flex-1">
              Back to Shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="tb-container py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Nothing to check out yet"
          description="Add a garment from the shop or custom studio before proceeding to checkout."
          actionLabel="Browse Shop"
          actionTo="/shop"
        />
      </div>
    );
  }

  return (
    <div className="py-8 sm:py-12">
      <div className="tb-container">
        <div className="border-b-[1.5px] border-borderStrong pb-6">
          <span className="tb-badge bg-accentSoft text-accent">Prototype Checkout</span>
          <h1 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Delivery &amp; Order</h1>
          <div className="mt-4 flex items-start gap-2.5 rounded-card border-[1.5px] border-borderStrong bg-bgSecondary px-4 py-3 text-xs text-textPrimary">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>
              <strong>Prototype Notice:</strong> This is a frontend demonstration checkout. Submitting
              validates your details, generates a sample order reference, and clears the local cart
              without charging any payment method.
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="tb-card space-y-5 p-6 lg:col-span-7">
            <h2 className="font-display text-xl font-bold">Customer &amp; Delivery Details</h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="mb-1.5 block text-xs font-semibold">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  placeholder="e.g. Aldo Einston"
                  className="tb-input"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs font-medium text-accent">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-semibold">
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="you@example.com"
                  className="tb-input"
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-accent">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold">
                  Phone Number (10 digits) *
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="9876543210"
                  className="tb-input"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs font-medium text-accent">{errors.phone}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="address" className="mb-1.5 block text-xs font-semibold">
                  Delivery Address *
                </label>
                <textarea
                  id="address"
                  rows={3}
                  value={form.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  placeholder="Door No, Street, Landmark"
                  className="tb-input"
                />
                {errors.address && (
                  <p className="mt-1 text-xs font-medium text-accent">{errors.address}</p>
                )}
              </div>

              <div>
                <label htmlFor="city" className="mb-1.5 block text-xs font-semibold">
                  City *
                </label>
                <input
                  id="city"
                  type="text"
                  value={form.city}
                  onChange={(e) => handleChange('city', e.target.value)}
                  placeholder="Tuticorin"
                  className="tb-input"
                />
                {errors.city && (
                  <p className="mt-1 text-xs font-medium text-accent">{errors.city}</p>
                )}
              </div>

              <div>
                <label htmlFor="state" className="mb-1.5 block text-xs font-semibold">
                  State *
                </label>
                <input
                  id="state"
                  type="text"
                  value={form.state}
                  onChange={(e) => handleChange('state', e.target.value)}
                  placeholder="Tamil Nadu"
                  className="tb-input"
                />
                {errors.state && (
                  <p className="mt-1 text-xs font-medium text-accent">{errors.state}</p>
                )}
              </div>

              <div>
                <label htmlFor="pinCode" className="mb-1.5 block text-xs font-semibold">
                  PIN Code (6 digits) *
                </label>
                <input
                  id="pinCode"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={form.pinCode}
                  onChange={(e) => handleChange('pinCode', e.target.value)}
                  placeholder="628001"
                  className="tb-input font-mono"
                />
                {errors.pinCode && (
                  <p className="mt-1 text-xs font-medium text-accent">{errors.pinCode}</p>
                )}
              </div>
            </div>

            <button type="submit" className="tb-btn-accent w-full py-3.5 text-sm">
              <Lock className="h-4 w-4" />
              <span>Place Simulated Order ({formatINR(summary.total)})</span>
            </button>
          </form>

          {/* Order Summary Sidebar */}
          <aside className="lg:col-span-5">
            <div className="tb-card sticky top-24 p-6">
              <h2 className="font-display text-xl font-bold">Order Summary</h2>
              <div className="mt-4 max-h-80 space-y-3 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="flex items-center gap-3 rounded-xl border border-borderSubtle bg-bgPrimary p-2.5"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-14 w-12 shrink-0 rounded-lg border border-borderStrong object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-xs font-bold">{item.name}</p>
                      <p className="font-mono text-[11px] text-textSecondary">
                        {item.size} • {item.colourName} • Qty {item.quantity}
                      </p>
                    </div>
                    <p className="font-mono text-xs font-bold">
                      {formatINR(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 space-y-2.5 border-t border-borderSubtle pt-4 text-sm">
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
                <div className="flex justify-between border-t border-borderSubtle pt-3 font-display text-lg font-bold">
                  <span>Total Amount</span>
                  <span>{formatINR(summary.total)}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
