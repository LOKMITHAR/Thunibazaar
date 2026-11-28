import { useState } from 'react';
import { Menu, Paintbrush, ShoppingBag } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { BRAND_ASSETS } from '../../data/assets';
import { useCart } from '../../context/CartContext';
import MobileNavigation from './MobileNavigation';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/custom-design', label: 'Custom Studio' },
  { to: '/about', label: 'About & Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { summary, openDrawer } = useCart();

  return (
    <>
      <header className="sticky top-0 z-40 border-b-[1.5px] border-borderStrong bg-bgPrimary/95 backdrop-blur-sm">
        <div className="tb-container flex h-16 items-center justify-between gap-4 sm:h-[72px]">
          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-btn border-[1.5px] border-borderStrong bg-bgSurface text-textPrimary transition hover:bg-bgSecondary lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            aria-label="Thunibazaar Home"
          >
            <img
              src={BRAND_ASSETS.logoWordmark}
              alt="Thunibazaar Logo"
              className="h-10 w-auto object-contain sm:h-12"
            />
            <span className="hidden rounded-full border border-borderStrong bg-bgSecondary px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-textSecondary xl:inline-block">
              Prototype 1
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-btn px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-textPrimary text-bgPrimary'
                      : 'text-textPrimary hover:bg-bgSecondary'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/custom-design"
              className="hidden items-center gap-1.5 rounded-btn border-[1.5px] border-borderStrong bg-accent px-3.5 py-2 text-xs font-semibold text-white shadow-[2px_2px_0px_#111111] transition hover:bg-accentHover sm:inline-flex"
            >
              <Paintbrush className="h-3.5 w-3.5" />
              <span>Design Studio</span>
            </Link>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping cart, ${summary.totalCount} items`}
              className="relative inline-flex h-10 items-center gap-2 rounded-btn border-[1.5px] border-borderStrong bg-bgSurface px-3 text-sm font-semibold text-textPrimary shadow-[2px_2px_0px_#111111] transition hover:bg-bgSecondary sm:px-3.5"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-textPrimary px-1.5 font-mono text-[11px] font-bold text-bgPrimary">
                {summary.totalCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={NAV_LINKS}
      />
    </>
  );
}
