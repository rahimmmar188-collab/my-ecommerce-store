"use client";
import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";
import QuickViewModal from "@/components/QuickViewModal";
import { Footer } from "@/components/Sections";
import { products, Product } from "@/lib/products";
import { useCartStore } from "@/store/cartStore";

const SORT_OPTIONS = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Best Rating", value: "rating" },
];

const CATEGORIES = [
  { value: "all", label: "All" },
  { value: "hoodies", label: "Hoodies" },
  { value: "sweatshirts", label: "Sweatshirts" },
  { value: "joggers", label: "Joggers" },
  { value: "shoes", label: "Shoes" },
  { value: "accessories", label: "Accessories" },
];
const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "One Size"];
const COLORS = ["Black", "White", "Grey", "Navy", "Orange", "Green", "Burgundy", "Camo", "Olive", "Beige"];

export default function ShopContent() {
  const searchParams = useSearchParams();
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [sort, setSort] = useState("newest");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "all");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 20000]);
  const [search] = useState(searchParams.get("q") || "");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const { isOpen: cartStoreOpen, closeCart } = useCartStore();
  const isCartOpen = cartOpen || cartStoreOpen;

  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) setSelectedCategory(cat);
    else if (!searchParams.get("filter")) setSelectedCategory("all");
  }, [searchParams]);

  const filterParam = searchParams.get("filter");

  const filtered = useMemo(() => {
    let list: Product[] = [...products];

    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.tags.some((t) => t.includes(q)) || p.category.includes(q)
      );
    }

    if (selectedCategory !== "all") {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (filterParam === "new") list = list.filter((p) => p.isNew);
    if (filterParam === "sale") list = list.filter((p) => p.originalPrice);
    if (filterParam === "featured") list = list.filter((p) => p.isFeatured);

    if (selectedSizes.length > 0) {
      list = list.filter((p) => selectedSizes.some((s) => p.sizes.includes(s)));
    }

    if (selectedColors.length > 0) {
      list = list.filter((p) =>
        selectedColors.some((c) => p.colors.some((pc) => pc.toLowerCase().includes(c.toLowerCase())))
      );
    }

    list = list.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "rating": list.sort((a, b) => b.rating - a.rating); break;
    }

    return list;
  }, [search, selectedCategory, selectedSizes, selectedColors, priceRange, sort, filterParam]);

  const toggleSize = (s: string) =>
    setSelectedSizes((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  const toggleColor = (c: string) =>
    setSelectedColors((prev) => prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]);

  const activeFilters = selectedSizes.length + selectedColors.length + (selectedCategory !== "all" ? 1 : 0);

  const getTitle = () => {
    if (filterParam === "new") return "New Arrivals";
    if (filterParam === "sale") return "Sale";
    if (filterParam === "featured") return "Best Sellers";
    if (selectedCategory !== "all") return CATEGORIES.find(c => c.value === selectedCategory)?.label || "Shop";
    return "Shop";
  };

  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar onAuthOpen={() => setAuthOpen(true)} onCartOpen={() => setCartOpen(true)} />

      {/* Header */}
      <div className="pt-24 pb-6 sm:pb-8 px-4 sm:px-6 border-b border-white/5">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display font-black text-2xl sm:text-4xl lg:text-6xl text-white mb-2">
            {getTitle()}
          </h1>
          <p className="text-white/40 font-display">{filtered.length} products</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-4 py-2 text-xs font-display font-bold uppercase tracking-widest whitespace-nowrap transition-all ${
                  selectedCategory === cat.value
                    ? "bg-accent-teal text-black"
                    : "border border-white/10 text-white/50 hover:border-accent-teal/50 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none bg-bg-elevated border border-white/10 px-4 py-2 pr-8 text-xs font-display uppercase tracking-widest text-white/70 focus:outline-none focus:border-accent-teal/50 cursor-pointer"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
            </div>

            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-display font-bold uppercase tracking-widest border transition-all ${
                filterOpen || activeFilters > 0
                  ? "border-accent-teal text-accent-teal"
                  : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"
              }`}
            >
              <SlidersHorizontal size={14} />
              Filters
              {activeFilters > 0 && (
                <span className="bg-accent-teal text-black text-[10px] font-black w-4 h-4 flex items-center justify-center rounded-full">
                  {activeFilters}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="flex gap-4 sm:gap-8">
          {/* Filter Sidebar */}
          <AnimatePresence>
            {filterOpen && (
              <motion.aside
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 260 }}
                exit={{ opacity: 0, width: 0 }}
                className="flex-shrink-0 overflow-hidden hidden lg:block"
              >
                <div className="w-64 space-y-8 pr-4">
                  <div>
                    <h3 className="text-xs font-display font-bold uppercase tracking-widest text-white/60 mb-3">Size</h3>
                    <div className="flex flex-wrap gap-2">
                      {SIZES.map((s) => (
                        <button
                          key={s}
                          onClick={() => toggleSize(s)}
                          className={`px-3 py-1.5 text-xs font-display uppercase tracking-widest transition-all ${
                            selectedSizes.includes(s)
                              ? "bg-accent-teal text-black"
                              : "border border-white/10 text-white/50 hover:border-white/30"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-display font-bold uppercase tracking-widest text-white/60 mb-3">Color</h3>
                    <div className="flex flex-col gap-2">
                      {COLORS.map((c) => (
                        <label key={c} className="flex items-center gap-2 cursor-pointer group" onClick={() => toggleColor(c)}>
                          <div
                            className={`w-4 h-4 border transition-all ${
                              selectedColors.includes(c) ? "border-accent-teal bg-accent-teal/30" : "border-white/20 group-hover:border-white/40"
                            }`}
                          />
                          <span className="text-xs font-display text-white/60 group-hover:text-white transition-colors">
                            {c}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xs font-display font-bold uppercase tracking-widest text-white/60 mb-3">
                      Price: PKR {priceRange[0].toLocaleString()} – PKR {priceRange[1].toLocaleString()}
                    </h3>
                    <input
                      type="range"
                      min={0}
                      max={20000}
                      step={500}
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="w-full accent-[#FF6A00]"
                    />
                  </div>

                  {activeFilters > 0 && (
                    <button
                      onClick={() => { setSelectedSizes([]); setSelectedColors([]); setSelectedCategory("all"); setPriceRange([0, 20000]); }}
                      className="flex items-center gap-2 text-xs font-display text-red-400 hover:text-red-300 transition-colors"
                    >
                      <X size={14} /> Clear All Filters
                    </button>
                  )}
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Mobile Filter Bottom Sheet */}
          <AnimatePresence>
            {filterOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 lg:hidden"
              >
                <div className="absolute inset-0 bg-black/70" onClick={() => setFilterOpen(false)} />
                <motion.div
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "100%" }}
                  transition={{ type: "tween", duration: 0.3 }}
                  className="absolute bottom-0 left-0 right-0 glass border-t border-white/10 rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-display font-black text-lg text-white uppercase tracking-widest">Filters</h3>
                    <button onClick={() => setFilterOpen(false)} className="w-10 h-10 flex items-center justify-center text-white/60 hover:text-white">
                      <X size={20} />
                    </button>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="text-xs font-display font-bold uppercase tracking-widest text-white/60 mb-3">Size</h4>
                      <div className="flex flex-wrap gap-2">
                        {SIZES.map((s) => (
                          <button
                            key={s}
                            onClick={() => toggleSize(s)}
                            className={`px-3 py-2 text-xs font-display uppercase tracking-widest transition-all ${
                              selectedSizes.includes(s)
                                ? "bg-accent-teal text-black"
                                : "border border-white/10 text-white/50"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-display font-bold uppercase tracking-widest text-white/60 mb-3">Color</h4>
                      <div className="flex flex-wrap gap-2">
                        {COLORS.map((c) => (
                          <button
                            key={c}
                            onClick={() => toggleColor(c)}
                            className={`px-3 py-2 text-xs font-display uppercase tracking-widest transition-all ${
                              selectedColors.includes(c)
                                ? "bg-accent-teal text-black"
                                : "border border-white/10 text-white/50"
                            }`}
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-display font-bold uppercase tracking-widest text-white/60 mb-3">
                        Price: PKR {priceRange[0].toLocaleString()} – PKR {priceRange[1].toLocaleString()}
                      </h4>
                      <input
                        type="range"
                        min={0}
                        max={20000}
                        step={500}
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                        className="w-full accent-[#FF6A00]"
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      {activeFilters > 0 && (
                        <button
                          onClick={() => { setSelectedSizes([]); setSelectedColors([]); setSelectedCategory("all"); setPriceRange([0, 20000]); }}
                          className="flex-1 btn-outline text-xs py-3 justify-center text-red-400 border-red-500/30"
                        >
                          Clear All
                        </button>
                      )}
                      <button
                        onClick={() => setFilterOpen(false)}
                        className="flex-1 btn-primary text-xs py-3 justify-center"
                      >
                        Show {filtered.length} Products
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Product Grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-24">
                <p className="font-display font-bold text-white/30 text-xl uppercase tracking-widest">No products found</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                {filtered.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={(p) => setQuickViewProduct(p)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => { setCartOpen(false); closeCart(); }} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
