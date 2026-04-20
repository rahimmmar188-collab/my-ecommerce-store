"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Package, CreditCard, MapPin, Loader2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";
import { Footer } from "@/components/Sections";
import { useCartStore } from "@/store/cartStore";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";



const STEPS = ["Cart", "Shipping", "Payment", "Confirmation"];

export default function CheckoutPage() {
  const [step, setStep] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { items, total, clearCart, isOpen: cartStoreOpen, closeCart } = useCartStore();
  const { user } = useAuth();
  const cartTotal = total();
  const shipping = cartTotal >= 10000 ? 0 : 500;
  const isCartOpen = cartOpen || cartStoreOpen;

  const [shipping_info, setShippingInfo] = useState({
    name: user?.displayName || "",
    email: user?.email || "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "PK",
  });

  const [payment_info, setPaymentInfo] = useState({
    card: "",
    expiry: "",
    cvv: "",
    cardName: "",
  });

  const handleNext = () => {
    if (step === 1) {
      const { name, email, address, city } = shipping_info;
      if (!name || !email || !address || !city) {
        toast.error("Please fill in all required shipping fields.");
        return;
      }
    }
    if (step < 3) setStep(step + 1);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000)); // simulate API
    clearCart();
    setStep(3);
    setLoading(false);
    toast.success("Order placed successfully!");
  };

  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar onAuthOpen={() => setAuthOpen(true)} onCartOpen={() => setCartOpen(true)} />

      <div className="pt-24 max-w-6xl mx-auto px-6 pb-16">
        <h1 className="font-display font-black text-4xl text-white mb-8">Checkout</h1>

        {/* Step Indicator */}
        <div className="flex items-center gap-2 mb-12">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 flex items-center justify-center text-xs font-display font-black transition-all ${
                  i < step ? "bg-accent-teal text-black" : i === step ? "border-2 border-accent-teal text-accent-teal" : "border border-white/20 text-white/30"
                }`}
              >
                {i < step ? "✓" : i + 1}
              </div>
              <span className={`text-xs font-display uppercase tracking-widest hidden sm:block ${i <= step ? "text-white" : "text-white/30"}`}>{s}</span>
              {i < STEPS.length - 1 && (
                <div className={`w-8 h-px ${i < step ? "bg-accent-teal" : "bg-white/10"}`} />
              )}
            </div>
          ))}
        </div>

        {step === 3 ? (
          // Confirmation
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 bg-accent-teal/10 border border-accent-teal/30 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-accent-teal" />
            </div>
            <h2 className="font-display font-black text-4xl text-white mb-4">Order Confirmed!</h2>
            <p className="text-white/60 mb-2">Thank you for shopping with <span className="text-accent-teal font-bold">URBAN DRIP</span>.</p>
            <p className="text-white/40 text-sm mb-8">Your order will be shipped within 2-3 business days.</p>
            <div className="flex gap-4 justify-center">
              <Link href="/" className="btn-primary">Back to Home</Link>
              <Link href="/account" className="btn-outline">Track Order</Link>
            </div>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Step 0: Cart Review */}
              {step === 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                  <h2 className="font-display font-bold text-xl text-white mb-6 flex items-center gap-3">
                    <Package size={20} className="text-accent-teal" /> Review Your Cart
                  </h2>
                  {items.length === 0 ? (
                    <div className="text-center py-12 glass border border-white/10">
                      <p className="text-white/40 font-display mb-4">Your cart is empty</p>
                      <Link href="/shop" className="btn-primary">Shop Now</Link>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {items.map((item) => (
                        <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex gap-4 p-4 bg-bg-elevated border border-white/5">
                          <div className="relative w-16 h-16 flex-shrink-0">
                            <Image src={item.product.images?.[0] || "/images/midnight-black.jpg"} alt={item.product.name} fill className="object-cover" />
                          </div>
                          <div className="flex-1">
                            <p className="font-display font-bold text-sm text-white">{item.product.name}</p>
                            <p className="text-xs text-white/40">{item.size} · {item.color} · Qty: {item.quantity}</p>
                          </div>
                          <p className="font-display font-black text-white">PKR {(item.product.price * item.quantity).toLocaleString()}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  {items.length > 0 && (
                    <button onClick={handleNext} className="btn-primary mt-6">
                      Continue to Shipping <ArrowRight size={14} />
                    </button>
                  )}
                </motion.div>
              )}

              {/* Step 1: Shipping */}
              {step === 1 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                  <h2 className="font-display font-bold text-xl text-white mb-6 flex items-center gap-3">
                    <MapPin size={20} className="text-accent-teal" /> Shipping Address
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      { label: "Full Name", key: "name", type: "text" },
                      { label: "Email", key: "email", type: "email" },
                      { label: "Address", key: "address", type: "text", full: true },
                      { label: "City", key: "city", type: "text" },
                      { label: "State / Region", key: "state", type: "text" },
                      { label: "ZIP Code", key: "zip", type: "text" },
                    ].map((field) => (
                      <div key={field.key} className={field.full ? "md:col-span-2" : ""}>
                        <label className="block text-xs font-display uppercase tracking-widest text-white/50 mb-2">{field.label}</label>
                        <input
                          type={field.type}
                          value={(shipping_info as Record<string, string>)[field.key]}
                          onChange={(e) => setShippingInfo({ ...shipping_info, [field.key]: e.target.value })}
                          className="w-full bg-bg-elevated border border-white/10 px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent-teal/50 transition-colors font-display"
                        />
                      </div>
                    ))}
                  </div>
                  <button onClick={handleNext} className="btn-primary mt-6">
                    Continue to Payment <ArrowRight size={14} />
                  </button>
                </motion.div>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                  <h2 className="font-display font-bold text-xl text-white mb-6 flex items-center gap-3">
                    <CreditCard size={20} className="text-accent-teal" /> Payment Details
                  </h2>
                  <div className="glass border border-white/10 p-4 mb-4">
                    <p className="text-xs font-display text-accent-teal">🔒 Demo Mode — No real payment will be charged</p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-xs font-display uppercase tracking-widest text-white/50 mb-2">Card Number</label>
                      <input
                        type="text"
                        placeholder="4242 4242 4242 4242"
                        maxLength={19}
                        value={payment_info.card}
                        onChange={(e) => setPaymentInfo({ ...payment_info, card: e.target.value })}
                        className="w-full bg-bg-elevated border border-white/10 px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent-teal/50 font-display"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-display uppercase tracking-widest text-white/50 mb-2">Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        maxLength={5}
                        value={payment_info.expiry}
                        onChange={(e) => setPaymentInfo({ ...payment_info, expiry: e.target.value })}
                        className="w-full bg-bg-elevated border border-white/10 px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent-teal/50 font-display"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-display uppercase tracking-widest text-white/50 mb-2">CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        maxLength={3}
                        value={payment_info.cvv}
                        onChange={(e) => setPaymentInfo({ ...payment_info, cvv: e.target.value })}
                        className="w-full bg-bg-elevated border border-white/10 px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent-teal/50 font-display"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-display uppercase tracking-widest text-white/50 mb-2">Name on Card</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        value={payment_info.cardName}
                        onChange={(e) => setPaymentInfo({ ...payment_info, cardName: e.target.value })}
                        className="w-full bg-bg-elevated border border-white/10 px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent-teal/50 font-display"
                      />
                    </div>
                  </div>
                  <button onClick={handlePlaceOrder} disabled={loading} className="btn-primary mt-6 disabled:opacity-50">
                    {loading ? <Loader2 size={16} className="animate-spin" /> : null}
                    {loading ? "Processing..." : `Place Order — PKR ${(cartTotal + shipping).toLocaleString()}`}
                  </button>
                </motion.div>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="glass border border-white/10 p-6 sticky top-24">
                <h3 className="font-display font-bold text-sm uppercase tracking-widest text-white/60 mb-4">Order Summary</h3>
                <div className="space-y-4 mb-6">
                  {items.slice(0, 3).map((item) => (
                    <div key={`${item.product.id}-${item.size}`} className="flex justify-between text-sm">
                      <span className="text-white/60 font-display truncate mr-2">{item.product.name} ×{item.quantity}</span>
                      <span className="font-display font-bold text-white flex-shrink-0">PKR {(item.product.price * item.quantity).toLocaleString()}</span>
                    </div>
                  ))}
                  {items.length > 3 && <p className="text-xs text-white/30 font-display">+{items.length - 3} more items</p>}
                </div>
                <div className="border-t border-white/10 pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/50 font-display">Subtotal</span>
                    <span className="font-display text-white">PKR {cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/50 font-display">Shipping</span>
                    <span className={`font-display ${shipping === 0 ? "text-accent-teal" : "text-white"}`}>
                      {shipping === 0 ? "FREE" : `PKR ${shipping.toLocaleString()}`}
                    </span>
                  </div>
                  <div className="flex justify-between font-display font-black text-lg border-t border-white/10 pt-3 mt-3">
                    <span>Total</span>
                    <span className="text-accent-teal">PKR {(cartTotal + shipping).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => { setCartOpen(false); closeCart(); }} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
