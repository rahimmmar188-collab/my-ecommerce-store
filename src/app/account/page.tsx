"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { User as UserIcon, Package, Heart, Settings, LogOut, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import CartDrawer from "@/components/CartDrawer";
import AuthModal from "@/components/AuthModal";
import { Footer } from "@/components/Sections";
import { useAuth } from "@/context/AuthContext";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";
import { getProductById } from "@/lib/products";

const imageMap: Record<string, string> = {
  "windbreaker-hiragana": "/images/windbreaker.jpg",
  "oversized-jacket-methods": "/images/jacket.jpg",
  "sneaker-ky-dr": "/images/sneaker.jpg",
  "hoodie-core-black": "/images/hoodie.jpg",
  "japanese-long-sleeve": "/images/jacket.jpg",
  "japanese-cap-storm": "/images/windbreaker2.jpg",
  "messenger-crossbody-bag": "/images/sneaker2.jpg",
  "techwear-cargo-pants": "/images/windbreaker.jpg",
};

const tabs = [
  { id: "profile", label: "Profile", icon: UserIcon },
  { id: "orders", label: "Orders", icon: Package },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "settings", label: "Settings", icon: Settings },
];

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const { user, logout } = useAuth();
  const { items: wishlistIds, toggleItem } = useWishlistStore();
  const { isOpen: cartStoreOpen, closeCart } = useCartStore();
  const isCartOpen = cartOpen || cartStoreOpen;

  if (!user) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center text-center">
        <Navbar onAuthOpen={() => setAuthOpen(true)} onCartOpen={() => setCartOpen(true)} />
        <div>
          <p className="font-display font-bold text-white/40 text-xl mb-4 uppercase tracking-widest">Please sign in to access your account</p>
          <button onClick={() => setAuthOpen(true)} className="btn-primary">Sign In</button>
          <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
          <CartDrawer isOpen={isCartOpen} onClose={() => { setCartOpen(false); closeCart(); }} />
        </div>
      </div>
    );
  }

  const wishlistProducts = wishlistIds.map((id) => getProductById(id)).filter(Boolean);

  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar onAuthOpen={() => setAuthOpen(true)} onCartOpen={() => setCartOpen(true)} />

      <div className="pt-24 max-w-6xl mx-auto px-6 pb-16">
        {/* Header */}
        <div className="flex items-center gap-6 mb-12">
          <div className="w-20 h-20 bg-accent-teal/10 border border-accent-teal/30 flex items-center justify-center">
            <UserIcon size={32} className="text-accent-teal" />
          </div>
          <div>
            <h1 className="font-display font-black text-3xl text-white">{user.displayName || "HOODIE Member"}</h1>
            <p className="text-white/40 text-sm font-display">{user.email}</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass border border-white/10 overflow-hidden">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 text-xs font-display font-bold uppercase tracking-widest transition-all border-b border-white/5 last:border-0 ${
                    activeTab === tab.id ? "bg-accent-teal/10 text-accent-teal" : "text-white/50 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <tab.icon size={14} />
                    {tab.label}
                  </div>
                  <ChevronRight size={12} />
                </button>
              ))}
              <button
                onClick={logout}
                className="w-full flex items-center gap-2 px-4 py-3 text-xs font-display font-bold uppercase tracking-widest text-red-400/60 hover:text-red-400 hover:bg-red-400/5 transition-all"
              >
                <LogOut size={14} /> Sign Out
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === "profile" && (
                <div className="glass border border-white/10 p-6">
                  <h2 className="font-display font-black text-xl text-white mb-6">Profile Information</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      { label: "Display Name", value: user.displayName || "", key: "displayName" },
                      { label: "Email Address", value: user.email || "", key: "email" },
                    ].map((f) => (
                      <div key={f.key}>
                        <label className="block text-xs font-display uppercase tracking-widest text-white/50 mb-2">{f.label}</label>
                        <input
                          defaultValue={f.value}
                          disabled={f.key === "email"}
                          className="w-full bg-bg-elevated border border-white/10 px-4 py-3 text-sm text-white disabled:text-white/30 focus:outline-none focus:border-accent-teal/50 font-display"
                        />
                      </div>
                    ))}
                  </div>
                  <button className="btn-primary mt-6">Save Changes</button>
                </div>
              )}

              {activeTab === "orders" && (
                <div className="glass border border-white/10 p-6">
                  <h2 className="font-display font-black text-xl text-white mb-6">Order History</h2>
                  <div className="text-center py-12">
                    <Package size={40} className="text-white/10 mx-auto mb-4" />
                    <p className="text-white/30 font-display text-sm">No orders yet</p>
                    <Link href="/shop" className="btn-primary mt-4 inline-flex">Start Shopping</Link>
                  </div>
                </div>
              )}

              {activeTab === "wishlist" && (
                <div>
                  <h2 className="font-display font-black text-xl text-white mb-6">My Wishlist ({wishlistIds.length})</h2>
                  {wishlistProducts.length === 0 ? (
                    <div className="glass border border-white/10 p-8 text-center">
                      <Heart size={40} className="text-white/10 mx-auto mb-4" />
                      <p className="text-white/30 font-display text-sm mb-4">Your wishlist is empty</p>
                      <Link href="/shop" className="btn-primary inline-flex">Browse Products</Link>
                    </div>
                  ) : (
                    <div className="grid sm:grid-cols-2 gap-4">
                      {wishlistProducts.map((product) => product && (
                        <div key={product.id} className="flex gap-4 p-4 bg-bg-elevated border border-white/5">
                          <div className="relative w-20 h-20 flex-shrink-0">
                            <Image src={imageMap[product.id] || "/images/windbreaker.jpg"} alt={product.name} fill className="object-cover" />
                          </div>
                          <div className="flex-1">
                            <Link href={`/product/${product.id}`} className="font-display font-bold text-sm text-white hover:text-accent-teal transition-colors">
                              {product.name}
                            </Link>
                            <p className="text-accent-teal font-display font-black text-sm mt-1">${product.price}</p>
                            <button onClick={() => toggleItem(product.id)} className="text-xs text-red-400 hover:text-red-300 font-display mt-2">Remove</button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {activeTab === "settings" && (
                <div className="glass border border-white/10 p-6">
                  <h2 className="font-display font-black text-xl text-white mb-6">Account Settings</h2>
                  <div className="space-y-4">
                    {[
                      { label: "Email Notifications", desc: "Receive order updates and drop alerts" },
                      { label: "Marketing Emails", desc: "New arrivals, promotions, and brand news" },
                      { label: "Two-Factor Authentication", desc: "Add an extra layer of security" },
                    ].map((setting) => (
                      <div key={setting.label} className="flex items-center justify-between p-4 bg-bg-elevated border border-white/5">
                        <div>
                          <p className="font-display font-bold text-sm text-white">{setting.label}</p>
                          <p className="text-xs text-white/40 mt-1">{setting.desc}</p>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" />
                          <div className="w-11 h-6 bg-white/10 rounded-full peer peer-checked:bg-accent-teal transition-colors" />
                          <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full peer-checked:translate-x-5 transition-transform" />
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => { setCartOpen(false); closeCart(); }} />
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
