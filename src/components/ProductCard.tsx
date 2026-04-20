"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { Product } from "@/lib/products";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export default function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { addItem } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  const [hovered, setHovered] = useState(false);
  const wished = isInWishlist(product.id);
  const imgSrc = product.images?.[0] || "/images/midnight-black.jpg";

  const formatPKR = (amount: number) =>
    `PKR ${amount.toLocaleString("en-PK")}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative flex flex-col bg-bg-card border border-white/5 overflow-hidden hover:border-accent-teal/30 transition-all duration-300"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-bg-elevated">
        <Image
          src={imgSrc}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="badge-new">New</span>
          )}
          {product.isLimited && (
            <span className="bg-purple-500 text-white text-[10px] font-black uppercase tracking-widest px-2 py-0.5 font-display">
              Limited
            </span>
          )}
          {product.originalPrice && (
            <span className="bg-accent-green text-black text-[10px] font-black uppercase tracking-widest px-2 py-0.5 font-display">
              -{Math.round((1 - product.price / product.originalPrice) * 100)}%
            </span>
          )}
        </div>

        {/* Actions overlay */}
        <div className={`absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300 ${hovered ? "opacity-100 translate-x-0" : "sm:opacity-0 sm:translate-x-4"}`}>
          <button
            onClick={(e) => { e.preventDefault(); toggleItem(product.id); }}
            className={`w-9 h-9 glass border border-white/10 flex items-center justify-center hover:border-accent-teal/50 transition-colors ${wished ? "text-accent-teal" : "text-white/70"}`}
            aria-label="Wishlist"
          >
            <Heart size={15} fill={wished ? "currentColor" : "none"} />
          </button>
          {onQuickView && (
            <button
              onClick={(e) => { e.preventDefault(); onQuickView(product); }}
              className="w-9 h-9 glass border border-white/10 flex items-center justify-center text-white/70 hover:border-accent-teal/50 hover:text-accent-teal transition-colors"
              aria-label="Quick view"
            >
              <Eye size={15} />
            </button>
          )}
        </div>

        {/* Quick View overlay button on image bottom */}
        <div className={`absolute bottom-0 left-0 right-0 transition-all duration-300 ${hovered ? "translate-y-0" : "sm:translate-y-full"} flex gap-0`}>
          <button
            onClick={(e) => {
              e.preventDefault();
              addItem(product, product.sizes[0] || "M", product.colors[0] || "Black");
            }}
            className="flex-1 flex items-center justify-center gap-2 py-3 text-xs font-display font-black uppercase tracking-widest bg-accent-teal text-black hover:bg-accent-green transition-colors"
          >
            <ShoppingBag size={14} /> Quick Add
          </button>
          {onQuickView && (
            <button
              onClick={(e) => { e.preventDefault(); onQuickView(product); }}
              className="w-12 flex items-center justify-center bg-black/80 text-white/70 hover:text-accent-teal hover:bg-black transition-colors border-l border-white/10"
              aria-label="Quick view"
            >
              <Eye size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Info */}
      <Link href={`/product/${product.id}`} className="p-3 sm:p-4 flex flex-col flex-1 gap-0">
        {/* Name */}
        <h3 className="font-display font-bold text-sm text-white leading-tight group-hover:text-accent-teal transition-colors mb-2">
          {product.name}
        </h3>

        {/* Badge */}
        {product.badge && !product.isNew && !product.isLimited && (
          <span className="text-[10px] font-display uppercase tracking-widest text-accent-teal mb-2">
            ★ {product.badge}
          </span>
        )}
        {product.isNew && (
          <span className="text-[10px] font-display uppercase tracking-widest text-accent-green mb-2">
            New Arrival
          </span>
        )}

        {/* Sizes */}
        <div className="flex flex-wrap gap-1 mb-3">
          {product.sizes.slice(0, 5).map((s) => (
            <span key={s} className="text-[10px] font-display text-white/40 border border-white/10 px-1.5 py-0.5 leading-none">
              {s}
            </span>
          ))}
        </div>

        {/* Stock urgency */}
        {product.stock <= 10 && (
          <p className="text-red-400 text-[10px] font-display font-bold mb-2">
            🔥 Only {product.stock} left!
          </p>
        )}

        {/* Price */}
        <div className="mt-auto">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-display font-black text-base text-white">{formatPKR(product.price)}</span>
            {product.originalPrice && (
              <span className="font-display text-sm line-through text-white/30">{formatPKR(product.originalPrice)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
