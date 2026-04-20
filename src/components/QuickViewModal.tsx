"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/lib/products";
import { useCartStore } from "@/store/cartStore";

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export default function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState("");
  const [sizeError, setSizeError] = useState(false);
  const { addItem } = useCartStore();

  // Reset size selection when product changes
  useEffect(() => {
    setSelectedSize("");
    setSizeError(false);
  }, [product?.id]);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const handleAddToCart = () => {
    if (!product) return;
    if (!selectedSize && product.sizes.length > 1) {
      setSizeError(true);
      return;
    }
    addItem(product, selectedSize || product.sizes[0], product.colors[0] || "Default");
    onClose();
  };

  return (
    <AnimatePresence>
      {product && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-[60] backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full sm:max-w-3xl glass border border-white/10 shadow-2xl overflow-hidden max-h-[100vh] sm:max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-t-none">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/50 flex items-center justify-center text-white/60 hover:text-white hover:bg-black/80 transition-colors"
              >
                <X size={16} />
              </button>

              <div className="grid sm:grid-cols-2 gap-0">
                {/* Image */}
                <div className="relative aspect-square sm:aspect-square bg-bg-elevated max-h-[40vh] sm:max-h-none">
                  <Image
                    src={product.images?.[0] || "/images/midnight-black.jpg"}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                  {product.isNew && (
                    <span className="absolute top-3 left-3 badge-new">New</span>
                  )}
                  {product.isLimited && (
                    <span className="absolute top-3 left-3 bg-purple-500 text-white text-[10px] font-black uppercase tracking-widest px-2 py-0.5 font-display">Limited</span>
                  )}
                </div>

                {/* Details */}
                <div className="p-5 sm:p-8 flex flex-col">
                  <span className="text-xs font-display uppercase tracking-widest text-accent-teal mb-2">{product.category}</span>
                  <h3 className="font-display font-black text-2xl text-white mb-3">{product.name}</h3>

                  {/* Price */}
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="font-display font-black text-2xl text-white">
                      PKR {product.price.toLocaleString()}
                    </span>
                    {product.originalPrice && (
                      <span className="text-base line-through text-white/30 font-display">
                        PKR {product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>

                  <p className="text-white/60 text-sm leading-relaxed mb-6">{product.description}</p>

                  {/* Size selector */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-display uppercase tracking-widest text-white/60">Size</span>
                      {sizeError && <span className="text-red-400 text-xs font-display">Please select a size first</span>}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map((s) => (
                        <button
                          key={s}
                          onClick={() => { setSelectedSize(s); setSizeError(false); }}
                          className={`px-3 py-2 text-xs font-display font-bold uppercase tracking-widest border transition-all ${
                            selectedSize === s
                              ? "border-accent-teal text-black bg-accent-teal"
                              : "border-white/10 text-white/50 hover:border-white/30 hover:text-white"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 mt-auto">
                    <button
                      onClick={handleAddToCart}
                      className="btn-primary flex-1 justify-center"
                    >
                      <ShoppingBag size={16} /> Add to Cart
                    </button>
                    <Link
                      href={`/product/${product.id}`}
                      onClick={onClose}
                      className="btn-outline px-4"
                    >
                      View Full
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
