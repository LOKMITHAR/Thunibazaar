import {
  ArrowRight,
  Award,
  Check,
  Instagram,
  Layers,
  MapPin,
  Paintbrush,
  Printer,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import CategoryCard from '../../components/products/CategoryCard';
import ProductGrid from '../../components/products/ProductGrid';
import NewsletterSection from '../../components/common/NewsletterSection';
import WhatsAppButton from '../../components/common/WhatsAppButton';
import { GARMENT_ASSETS, INSTAGRAM_GALLERY } from '../../data/assets';
import {
  BUSINESS_INFO,
  CATEGORIES,
  EXTRA_CATEGORIES,
  PRODUCTS,
  TESTIMONIALS,
} from '../../data/products';

const PRINTING_SERVICES = [
  {
    title: 'High-Density DTF Prints',
    desc: 'Photo-grade vibrant artwork with zero cracking, ideal for anime murals, racing specs, and full-colour illustrations.',
    tag: '1+ Piece Min.',
  },
  {
    title: 'Screen & Puff Printing',
    desc: 'Tactile raised ink and vintage matte finishes built for college fest drops, streetwear labels, and bulk runs.',
    tag: 'Bulk Friendly',
  },
  {
    title: 'Sublimation Team Kits',
    desc: 'Edge-to-edge breathable dry-fit jerseys with custom squad names, numbers, and sponsor crests.',
    tag: 'Sports & Clubs',
  },
  {
    title: 'Precision Embroidery',
    desc: 'Clean left-chest monograms on heavyweight piqué polos and brushed hoodies for startups and teams.',
    tag: 'Polos & Hoodies',
  },
];

const BRAND_BENEFITS = [
  {
    icon: Layers,
    title: 'Heavyweight 180–380 GSM Blanks',
    text: 'Super-combed bio-washed cotton tees and plush brushed fleece hoodies tested for Indian coastal humidity.',
  },
  {
    icon: Paintbrush,
    title: 'Live Interactive Studio',
    text: 'Upload your PNG/JPG artwork, add typography, toggle front & back views, and export your preview instantly.',
  },
  {
    icon: Truck,
    title: 'Pan-India Dispatch from Tuticorin',
    text: 'Tracked courier shipping across Tamil Nadu and all major Indian cities. Free shipping above ₹1,499.',
  },
  {
    icon: ShieldCheck,
    title: 'Direct Creator Support',
    text: 'Chat directly with Aldo Einston on WhatsApp for sizing help, mockups, or bulk batch pricing.',
  },
];

export default function HomePage() {
  const bestSellers = PRODUCTS.filter((p) => p.bestseller).slice(0, 4);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="border-b-[1.5px] border-borderStrong bg-bgPrimary py-10 sm:py-16 lg:py-20">
        <div className="tb-container grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-borderStrong bg-bgSurface px-3.5 py-1.5 text-xs font-semibold">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              <span>Crafted &amp; Printed in {BUSINESS_INFO.location}</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-textPrimary sm:text-5xl lg:text-6xl">
              Custom Apparel Built Around{' '}
              <span className="inline-block rounded-xl border-2 border-borderStrong bg-accentSoft px-2.5 py-0.5 text-accent">
                Your Artwork.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-textSecondary sm:text-lg">
              Shop curated streetwear drops or open the Thunibazaar Custom Studio to print your own
              designs on heavyweight T-shirts, hoodies, crop tops, and sweatshirts.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link to="/shop" className="tb-btn-primary px-6 py-3.5 text-sm sm:text-base">
                <span>Shop Now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/custom-design" className="tb-btn-accent px-6 py-3.5 text-sm sm:text-base">
                <Paintbrush className="h-4 w-4" />
                <span>Design Your Own</span>
              </Link>
            </div>

            <div className="mt-8 grid max-w-lg grid-cols-3 gap-3 border-t border-borderSubtle pt-6">
              <div>
                <p className="font-display text-xl font-bold sm:text-2xl">240–380</p>
                <p className="font-mono text-[11px] uppercase text-textSecondary">GSM Blanks</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold sm:text-2xl">4 Blanks</p>
                <p className="font-mono text-[11px] uppercase text-textSecondary">Live Editor</p>
              </div>
              <div>
                <p className="font-display text-xl font-bold sm:text-2xl">1 pc+</p>
                <p className="font-mono text-[11px] uppercase text-textSecondary">No Minimums</p>
              </div>
            </div>
          </div>

          {/* Hero Garment Visual Grid */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
              <div className="tb-card overflow-hidden bg-bgSecondary">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={GARMENT_ASSETS.tshirt.tshirt1.front}
                    alt="Custom anime acid wash T-shirt"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex items-center justify-between border-t-[1.5px] border-borderStrong bg-bgSurface px-3 py-2 text-xs font-semibold">
                  <span>Oversized Tees</span>
                  <span className="font-mono text-accent">₹699+</span>
                </div>
              </div>

              <div className="tb-card mt-5 overflow-hidden bg-bgSecondary sm:mt-8">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={GARMENT_ASSETS.hoodie.hoodie3.back}
                    alt="Custom printed streetwear hoodie"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex items-center justify-between border-t-[1.5px] border-borderStrong bg-bgSurface px-3 py-2 text-xs font-semibold">
                  <span>380 GSM Hoodies</span>
                  <span className="font-mono text-accent">₹1,399+</span>
                </div>
              </div>

              <div className="tb-card overflow-hidden bg-bgSecondary">
                <div className="aspect-[4/4] overflow-hidden">
                  <img
                    src={GARMENT_ASSETS.croptop.croptop2.front}
                    alt="Custom lavender graphic crop top"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="flex items-center justify-between border-t-[1.5px] border-borderStrong bg-bgSurface px-3 py-2 text-xs font-semibold">
                  <span>Crop Tops</span>
                  <span className="font-mono text-accent">₹599+</span>
                </div>
              </div>

              <div className="tb-card mt-4 overflow-hidden bg-bgSecondary">
                <div className="aspect-[4/4] overflow-hidden">
                  <img
                    src={GARMENT_ASSETS.sweatshirt.swsh2.back}
                    alt="Custom motorsport blueprint sweatshirt"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="flex items-center justify-between border-t-[1.5px] border-borderStrong bg-bgSurface px-3 py-2 text-xs font-semibold">
                  <span>Sweatshirts</span>
                  <span className="font-mono text-accent">₹1,199+</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED PRODUCT CATEGORIES */}
      <section className="py-14 sm:py-16">
        <div className="tb-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="tb-badge bg-bgSecondary text-textPrimary">Core Silhouettes</span>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                Shop by Garment Category
              </h2>
            </div>
            <Link to="/shop" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline">
              <span>Explore full catalogue</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>

          {/* Extra collections strip (Polos & Jerseys/Gymwear) */}
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {EXTRA_CATEGORIES.map((extra) => (
              <Link
                key={extra.id}
                to={`/shop?category=${encodeURIComponent(extra.id)}`}
                className="group tb-card flex items-center gap-4 p-4 transition hover:bg-bgSurface"
              >
                <img
                  src={extra.image}
                  alt={extra.label}
                  className="h-20 w-20 shrink-0 rounded-xl border border-borderStrong object-cover"
                />
                <div className="flex-1">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent">
                    Team &amp; Active Line
                  </span>
                  <h3 className="font-display text-lg font-bold">{extra.label}</h3>
                  <p className="text-xs text-textSecondary">{extra.tagline}</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-textSecondary transition-transform group-hover:translate-x-1 group-hover:text-textPrimary" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CUSTOMIZATION PROMO SECTION */}
      <section className="border-y-[1.5px] border-borderStrong bg-bgDark py-14 text-textInverse sm:py-16">
        <div className="tb-container grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-accentSoft">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span>Interactive Konva Studio</span>
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold text-black sm:text-4xl">
              Your graphic, our blank. Preview it live before you order.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-black/75 sm:text-base">
              Pick a T-shirt, Hoodie, Crop Top, or Sweatshirt. Upload your logo or illustration, add
              custom lettering, flip between front and back views, and export a high-res preview.
            </p>
            <ul className="mt-6 grid gap-2.5 text-sm text-black/85 sm:grid-cols-2">
              {[
                'Drag, resize & rotate artwork freely',
                'Upload PNG, JPG & JPEG graphics',
                'Layer ordering, duplicate, undo & redo',
                'Export preview or add straight to cart',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-black">
                    <Check className="h-3 w-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/custom-design" className="tb-btn-accent">
                <Paintbrush className="h-4 w-4" />
                <span>Launch Custom Studio</span>
              </Link>
              <Link
                to="/custom-design?garment=hoodie"
                className="inline-flex items-center justify-center gap-2 rounded-btn border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <span>Try Hoodie Mockup</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            <Link
              to="/custom-design?garment=tshirt"
              className="group overflow-hidden rounded-card border border-white/20 bg-white/5 p-3 transition hover:border-accent"
            >
              <img
                src={GARMENT_ASSETS.tshirt.tshirt3.front}
                alt="Customize T-Shirt"
                className="aspect-square w-full rounded-xl object-cover"
              />
              <p className="mt-2.5 flex items-center justify-between font-display text-sm font-bold text-white">
                <span>T-Shirt Studio</span>
                <ArrowRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1" />
              </p>
            </Link>
            <Link
              to="/custom-design?garment=sweatshirt"
              className="group overflow-hidden rounded-card border border-white/20 bg-white/5 p-3 transition hover:border-accent"
            >
              <img
                src={GARMENT_ASSETS.sweatshirt.swsh2.front}
                alt="Customize Sweatshirt"
                className="aspect-square w-full rounded-xl object-cover"
              />
              <p className="mt-2.5 flex items-center justify-between font-display text-sm font-bold text-white">
                <span>Sweatshirt Studio</span>
                <ArrowRight className="h-4 w-4 text-accent transition-transform group-hover:translate-x-1" />
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. BEST-SELLING PRODUCTS */}
      <section className="py-14 sm:py-16">
        <div className="tb-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="tb-badge bg-accentSoft text-accent">Most Ordered</span>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                Best-Selling Drops
              </h2>
            </div>
            <Link to="/shop" className="tb-btn-secondary text-xs">
              View All {PRODUCTS.length} Products
            </Link>
          </div>
          <div className="mt-8">
            <ProductGrid products={bestSellers} />
          </div>
        </div>
      </section>

      {/* 5. PRINTING SERVICES INTRODUCTION */}
      <section className="border-t-[1.5px] border-borderStrong bg-bgSecondary py-14 sm:py-16">
        <div className="tb-container">
          <div className="max-w-2xl">
            <span className="tb-badge bg-bgSurface text-textPrimary">
              <Printer className="h-3.5 w-3.5 text-accent" />
              <span>Print House Capabilities</span>
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
              From single custom pieces to 500-piece campus &amp; club batches.
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRINTING_SERVICES.map((service) => (
              <div key={service.title} className="tb-card flex flex-col justify-between p-5">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                    {service.tag}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold">{service.title}</h3>
                  <p className="mt-2 text-sm text-textSecondary">{service.desc}</p>
                </div>
                <Link
                  to="/about"
                  className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-textPrimary hover:text-accent"
                >
                  <span>Enquire for rates</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BRAND BENEFITS */}
      <section className="py-14 sm:py-16">
        <div className="tb-container">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BRAND_BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="tb-card-subtle p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border-[1.5px] border-borderStrong bg-bgSecondary">
                    <Icon className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold">{benefit.title}</h3>
                  <p className="mt-1.5 text-sm text-textSecondary">{benefit.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. CUSTOMER TESTIMONIALS */}
      <section className="border-y-[1.5px] border-borderStrong bg-bgSurface py-14 sm:py-16">
        <div className="tb-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="tb-badge bg-bgSecondary text-textPrimary">
                <Award className="h-3.5 w-3.5 text-accent" />
                <span>Verified Print Runs (Sample)</span>
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                Loved by Creators &amp; Squads
              </h2>
            </div>
            <WhatsAppButton label="Get Bulk Quote" variant="secondary" />
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <blockquote key={item.id} className="tb-card flex flex-col justify-between bg-bgPrimary p-6">
                <p className="text-sm leading-relaxed text-textPrimary">&ldquo;{item.quote}&rdquo;</p>
                <footer className="mt-5 border-t border-borderSubtle pt-4">
                  <p className="font-display text-sm font-bold">{item.name}</p>
                  <p className="font-mono text-[11px] text-textSecondary">
                    {item.location} • {item.item}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 8. INSTAGRAM GALLERY */}
      <section className="py-14 sm:py-16">
        <div className="tb-container">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="tb-badge bg-bgSecondary text-textPrimary">
                <Instagram className="h-3.5 w-3.5 text-accent" />
                <span>{BUSINESS_INFO.instagramHandle}</span>
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                Fresh Off the Heat Press
              </h2>
            </div>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tb-btn-secondary text-xs"
            >
              <Instagram className="h-4 w-4" />
              <span>Follow on Instagram</span>
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {INSTAGRAM_GALLERY.map((post) => (
              <a
                key={post.id}
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-card border-[1.5px] border-borderStrong bg-bgSecondary"
              >
                <img
                  src={post.src}
                  alt={post.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/35 opacity-0 transition-opacity group-hover:opacity-100">
                  <Instagram className="h-6 w-6 text-white" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 9. NEWSLETTER */}
      <NewsletterSection />
    </div>
  );
}
