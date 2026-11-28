import { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal, Tag, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import EmptyState from '../../components/common/EmptyState';
import SearchBar from '../../components/common/SearchBar';
import FilterSidebar from '../../components/products/FilterSidebar';
import ProductGrid from '../../components/products/ProductGrid';
import { PRODUCTS } from '../../data/products';

const ALL_CATEGORIES = ['T-Shirts', 'Hoodies', 'Crop Tops', 'Sweatshirts', 'Polos', 'Jerseys & Active'];
const MAX_CATALOG_PRICE = 2000;

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [selectedCategory, setSelectedCategory] = useState(
    ALL_CATEGORIES.includes(initialCategory) ? initialCategory : 'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('popular');
  const [maxPrice, setMaxPrice] = useState(MAX_CATALOG_PRICE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && ALL_CATEGORIES.includes(paramCat)) {
      setSelectedCategory(paramCat);
    } else if (!paramCat) {
      setSelectedCategory('All');
    }
  }, [searchParams]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setMaxPrice(MAX_CATALOG_PRICE);
    setSortBy('popular');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) return false;
      if (product.price > maxPrice) return false;
      if (q) {
        const hay = `${product.name} ${product.category} ${product.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    return [...list].sort((a, b) => b.popularity - a.popularity);
  }, [selectedCategory, searchQuery, maxPrice, sortBy]);

  return (
    <div className="py-8 sm:py-12">
      <div className="tb-container">
        {/* Header */}
        <div className="border-b-[1.5px] border-borderStrong pb-6">
          <span className="tb-badge bg-bgSecondary text-textPrimary">Catalogue</span>
          <div className="mt-3 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="font-display text-3xl font-bold sm:text-4xl">
                {selectedCategory === 'All' ? 'All Custom Apparel' : selectedCategory}
              </h1>
              <p className="mt-1.5 text-sm text-textSecondary">
                Ready-to-ship graphic drops &amp; heavyweight blanks ready for customisation.
              </p>
            </div>
            <p className="font-mono text-xs font-semibold text-textSecondary">
              Showing {filteredProducts.length} of {PRODUCTS.length} items
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <SearchBar value={searchQuery} onChange={setSearchQuery} className="flex-1" />
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((v) => !v)}
                className="tb-btn-secondary py-2.5 text-xs lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Filters</span>
              </button>
              <label className="sr-only" htmlFor="shop-sort">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="tb-input w-full cursor-pointer py-2.5 text-xs font-semibold sm:w-48"
              >
                <option value="popular">Sort: Popularity</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Quick Category Pills */}
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {['All', ...ALL_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`shrink-0 rounded-full border-[1.5px] px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedCategory === cat
                    ? 'border-borderStrong bg-textPrimary text-bgPrimary'
                    : 'border-borderStrong bg-bgSurface text-textPrimary hover:bg-bgSecondary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile collapsible filter drawer */}
        {mobileFiltersOpen && (
          <div className="mt-5 lg:hidden">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-xs font-semibold uppercase">Filter Options</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="inline-flex items-center gap-1 text-xs font-semibold"
              >
                <X className="h-3.5 w-3.5" /> Close
              </button>
            </div>
            <FilterSidebar
              categories={ALL_CATEGORIES}
              selectedCategory={selectedCategory}
              onSelectCategory={handleCategoryChange}
              maxPrice={maxPrice}
              priceLimit={MAX_CATALOG_PRICE}
              onChangeMaxPrice={setMaxPrice}
              onReset={resetFilters}
            />
          </div>
        )}

        {/* Main Grid + Desktop Sidebar */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24">
              <FilterSidebar
                categories={ALL_CATEGORIES}
                selectedCategory={selectedCategory}
                onSelectCategory={handleCategoryChange}
                maxPrice={maxPrice}
                priceLimit={MAX_CATALOG_PRICE}
                onChangeMaxPrice={setMaxPrice}
                onReset={resetFilters}
              />
            </div>
          </div>

          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <EmptyState
                icon={Tag}
                title="No garments match your filters"
                description="Try clearing your search term or widening the maximum price range."
                actionLabel="Reset All Filters"
                onAction={resetFilters}
              />
            ) : (
              <ProductGrid products={filteredProducts} columns="3" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
