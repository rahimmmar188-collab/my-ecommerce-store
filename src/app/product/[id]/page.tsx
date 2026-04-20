"use client";
import { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag, Heart, Star, Truck, Shield, RotateCcw, ChevronDown, ChevronUp, Ruler } from "lucide-react";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";
import SizeGuideModal from "@/components/SizeGuideModal";
import { Footer, CompleteTheLook } from "@/components/Sections";
import { getProductById, getFeaturedProducts, products } from "@/lib/products";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useRecentlyViewedStore } from "@/store/recentlyViewedStore";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [specsOpen, setSpecsOpen] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const addToCartRef = useRef<HTMLButtonElement>(null);
  const { addItem, isOpen: cartStoreOpen, closeCart } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const { addViewed, viewedIds } = useRecentlyViewedStore();

  // Track recently viewed
  useEffect(() => {
    if (id) addViewed(id);
  }, [id, addViewed]);

  // Sticky bar scroll listener
  useEffect(() => {
    const handleScroll = () => {
      if (addToCartRef.current) {
        const rect = addToCartRef.current.getBoundingClientRect();
        setShowStickyBar(rect.bottom < 0);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!product) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center text-center">
        <div>
          <p className="font-display text-white/40 text-xl mb-4">Product not found</p>
          <p className="text-white/30 text-sm mb-6">The product you&apos;re looking for doesn&apos;t exist or has been removed.</p>
          <Link href="/shop" className="btn-primary">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const images = product.images?.length ? product.images : ["/images/midnight-black.jpg"];
  const isWished = isInWishlist(product.id);
  const isCartOpen = cartOpen || cartStoreOpen;
  const related = getFeaturedProducts().filter((p) => p.id !== product.id).slice(0, 4);

  // Complete the Look suggestions
  const categoryMap: Record<string, string[]> = {
    hoodies: ["joggers", "accessories"],
    sweatshirts: ["joggers", "accessories"],
    joggers: ["hoodies", "accessories"],
    accessories: ["hoodies", "joggers"],
    shoes: ["hoodies", "joggers"],
  };
  const suggestedCategories = categoryMap[product.category] || ["hoodies", "joggers"];
  const lookSuggestions = suggestedCategories
    .map((cat) => {
      const items = products.filter((p) => p.category === cat && p.id !== product.id);
      const hash = product.id.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
      return items[hash % items.length];
    })
    .filter(Boolean)
    .map((p) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      category: p.category,
      image: p.images[0],
    }));

  // Recently viewed products (exclude current)
  const recentlyViewed = viewedIds
    .filter((vid) => vid !== product.id)
    .map((vid) => products.find((p) => p.id === vid))
    .filter(Boolean)
    .slice(0, 4) as typeof products;

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 1) {
      setSizeError(true);
      return;
    }
    if (!selectedColor && product.colors.length > 1) {
      alert("Please select a color");
      return;
    }
    const size = selectedSize || product.sizes[0];
    const color = selectedColor || product.colors[0];
    addItem(product, size, color, quantity);
    setCartOpen(true);
  };

  const showStockUrgency = product.stock <= 10;

  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar onAuthOpen={() => setAuthOpen(true)} onCartOpen={() => setCartOpen(true)} />

      <div className="pt-20 sm:pt-24 max-w-7xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-4 sm:mb-8 text-[10px] sm:text-xs font-display text-white/40 overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-white transition-colors">Shop</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category}`} className="hover:text-white transition-colors capitalize">{product.category}</Link>
          <span>/</span>
          <span className="text-white/70">{product.name}</span>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-12 mb-12 sm:mb-24">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden bg-bg-elevated">
              <Image
                src={images[activeImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
              {product.isNew && (
                <div className="absolute top-4 left-4">
                  <span className="badge-new">New</span>
                </div>
              )}
              {product.isLimited && (
                <div className={`absolute top-4 ${product.isNew ? "left-16" : "left-4"}`}>
                  <span className="bg-purple-500 text-white text-[10px] font-black uppercase tracking-widest px-2 py-0.5 font-display rounded">Limited</span>
                </div>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`relative w-20 h-20 overflow-hidden border-2 transition-all ${
                      activeImage === i ? "border-accent-teal" : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col"
          >
            {/* Category */}
            <span className="text-xs font-display uppercase tracking-widest text-accent-teal mb-3 capitalize">
              {product.category}
            </span>

            {/* Name */}
            <h1 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white mb-3 sm:mb-4">
              {product.name}
            </h1>

            {/* Rating — stars only, no fake counts */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < Math.round(product.rating) ? "text-accent-teal fill-current" : "text-white/20 fill-current"}
                  />
                ))}
              </div>
              <span className="text-sm text-white/50 font-display">{product.rating} / 5.0</span>
            </div>

            {/* Price — PKR only */}
            <div className="flex items-baseline gap-2 sm:gap-3 mb-2 flex-wrap">
              <span className="font-display font-black text-2xl sm:text-4xl text-white">PKR {product.price.toLocaleString()}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl line-through text-white/30 font-display">PKR {product.originalPrice.toLocaleString()}</span>
                  <span className="text-sm text-accent-green font-display font-bold">
                    Save PKR {(product.originalPrice - product.price).toLocaleString()}
                  </span>
                </>
              )}
            </div>
            <p className="text-xs text-white/30 font-display mb-8">
              Cash on Delivery available nationwide
            </p>

            {/* Description */}
            <p className="text-white/60 leading-relaxed mb-8 text-sm">{product.description}</p>

            {/* Color — only show if multiple */}
            {product.colors.length > 1 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-display uppercase tracking-widest text-white/60">Color</span>
                  {selectedColor && <span className="text-xs font-display text-accent-teal">{selectedColor}</span>}
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c}
                      onClick={() => setSelectedColor(c)}
                      className={`px-4 py-2 text-xs font-display font-bold uppercase tracking-widest border transition-all ${
                        selectedColor === c
                          ? "border-accent-teal text-accent-teal bg-accent-teal/10"
                          : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-display uppercase tracking-widest text-white/60">Size</span>
                <button
                  onClick={() => setSizeGuideOpen(true)}
                  className="flex items-center gap-1 text-xs font-display text-white/40 hover:text-accent-teal transition-colors"
                >
                  <Ruler size={12} /> Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => { setSelectedSize(s); setSizeError(false); }}
                    className={`px-4 py-2 text-xs font-display font-bold uppercase tracking-widest border transition-all ${
                      selectedSize === s
                        ? "border-accent-teal text-black bg-accent-teal"
                        : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {sizeError && (
                <p className="text-red-400 text-xs font-display mt-2">Please select a size first</p>
              )}
            </div>

            {/* Stock Urgency */}
            {showStockUrgency && (
              <p className="text-red-400 text-xs font-display font-bold mb-6 animate-pulse">
                🔥 Only {product.stock} left in stock — order soon!
              </p>
            )}

            {/* Quantity + Actions */}
            <div className="flex flex-wrap gap-3 mb-6 sm:mb-8">
              <div className="flex items-center border border-white/10">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-12 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                >
                  –
                </button>
                <span className="w-10 text-center font-display font-bold text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-12 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                >
                  +
                </button>
              </div>

              <button
                ref={addToCartRef}
                onClick={handleAddToCart}
                className="btn-primary flex-1 justify-center min-w-[200px]"
              >
                <ShoppingBag size={16} /> <span className="hidden sm:inline">Add to Cart — </span><span className="sm:hidden">Add — </span>PKR {(product.price * quantity).toLocaleString()}
              </button>

              <button
                onClick={() => toggleItem(product.id)}
                className={`w-12 h-12 border flex items-center justify-center transition-all ${
                  isWished
                    ? "border-accent-teal text-accent-teal bg-accent-teal/10"
                    : "border-white/10 text-white/50 hover:border-accent-teal/50 hover:text-accent-teal"
                }`}
              >
                <Heart size={16} fill={isWished ? "currentColor" : "none"} />
              </button>
            </div>

            {/* Specs accordion */}
            <div className="border-t border-white/10 pt-6">
              <button
                onClick={() => setSpecsOpen(!specsOpen)}
                className="w-full flex items-center justify-between text-xs font-display uppercase tracking-widest text-white/60 hover:text-white transition-colors"
              >
                Product Details
                {specsOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              </button>
              {specsOpen && (
                <ul className="mt-4 space-y-2">
                  {product.specs.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-white/50">
                      <div className="w-1 h-1 bg-accent-teal rounded-full flex-shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-white/10">
              {[
                { icon: Truck, text: "Ships in 3–5 Days" },
                { icon: Shield, text: "Cash on Delivery" },
                { icon: RotateCcw, text: "30-Day Returns" },
              ].map((b) => (
                <div key={b.text} className="flex flex-col items-center gap-2 text-center">
                  <b.icon size={18} className="text-accent-teal" />
                  <span className="text-[10px] font-display uppercase tracking-widest text-white/40">{b.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        <div className="border-t border-white/5 pt-16">
          <h2 className="font-display font-black text-2xl text-white mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>

        {/* Recently Viewed */}
        {recentlyViewed.length > 0 && (
          <div className="border-t border-white/5 pt-16 mt-16">
            <h2 className="font-display font-black text-2xl text-white mb-8">Recently Viewed</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {recentlyViewed.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}

        {/* Complete the Look */}
        <CompleteTheLook suggestions={lookSuggestions} />
      </div>

      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => { setCartOpen(false); closeCart(); }} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
      <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />

      {/* Sticky Add to Cart Bar */}
      <motion.div
        initial={false}
        animate={{ y: showStickyBar ? 0 : 100, opacity: showStickyBar ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-0 left-0 right-0 glass border-t border-white/10 p-3 z-40"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4 px-4 sm:px-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative w-10 h-10 flex-shrink-0 overflow-hidden">
              <Image src={images[0]} alt={product.name} fill className="object-cover" />
            </div>
            <div className="min-w-0">
              <p className="font-display font-bold text-sm text-white truncate">{product.name}</p>
              <p className="font-display font-black text-sm text-accent-teal">
                PKR {product.price.toLocaleString()}
              </p>
            </div>
          </div>
          <button onClick={handleAddToCart} className="btn-primary text-xs py-2.5 px-6 flex-shrink-0">
            <ShoppingBag size={14} /> Add to Cart
          </button>
        </div>
      </motion.div>
    </div>
  );
}
