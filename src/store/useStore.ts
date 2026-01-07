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
  randomizeVideo: () => void;
}

const BRAIN_ROT_VIDEOS = [
  "https://www.youtube.com/watch?v=u7kdVe8q5zs", // Minecraft
  "https://www.youtube.com/watch?v=Xo16J6fT1bE", // Subway
  "https://www.youtube.com/watch?v=lcPTDc9vHkE", // Slime
  "https://www.youtube.com/watch?v=N1nnCsqS8vg", // Roblox Parkour
  "https://www.youtube.com/watch?v=noLL5xy0UnU", // Bedwars Gameplay
  "https://www.youtube.com/watch?v=49R3ZQd3DIw", // Gigachad Montage
  "https://www.youtube.com/watch?v=cm-Cyyx2V_s", // Mobile Ads Be Like (Minecraft)
  "https://www.youtube.com/watch?v=7DsDL3T3gmU", // How Sweats Play Cold War
  "https://www.youtube.com/watch?v=aXAtheKVubk", // Italian Brainrot
  "https://www.youtube.com/watch?v=L1fFCnb_SUk", // Sora AI Videos Compliation
];

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      aura: 0,
      increaseAura: (amount) => set((state) => ({ aura: state.aura + amount })),
      decreaseAura: (amount) => set((state) => ({ aura: state.aura - amount })),

      isVimMode: false,
      toggleVimMode: () => set((state) => ({ isVimMode: !state.isVimMode })),

      videoUrl: BRAIN_ROT_VIDEOS[0],
      setVideoUrl: (url) => set({ videoUrl: url }),
      randomizeVideo: () => {
        const currentUrl = get().videoUrl;
        let newUrl;
        do {
          newUrl =
            BRAIN_ROT_VIDEOS[
              Math.floor(Math.random() * BRAIN_ROT_VIDEOS.length)
            ];
        } while (newUrl === currentUrl && BRAIN_ROT_VIDEOS.length > 1);
        set({ videoUrl: newUrl });
      },
    }),
    {
      name: "rotcode-storage",
    }
  )
);
