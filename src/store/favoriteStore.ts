import { create } from "zustand";

interface FavoriteState {
    favorites: number[];
    setFavorites: (ids: number[]) => void;
    add: (id: number) => void;
    remove: (id: number) => void;
    clear: () => void;
}

export const useFavoriteStore = create<FavoriteState>((set) => ({
    favorites: [],
    setFavorites: (ids) => set({ favorites: ids }),
    add: (id) =>
      set((state) => ({
        favorites: [...state.favorites, id],
      })),
    remove: (id) =>
      set((state) => ({
        favorites: state.favorites.filter((f) => f !== id),
      })),
    clear: () => set({ favorites: [] }),
  }));