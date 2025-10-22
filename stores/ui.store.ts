import { create } from "zustand";

type UIState = {
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
};

export const useUIStore = create<UIState>((set) => ({
  isLoading: false,
  setLoading: (loading) => set({ isLoading: loading }),
}));
