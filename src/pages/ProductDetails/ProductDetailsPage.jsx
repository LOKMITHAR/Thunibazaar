import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Paintbrush,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import ColourSelector from '../../components/common/ColourSelector';
import EmptyState from '../../components/common/EmptyState';
import PriceDisplay from '../../components/common/PriceDisplay';
import QuantitySelector from '../../components/common/QuantitySelector';
import SizeSelector from '../../components/common/SizeSelector';
import WhatsAppButton from '../../components/common/WhatsAppButton';
import ProductGrid from '../../components/products/ProductGrid';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { PRODUCTS } from '../../data/products';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const product = PRODUCTS.find((item) => item.id === id);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColour, setSelectedColour] = useState(product?.colours[0] || null);
  const [selectedSize, setSelectedSize] = useState(
    product?.sizes.includes('M') ? 'M' : product?.sizes[0] || 'M'
  );
  const [quantity, setQuantity] = useState(1);

  const { addItem, openDrawer } = useCart();
  const { showToast } = useToast();

  useEffect(() => {
    if (!product) return;
    setActiveImageIdx(0);
    setSelectedColour(product.colours[0]);
    setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id, product]);

  if (!product) {
    return (
      <div className="tb-container py-16">
        <EmptyState
          title="Product not found"
          description="The garment you're looking for may have moved or is unavailable."
          actionLabel="Back to Shop"
          actionTo="/shop"
        />
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.featured)
  ).slice(0, 4);

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[activeImageIdx] || product.images[0],
      size: selectedSize,
      colourName: selectedColour.name,
      colourHex: selectedColour.hex,
      quantity,
      category: product.category,
      isCustom: false,
    });
    showToast(`Added ${quantity} × ${product.name} (${selectedSize}) to cart.`);
    openDrawer();
  };

  return (
    <div className="py-8 sm:py-12">
      <div className="tb-container">
        {/* Breadcrumb */}
        <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-textSecondary">
          <Link to="/shop" className="inline-flex items-center gap-1 font-semibold text-textPrimary hover:text-accent">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Shop</span>
          </Link>
          <span>/</span>
          <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:underline">
            {product.category}
          </Link>
          <span>/</span>
          <span className="truncate font-medium text-textPrimary">{product.name}</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Image Gallery */}
          <div className="lg:col-span-6">
            <div className="tb-card overflow-hidden bg-bgSecondary">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={product.images[activeImageIdx] || product.images[0]}
                  alt={`${product.name} view ${activeImageIdx + 1}`}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>

            {product.images.length > 1 && (
              <div className="mt-3 flex flex-wrap gap-3">
                {product.images.map((imgSrc, idx) => (
                  <button
                    key={`${product.id}-thumb-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`h-20 w-20 overflow-hidden rounded-xl border-2 bg-bgSecondary transition ${
                      activeImageIdx === idx
                        ? 'border-accent ring-2 ring-borderStrong'
                        : 'border-borderSubtle opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="lg:col-span-6">
            <span className="tb-badge bg-bgSecondary text-textPrimary">{product.category}</span>
            <h1 className="mt-3 font-display text-3xl font-bold sm:text-4xl">{product.name}</h1>

            <div className="mt-4 flex items-center gap-4">
              <PriceDisplay price={product.price} originalPrice={product.originalPrice} size="lg" />
              {product.originalPrice > product.price && (
                <span className="rounded-full bg-accentSoft px-2.5 py-1 font-mono text-xs font-bold text-accent">
                  Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-textSecondary sm:text-base">
              {product.description}
            </p>

            {/* Interactive Selectors */}
            <div className="mt-6 space-y-5 border-y border-borderSubtle py-6">
              <ColourSelector
                colours={product.colours}
                selectedColour={selectedColour}
                onSelect={(colour) => {
                  setSelectedColour(colour);
                  const colourIdx = product.colours.findIndex((c) => c.name === colour.name);
                  if (colourIdx >= 0 && product.images[colourIdx]) {
                    setActiveImageIdx(colourIdx);
                  }
                }}
              />

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-xs font-medium text-textSecondary">
                    Size: <span className="font-mono font-bold text-textPrimary">{selectedSize}</span>
                  </p>
                  <span className="font-mono text-[11px] text-textSecondary">Regular Indian Fit Chart</span>
                </div>
                <SizeSelector
                  sizes={product.sizes}
                  selectedSize={selectedSize}
                  onSelect={setSelectedSize}
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div>
                  <p className="mb-2 text-xs font-medium text-textSecondary">Quantity</p>
                  <QuantitySelector value={quantity} onChange={setQuantity} />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={handleAddToCart} className="tb-btn-primary flex-1 py-3.5">
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Cart</span>
              </button>
              <Link
                to={`/custom-design?garment=${product.studioCategory}`}
                className="tb-btn-accent flex-1 py-3.5"
              >
                <Paintbrush className="h-4 w-4" />
                <span>Customize This Product</span>
              </Link>
            </div>

            <div className="mt-3">
              <WhatsAppButton
                variant="secondary"
                className="w-full"
                label="Enquire on WhatsApp (Custom / Bulk)"
                message={`Hi Thunibazaar, I'm interested in ${product.name} (Size: ${selectedSize}, Colour: ${selectedColour?.name}).`}
              />
            </div>

            {/* Specifications */}
            <div className="tb-card mt-8 p-5">
              <h2 className="font-display text-base font-bold uppercase tracking-wide">
                Garment Specifications
              </h2>
              <dl className="mt-4 divide-y divide-borderSubtle text-sm">
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-textSecondary">Fabric</dt>
                  <dd className="text-right font-medium">{product.specs.fabric}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-textSecondary">Weight</dt>
                  <dd className="text-right font-mono font-semibold">{product.specs.gsm}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-textSecondary">Fit</dt>
                  <dd className="text-right font-medium">{product.specs.fit}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-textSecondary">Print Method</dt>
                  <dd className="text-right font-medium">{product.specs.printMethod}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-textSecondary">Wash Care</dt>
                  <dd className="text-right font-medium">{product.specs.care}</dd>
                </div>
              </dl>
            </div>

            <div className="mt-4 grid gap-3 text-xs text-textSecondary sm:grid-cols-3">
              <div className="flex items-center gap-2 rounded-btn border border-borderSubtle bg-bgSurface p-3">
                <Truck className="h-4 w-4 shrink-0 text-accent" />
                <span>Free delivery ₹1,499+</span>
              </div>
              <div className="flex items-center gap-2 rounded-btn border border-borderSubtle bg-bgSurface p-3">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                <span>Pre-shrunk cotton</span>
              </div>
              <div className="flex items-center gap-2 rounded-btn border border-borderSubtle bg-bgSurface p-3">
                <ShieldCheck className="h-4 w-4 shrink-0 text-accent" />
                <span>Tuticorin print QA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 border-t-[1.5px] border-borderStrong pt-12">
            <h2 className="font-display text-2xl font-bold sm:text-3xl">You Might Also Like</h2>
            <div className="mt-6">
              <ProductGrid products={relatedProducts} />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
