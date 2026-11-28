import { Instagram, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_ASSETS } from '../../data/assets';
import { BUSINESS_INFO } from '../../data/products';

export default function Footer() {
  return (
    <footer className="border-t-2 border-borderStrong bg-bgDark text-textInverse">
      <div className="tb-container py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <img
                src={BRAND_ASSETS.logoBw}
                alt="Thunibazaar emblem"
                className="h-12 w-12 rounded-xl border border-black/25 object-cover"
              />
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight text-black">
                  THUNIBAZAAR
                </h3>
                <p className="font-mono text-[11px] uppercase tracking-wider text-black/60">
                  Custom Apparel Studio • {BUSINESS_INFO.prototypeLabel}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-black/75">
              Custom-designed and printed T-shirts, hoodies, crop tops, and sweatshirts. Built for
              creators, college squads, and motorsport &amp; anime drops across India.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-btn border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-black transition hover:border-accent hover:bg-accent"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Studio</span>
              </a>
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-btn border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-black transition hover:border-white hover:bg-white hover:text-bgDark"
              >
                <Instagram className="h-4 w-4" />
                <span>{BUSINESS_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Shop links */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-black/55">
              Shop
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-black/80">
              <li>
                <Link to="/shop?category=T-Shirts" className="hover:text-black hover:underline">
                  T-Shirts
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Hoodies" className="hover:text-black hover:underline">
                  Hoodies
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Crop Tops" className="hover:text-black hover:underline">
                  Crop Tops
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Sweatshirts" className="hover:text-black hover:underline">
                  Sweatshirts
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-black hover:underline">
                  All Drops
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio & Info links */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-black/55">
              Custom Studio
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-black/80">
              <li>
                <Link to="/custom-design?garment=tshirt" className="hover:text-black hover:underline">
                  Design a T-Shirt
                </Link>
              </li>
              <li>
                <Link to="/custom-design?garment=hoodie" className="hover:text-black hover:underline">
                  Design a Hoodie
                </Link>
              </li>
              <li>
                <Link to="/custom-design?garment=croptop" className="hover:text-black hover:underline">
                  Design a Crop Top
                </Link>
              </li>
              <li>
                <Link to="/custom-design?garment=sweatshirt" className="hover:text-black hover:underline">
                  Design a Sweatshirt
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-black hover:underline">
                  Printing Services &amp; About
                </Link>
              </li>
            </ul>
          </div>

          {/* Business Details */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-black/55">
              Workshop &amp; Contact
            </h4>
            <div className="mt-4 space-y-3 text-sm text-black/80">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{BUSINESS_INFO.location}</span>
              </p>
              <p>
                <span className="text-black/55">Maintained by:</span>{' '}
                <span className="font-medium text-black">{BUSINESS_INFO.owner}</span>
              </p>
              <p>
                <span className="text-black/55">WhatsApp:</span>{' '}
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-black underline decoration-accent underline-offset-4"
                >
                  {BUSINESS_INFO.whatsappDisplay}
                </a>
              </p>
              <div className="inline-flex items-center gap-2 rounded-btn border border-white/15 bg-white/5 px-3 py-2 text-xs text-black/75">
                <ShieldCheck className="h-4 w-4 shrink-0 text-accent" />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-6 text-xs text-black/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.brand}. Maintained by {BUSINESS_INFO.owner}.</p>
          <p className="font-mono">Tuticorin, Tamil Nadu • Prototype 1</p>
        </div>
      </div>
    </footer>
  );
}
