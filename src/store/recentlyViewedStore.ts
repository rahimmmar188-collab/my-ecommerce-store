// store/recentlyViewedStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface RecentlyViewedStore {
  viewedIds: string[];
  _hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
  addViewed: (productId: string) => void;
  getRecentIds: () => string[];
}

export const useRecentlyViewedStore = create<RecentlyViewedStore>()(
  persist(
    (set, get) => ({
      viewedIds: [],
      _hasHydrated: false,
      setHasHydrated: (state) => set({ _hasHydrated: state }),
      addViewed: (productId: string) => {
        const current = get().viewedIds.filter((id) => id !== productId);
        set({ viewedIds: [productId, ...current].slice(0, 12) });
      },
      getRecentIds: () => get().viewedIds,
    }),
    {
      name: "recently-viewed",
      skipHydration: true,
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
