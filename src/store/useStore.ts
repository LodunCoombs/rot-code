import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppState {
  aura: number;
  increaseAura: (amount: number) => void;
  decreaseAura: (amount: number) => void;

  isVimMode: boolean;
  toggleVimMode: () => void;

  videoUrl: string;
  setVideoUrl: (url: string) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      aura: 0,
      increaseAura: (amount) => set((state) => ({ aura: state.aura + amount })),
      decreaseAura: (amount) => set((state) => ({ aura: state.aura - amount })),

      isVimMode: false,
      toggleVimMode: () => set((state) => ({ isVimMode: !state.isVimMode })),

      videoUrl: "https://www.youtube.com/watch?v=n_Dv4JMiwK8", // Default Subway Surfers
      setVideoUrl: (url) => set({ videoUrl: url }),
    }),
    {
      name: "rotcode-storage",
    }
  )
);
