import { useEffect } from 'react';
import { Instagram, MapPin, MessageCircle, Paintbrush, ShoppingBag, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { BRAND_ASSETS } from '../../data/assets';
import { BUSINESS_INFO } from '../../data/products';

export default function MobileNavigation({ isOpen, onClose, links }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className="fixed inset-y-0 left-0 flex w-80 max-w-[85vw] flex-col border-r-2 border-borderStrong bg-bgPrimary">
        <div className="flex items-center justify-between border-b-[1.5px] border-borderStrong px-5 py-4">
          <Link to="/" onClick={onClose} className="flex items-center gap-2.5">
            <img
              src={BRAND_ASSETS.logoBw}
              alt="Thunibazaar"
              className="h-9 w-9 rounded-lg border border-borderStrong object-cover"
            />
            <div>
              <p className="font-display text-base font-bold leading-none">THUNIBAZAAR</p>
              <p className="mt-0.5 font-mono text-[10px] uppercase text-textSecondary">
                Tuticorin
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-btn border-[1.5px] border-borderStrong bg-bgSurface"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto p-4">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-btn border-[1.5px] px-4 py-3 text-sm font-semibold transition ${isActive
                  ? 'border-borderStrong bg-textPrimary text-bgPrimary'
                  : 'border-transparent bg-bgSurface text-textPrimary hover:border-borderStrong'
                }`
              }
            >
              <span>{link.label}</span>
              <span className="font-mono text-xs opacity-60">→</span>
            </NavLink>
          ))}

          <div className="pt-3">
            <Link
              to="/custom-design"
              onClick={onClose}
              className="tb-btn-accent w-full justify-center"
            >
              <Paintbrush className="h-4 w-4" />
              <span>Open Custom Studio</span>
            </Link>
            <Link
              to="/cart"
              onClick={onClose}
              className="tb-btn-secondary mt-2.5 w-full justify-center"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>View Cart</span>
            </Link>
          </div>
        </nav>

        <div className="border-t-[1.5px] border-borderStrong bg-bgSecondary p-4 text-xs text-textSecondary">
          <p className="flex items-center gap-1.5 font-medium text-textPrimary">
            <MapPin className="h-3.5 w-3.5 text-accent" />
            <span>{BUSINESS_INFO.location}</span>
          </p>
          <div className="mt-3 flex gap-2">
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-btn border-[1.5px] border-borderStrong bg-bgSurface py-2 font-semibold text-textPrimary"
            >
              <MessageCircle className="h-3.5 w-3.5 text-accent" />
              <span>WhatsApp</span>
            </a>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-btn border-[1.5px] border-borderStrong bg-bgSurface py-2 font-semibold text-textPrimary"
            >
              <Instagram className="h-3.5 w-3.5 text-accent" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
