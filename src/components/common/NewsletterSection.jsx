import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setSubscribed(true);
    setEmail('');
    showToast('Joined the Thunibazaar Drop List (Prototype simulation).');
  };

  return (
    <section className="border-t-[1.5px] border-borderStrong bg-bgSecondary py-12 sm:py-16">
      <div className="tb-container">
        <div className="tb-card grid items-center gap-6 bg-bgSurface p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="tb-badge bg-accentSoft text-accent">Drop Alerts & Bulk Offers</span>
            <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
              Fresh Tuticorin print runs & custom blank restocks.
            </h2>
            <p className="mt-2 max-w-xl text-sm text-textSecondary">
              Get early access to limited graphic drops, college fest batch discounts, and new
              heavyweight blanks.
            </p>
          </div>
          <div className="lg:col-span-5">
            {subscribed ? (
              <div className="flex items-center gap-3 rounded-card border-[1.5px] border-borderStrong bg-bgPrimary px-4 py-3.5 text-sm font-medium">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" />
                <span>You&apos;re on the prototype drop list. Check WhatsApp for instant custom quotes.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for drop alerts"
                  className="tb-input flex-1"
                />
                <button type="submit" className="tb-btn-primary shrink-0">
                  <span>Join List</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
