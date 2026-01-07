import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AppState {
  aura: number;
  completedProblemIds: string[];
  currentProblemId: string | null;
  userSolutions: Record<string, string>;

  increaseAura: (amount: number) => void;
  decreaseAura: (amount: number) => void;
  markProblemComplete: (id: string, amount: number) => boolean; // Returns true if it's the first time
  setCurrentProblem: (id: string) => void;
  setUserSolution: (id: string, code: string) => void;

  isVimMode: boolean;
  toggleVimMode: () => void;
  fontSize: number;
  setFontSize: (size: number) => void;

  videoUrls: string[];
  videoCount: number;
  setVideoCount: (count: number) => void;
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
      completedProblemIds: [],
      currentProblemId: "two-sum-awesome",
      userSolutions: {},

      increaseAura: (amount) => set((state) => ({ aura: state.aura + amount })),
      decreaseAura: (amount) =>
        set((state) => ({ aura: Math.max(0, state.aura - amount) })),

      markProblemComplete: (id, amount) => {
        const { completedProblemIds, increaseAura } = get();
        if (!completedProblemIds.includes(id)) {
          set({ completedProblemIds: [...completedProblemIds, id] });
          increaseAura(amount);
          return true;
        }
        return false;
      },

      setCurrentProblem: (id) => set({ currentProblemId: id }),

      setUserSolution: (id, code) =>
        set((state) => ({
          userSolutions: { ...state.userSolutions, [id]: code },
        })),

      isVimMode: false,
      toggleVimMode: () => set((state) => ({ isVimMode: !state.isVimMode })),
      fontSize: 16,
      setFontSize: (size) => set({ fontSize: size }),

      videoUrls: [BRAIN_ROT_VIDEOS[0]],
      videoCount: 1,
      setVideoCount: (count) => {
        set({ videoCount: count });
        get().randomizeVideo();
      },
      randomizeVideo: () => {
        const { videoCount } = get();
        const newUrls: string[] = [];
        const availableVideos = [...BRAIN_ROT_VIDEOS];

        for (let i = 0; i < videoCount; i++) {
          if (availableVideos.length === 0) break;
          const randomIndex = Math.floor(
            Math.random() * availableVideos.length
          );
          newUrls.push(availableVideos[randomIndex]);
          // Remove the selected video to avoid duplicates in the same view if possible
          availableVideos.splice(randomIndex, 1);
        }

        set({ videoUrls: newUrls });
      },
    }),
    {
      name: "rotcode-storage",
      partialize: (state) => ({
        aura: state.aura,
        completedProblemIds: state.completedProblemIds,
        currentProblemId: state.currentProblemId,
        isVimMode: state.isVimMode,
        userSolutions: state.userSolutions,
        fontSize: state.fontSize,
        videoCount: state.videoCount,
      }),
    }
  )
);
