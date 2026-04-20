// store/wishlistStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import toast from "react-hot-toast";

interface WishlistStore {
  items: string[]; // product IDs
  toggleItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      toggleItem: (productId) => {
        const items = get().items;
        if (items.includes(productId)) {
          set({ items: items.filter((id) => id !== productId) });
          toast("Removed from wishlist", { icon: "💔" });
        } else {
          set({ items: [...items, productId] });
          toast.success("Added to wishlist");
        }
      },

      isInWishlist: (productId) => get().items.includes(productId),

      clearWishlist: () => set({ items: [] }),
    }),
    { name: "hoodie-wishlist", skipHydration: true }
  )
);
