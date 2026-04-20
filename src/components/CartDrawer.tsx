"use client";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Minus, Plus, ShoppingBag, ArrowRight, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const WHATSAPP_NUMBER = "923001234567";

function buildWhatsAppMessage(items: ReturnType<typeof useCartStore.getState>["items"], total: number): string {
  if (items.length === 0) {
    return "Hello Urban Drip! I'd like to know more about your products.";
  }
  const lines = items.map(
    (item) => `• ${item.product.name} (Size: ${item.size}, Qty: ${item.quantity}) — PKR ${(item.product.price * item.quantity).toLocaleString()}`
  );
  return `Hello Urban Drip! I want to place an order:\n\n${lines.join("\n")}\n\nTotal: PKR ${total.toLocaleString()}\n\nPlease confirm availability.`;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, clearCart, total, itemCount } = useCartStore();
  const cartTotal = total();
  const cartCount = itemCount();

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) document.body.classList.add("body-lock");
    else document.body.classList.remove("body-lock");
    return () => document.body.classList.remove("body-lock");
  }, [isOpen]);

  const handleWhatsApp = () => {
    const message = buildWhatsAppMessage(items, cartTotal);
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:max-w-md z-50 flex flex-col glass border-l border-white/10 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-white/10">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-accent-teal" />
                <h2 className="font-display font-black text-lg uppercase tracking-widest">Cart</h2>
                {cartCount > 0 && (
                  <span className="bg-accent-teal text-black text-xs font-black w-5 h-5 flex items-center justify-center font-display">
                    {cartCount}
                  </span>
                )}
              </div>
              <button onClick={onClose} className="text-white/50 hover:text-white transition-colors p-1">
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag size={48} className="text-white/10 mb-4" />
                  <p className="font-display font-bold text-white/40 text-lg uppercase tracking-widest">Your cart is empty</p>
                  <p className="text-white/30 text-sm mt-2 mb-6">Add some premium pieces to get started</p>
                  <Link href="/shop" onClick={onClose} className="btn-primary">
                    Shop Now <ArrowRight size={14} />
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={`${item.product.id}-${item.size}-${item.color}`}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20, height: 0 }}
                        className="flex gap-4 p-3 bg-bg-elevated border border-white/5 hover:border-white/10 transition-colors"
                      >
                        <div className="relative w-20 h-20 flex-shrink-0 overflow-hidden">
                          <Image
                            src={item.product.images?.[0] || "/images/midnight-black.jpg"}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-display font-bold text-sm text-white truncate">{item.product.name}</h4>
                          <p className="text-xs text-white/40 font-display mt-0.5">
                            {item.size} · {item.color}
                          </p>
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center gap-2 border border-white/10">
                              <button
                                onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                                className="w-7 h-7 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="w-6 text-center text-sm font-display font-bold">{item.quantity}</span>
                              <button
                                onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                                className="w-7 h-7 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="font-display font-black text-sm text-white">
                                PKR {(item.product.price * item.quantity).toLocaleString()}
                              </span>
                              <button
                                onClick={() => removeItem(item.product.id, item.size, item.color)}
                                className="text-white/30 hover:text-red-400 transition-colors"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-4 sm:px-6 py-4 sm:py-5 border-t border-white/10 space-y-3 sm:space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="font-display text-white/50 uppercase tracking-widest">Subtotal</span>
                  <span className="font-display font-black text-white text-lg">PKR {cartTotal.toLocaleString()}</span>
                </div>
                <p className="text-xs text-white/30 font-display">Shipping calculated at checkout</p>

                {/* WhatsApp Order Button */}
                <button
                  onClick={handleWhatsApp}
                  className="w-full flex items-center justify-center gap-3 py-3.5 font-display font-black text-xs uppercase tracking-widest text-white transition-all duration-300 hover:opacity-90"
                  style={{ background: "#25D366" }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                  Order via WhatsApp
                </button>

                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="btn-primary w-full justify-center"
                >
                  Checkout <ArrowRight size={14} />
                </Link>
                <button
                  onClick={clearCart}
                  className="w-full text-xs font-display uppercase tracking-widest text-white/30 hover:text-red-400 transition-colors pt-1"
                >
                  Clear Cart
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
