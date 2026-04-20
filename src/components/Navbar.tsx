"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useAuth } from "@/context/AuthContext";
import {
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  ChevronDown,
  User,
  LogOut,
  Package,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  {
    label: "Shop",
    href: "/shop",
    dropdown: [
      { label: "All Products", href: "/shop" },
      { label: "Hoodies", href: "/shop?category=hoodies" },
      { label: "Black Hoodies", href: "/black-hoodies" },
      { label: "Sweatshirts", href: "/shop?category=sweatshirts" },
      { label: "Joggers", href: "/shop?category=joggers" },
      { label: "Accessories", href: "/shop?category=accessories" },
      { label: "Shoes", href: "/shop?category=shoes" },
      { label: "New Arrivals", href: "/shop?filter=new" },
      { label: "Best Sellers", href: "/shop?filter=featured" },
      { label: "Sale", href: "/shop?filter=sale" },
    ],
  },
  { label: "New Arrivals", href: "/shop?filter=new" },
  { label: "Sale", href: "/shop?filter=sale" },
];

interface NavbarProps {
  onAuthOpen?: () => void;
  onCartOpen?: () => void;
}

export default function Navbar({ onAuthOpen, onCartOpen }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const { itemCount } = useCartStore();
  const { items: wishlistItems } = useWishlistStore();
  const { user, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  const cartCount = itemCount();
  const wishCount = wishlistItems.length;

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) document.body.classList.add("body-lock");
    else document.body.classList.remove("body-lock");
    return () => document.body.classList.remove("body-lock");
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "glass border-b border-white/5 shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
      >
        <div className="centered-container flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span className="font-display font-black text-xl tracking-widest text-white group-hover:text-accent-teal transition-colors">
              URBAN DRIP
            </span>
            <span className="text-[9px] font-display font-medium tracking-widest text-white/40 uppercase group-hover:text-accent-teal/70 transition-colors hidden sm:block">
              Wear the Street. Own the Style.
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.dropdown && setDropdownOpen(link.label)}
                onMouseLeave={() => setDropdownOpen(null)}
              >
                <Link
                  href={link.href}
                  className="flex items-center gap-1 text-sm font-medium text-white/80 hover:text-white transition-colors font-display tracking-wide uppercase text-xs"
                >
                  {link.label}
                  {link.dropdown && <ChevronDown size={14} />}
                </Link>
                <AnimatePresence>
                  {link.dropdown && dropdownOpen === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-3 w-48 glass border border-white/10 shadow-xl"
                    >
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.label}
                          href={item.href}
                          className="block px-4 py-3 text-xs font-display font-medium tracking-widest uppercase text-white/70 hover:text-accent-teal hover:bg-white/5 transition-all border-b border-white/5 last:border-0"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-white/70 hover:text-white transition-colors p-1"
              aria-label="Search"
            >
              <Search size={18} />
            </button>

            <Link href="/account/wishlist" className="relative text-white/70 hover:text-white transition-colors p-1">
              <Heart size={18} />
              {wishCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-teal text-black text-[10px] font-bold flex items-center justify-center rounded-full">
                  {wishCount}
                </span>
              )}
            </Link>

            <button
              onClick={onCartOpen}
              className="relative text-white/70 hover:text-white transition-colors p-1"
              aria-label="Cart"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-teal text-black text-[10px] font-bold flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-accent-teal/20 border border-accent-teal/50 flex items-center justify-center">
                    <User size={14} className="text-accent-teal" />
                  </div>
                </button>
                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-full mt-2 w-48 glass border border-white/10 shadow-xl"
                    >
                      <div className="px-4 py-3 border-b border-white/10">
                        <p className="text-xs text-white/40">Signed in as</p>
                        <p className="text-sm font-medium text-white truncate">{user.displayName || user.email}</p>
                      </div>
                      <Link href="/account" className="flex items-center gap-2 px-4 py-3 text-xs font-display uppercase tracking-widest text-white/70 hover:text-accent-teal hover:bg-white/5 transition-all">
                        <Package size={14} /> My Orders
                      </Link>
                      <button
                        onClick={() => { logout(); setUserMenuOpen(false); }}
                        className="flex items-center gap-2 w-full px-4 py-3 text-xs font-display uppercase tracking-widest text-white/70 hover:text-red-400 hover:bg-white/5 transition-all"
                      >
                        <LogOut size={14} /> Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button
                onClick={onAuthOpen}
                className="hidden lg:flex items-center gap-2 text-xs font-display font-bold uppercase tracking-widest text-black bg-accent-teal px-4 py-2 hover:bg-accent-green transition-colors"
              >
                Sign In
              </button>
            )}

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden text-white/70 hover:text-white transition-colors"
              aria-label="Menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="glass border-t border-white/5 overflow-hidden"
            >
              <div className="centered-container py-4 flex items-center gap-4">
                <Search size={18} className="text-accent-teal flex-shrink-0" />
                <input
                  ref={searchRef}
                  type="text"
                  placeholder="Search products..."
                  className="flex-1 bg-transparent text-white placeholder-white/30 outline-none font-display text-sm"
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setSearchOpen(false);
                    if (e.key === "Enter") {
                      const val = (e.target as HTMLInputElement).value;
                      if (val) window.location.href = `/shop?q=${val}`;
                    }
                  }}
                />
                <button onClick={() => setSearchOpen(false)} className="text-white/40 hover:text-white">
                  <X size={18} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/70" onClick={() => setMobileOpen(false)} />
            <div className="absolute left-0 top-0 bottom-0 w-[85%] max-w-sm glass border-r border-white/10 flex flex-col pt-6 pb-8 px-6 overflow-y-auto">
              {/* Close button */}
              <button
                onClick={() => setMobileOpen(false)}
                className="self-end mb-4 w-11 h-11 flex items-center justify-center text-white/60 hover:text-white transition-colors"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>

              <div className="flex flex-col gap-1">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="block py-4 text-sm font-display font-bold uppercase tracking-widest text-white/80 hover:text-accent-teal transition-colors border-b border-white/5"
                >
                  Home
                </Link>
                {navLinks.map((link) => (
                  <div key={link.label}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-4 text-sm font-display font-bold uppercase tracking-widest text-white/80 hover:text-accent-teal transition-colors border-b border-white/5"
                    >
                      {link.label}
                    </Link>
                    {link.dropdown && (
                      <div className="pl-4">
                        {link.dropdown.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-2 text-xs font-display uppercase tracking-widest text-white/50 hover:text-accent-teal transition-colors"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Extra mobile links */}
                <Link href="/about" onClick={() => setMobileOpen(false)} className="block py-4 text-sm font-display font-bold uppercase tracking-widest text-white/80 hover:text-accent-teal transition-colors border-b border-white/5">
                  About Us
                </Link>
                <Link href="/#contact" onClick={() => setMobileOpen(false)} className="block py-4 text-sm font-display font-bold uppercase tracking-widest text-white/80 hover:text-accent-teal transition-colors border-b border-white/5">
                  Contact
                </Link>
                <Link href="/cart" onClick={() => setMobileOpen(false)} className="block py-4 text-sm font-display font-bold uppercase tracking-widest text-white/80 hover:text-accent-teal transition-colors border-b border-white/5">
                  Cart {cartCount > 0 && <span className="text-accent-teal">({cartCount})</span>}
                </Link>
                <Link href="/account/wishlist" onClick={() => setMobileOpen(false)} className="block py-4 text-sm font-display font-bold uppercase tracking-widest text-white/80 hover:text-accent-teal transition-colors border-b border-white/5">
                  Wishlist {wishCount > 0 && <span className="text-accent-teal">({wishCount})</span>}
                </Link>
              </div>

              {/* Quick category buttons */}
              <div className="mt-6 mb-6">
                <p className="text-[10px] font-display uppercase tracking-widest text-white/30 mb-3">Browse Categories</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Hoodies", href: "/shop?category=hoodies" },
                    { label: "Sweatshirts", href: "/shop?category=sweatshirts" },
                    { label: "Joggers", href: "/shop?category=joggers" },
                    { label: "Shoes", href: "/shop?category=shoes" },
                    { label: "Accessories", href: "/shop?category=accessories" },
                  ].map((cat) => (
                    <Link
                      key={cat.label}
                      href={cat.href}
                      onClick={() => setMobileOpen(false)}
                      className="px-3 py-1.5 text-[10px] font-display font-bold uppercase tracking-widest border border-white/10 text-white/50 hover:border-accent-teal/50 hover:text-accent-teal transition-all"
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-auto flex flex-col gap-3">
                {user ? (
                  <>
                    <p className="text-xs text-white/40 font-display">{user.email}</p>
                    <Link href="/account" onClick={() => setMobileOpen(false)} className="btn-outline text-center">My Account</Link>
                    <button onClick={() => { logout(); setMobileOpen(false); }} className="btn-outline border-red-500/30 text-red-400 hover:border-red-500 hover:text-red-400">Sign Out</button>
                  </>
                ) : (
                  <button onClick={() => { onAuthOpen?.(); setMobileOpen(false); }} className="btn-primary w-full justify-center">
                    Sign In / Register
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
