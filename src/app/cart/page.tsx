"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";
import { Footer } from "@/components/Sections";
import { useCartStore } from "@/store/cartStore";
import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft } from "lucide-react";



export default function CartPage() {
  const [authOpen, setAuthOpen] = useState(false);
  const { items, updateQuantity, removeItem, total, itemCount, isOpen: cartStoreOpen, closeCart } = useCartStore();
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const isCartOpen = cartDrawerOpen || cartStoreOpen;

  const subtotal = total();
  const count = itemCount();
  const shippingCost = subtotal >= 10000 ? 0 : 500;
  const grandTotal = subtotal + shippingCost;

  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar onAuthOpen={() => setAuthOpen(true)} onCartOpen={() => setCartDrawerOpen(true)} />

      <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-2">
              <ShoppingBag size={24} className="text-accent-teal" />
              <p className="text-xs font-display uppercase tracking-widest text-accent-teal">Your Bag</p>
            </div>
            <h1 className="font-display font-black text-2xl sm:text-4xl lg:text-6xl text-white mb-2">Shopping Cart</h1>
            <p className="text-white/40 text-sm font-display mb-10">{count} {count === 1 ? "item" : "items"}</p>
          </motion.div>

          {items.length === 0 ? (
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center py-24">
              <ShoppingBag size={64} className="text-white/10 mx-auto mb-6" />
              <p className="font-display font-bold text-xl text-white/30 mb-2">Your cart is empty</p>
              <p className="text-white/20 text-sm mb-8">Looks like you haven&apos;t added anything yet.</p>
              <Link href="/shop" className="btn-primary">
                Start Shopping <ArrowRight size={16} />
              </Link>
            </motion.div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {items.map((item, i) => {
                  const imgSrc = item.product.images?.[0] || "/images/windbreaker.jpg";
                  return (
                    <motion.div
                      key={`${item.product.id}-${item.size}-${item.color}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.05 * i }}
                      className="bg-bg-card border border-white/5 p-3 sm:p-4 flex gap-3 sm:gap-4 hover:border-accent-teal/20 transition-all duration-300"
                    >
                      {/* Image */}
                      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 overflow-hidden bg-bg-elevated">
                        <Image src={imgSrc} alt={item.product.name} fill className="object-cover" />
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <Link href={`/product/${item.product.id}`} className="font-display font-bold text-sm text-white hover:text-accent-teal transition-colors line-clamp-1">
                            {item.product.name}
                          </Link>
                          <div className="flex gap-3 mt-1">
                            <span className="text-xs text-white/40 font-display">Size: {item.size}</span>
                            <span className="text-xs text-white/40 font-display">Color: {item.color}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          {/* Quantity */}
                          <div className="flex items-center border border-white/10">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                              className="w-8 h-8 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/5 transition-colors"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-8 text-center font-display font-bold text-sm text-white">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                              className="w-8 h-8 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/5 transition-colors"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          {/* Price + Remove */}
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="font-display font-black text-sm text-white">PKR {(item.product.price * item.quantity).toLocaleString()}</p>
                            </div>
                            <button
                              onClick={() => removeItem(item.product.id, item.size, item.color)}
                              className="text-white/30 hover:text-red-400 transition-colors p-1"
                              aria-label="Remove item"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

                <Link href="/shop" className="inline-flex items-center gap-2 text-xs font-display uppercase tracking-widest text-white/40 hover:text-accent-teal transition-colors mt-4">
                  <ArrowLeft size={14} /> Continue Shopping
                </Link>
              </div>

              {/* Order Summary */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="lg:col-span-1"
              >
                <div className="bg-bg-card border border-white/5 p-6 sticky top-24">
                  <h2 className="font-display font-black text-lg text-white mb-6">Order Summary</h2>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50 font-display">Subtotal</span>
                      <span className="font-display font-bold text-white">PKR {subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-white/50 font-display">Shipping</span>
                      <span className="font-display font-bold text-white">{shippingCost === 0 ? "Free" : `PKR ${shippingCost.toLocaleString()}`}</span>
                    </div>
                    {shippingCost > 0 && (
                      <p className="text-[10px] text-accent-teal font-display">Free shipping on orders over PKR 10,000!</p>
                    )}
                    <div className="border-t border-white/10 pt-3 flex justify-between">
                      <span className="font-display font-bold text-white">Total</span>
                      <div className="text-right">
                        <span className="font-display font-black text-xl text-white">PKR {grandTotal.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  <Link href="/checkout" className="btn-primary w-full justify-center mb-3">
                    Proceed to Checkout <ArrowRight size={16} />
                  </Link>

                  <div className="flex items-center justify-center gap-4 mt-4">
                    {["🔒 Secure Checkout", "📦 Free Returns"].map((badge) => (
                      <span key={badge} className="text-[10px] text-white/30 font-display">{badge}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </div>

      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => { setCartDrawerOpen(false); closeCart(); }} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
