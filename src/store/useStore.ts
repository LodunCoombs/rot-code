import { create } from "zustand";
import { persist } from "zustand/middleware";
import { BRAIN_ROT_VIDEOS, type Video } from "../data/videos";
import { PROBLEMS } from "../data/problems";
import { SHOP_ITEMS } from "../data/shopItems";

const DEFAULT_PROBLEM_ID = PROBLEMS[0].id;

const getRandomVideo = (
  pool: Video[],
  excludeUrls: string[] = []
): Video | null => {
  const filteredPool = pool.filter((v) => !excludeUrls.includes(v.url));
  const activePool = filteredPool.length > 0 ? filteredPool : pool;
  if (activePool.length === 0) return null;
  return activePool[Math.floor(Math.random() * activePool.length)];
};

const getRandomStartTime = (video: Video): number => {
  return Math.floor(Math.random() * Math.floor(video.duration * 0.9));
};

interface AppState {
  aura: number;
  lifetimeAura: number;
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
  videoStartTimes: number[];
  videoCount: number;
  mutedVideos: Record<number, boolean>;
  purchasedPackIds: string[];
  selectedPackIds: string[];
  itemLevels: Record<string, number>;
  getItemLevel: (id: string) => number;
  getItemCost: (id: string) => number;
  increaseItemLevel: (id: string) => void;
  getAPS: () => number;
  setVideoCount: (count: number) => void;
  toggleMute: (index: number) => void;
  randomizeVideo: () => void;
  randomizeSingleVideo: (index: number) => void;
  buyPack: (packId: string) => boolean;
  togglePackSelection: (packId: string) => void;
  setAura: (amount: number) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      aura: 0,
      lifetimeAura: 0,
      completedProblemIds: [],
      currentProblemId: DEFAULT_PROBLEM_ID,
      userSolutions: {},

      increaseAura: (amount) =>
        set((state) => ({
          aura: state.aura + amount,
          lifetimeAura: state.lifetimeAura + amount,
        })),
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
      fontSize: 20,
      setFontSize: (size) => set({ fontSize: size }),

      videoUrls: [BRAIN_ROT_VIDEOS["classic-slop"][0].url],
      videoStartTimes: [0],
      videoCount: 1,
      mutedVideos: {},
      purchasedPackIds: ["classic-slop", "single-video"],
      selectedPackIds: ["classic-slop", "single-video"],
      itemLevels: {},

      getItemLevel: (id) => {
        const { itemLevels, purchasedPackIds } = get();
        if (itemLevels[id] !== undefined) return itemLevels[id];
        if (id === "classic-slop" || id === "single-video") return 1;
        if (purchasedPackIds.includes(id)) return 1;
        return 0;
      },

      getItemCost: (id) => {
        const item = SHOP_ITEMS.find((i) => i.id === id);
        if (!item) return 0;
        const level = get().getItemLevel(id);
        // Cost = BaseCost * (1.25 ^ level)
        return Math.floor(item.cost * Math.pow(1.25, level));
      },

      increaseItemLevel: (id) => {
        const currentLevel = get().getItemLevel(id);
        set((state) => ({
          itemLevels: {
            ...state.itemLevels,
            [id]: currentLevel + 1,
          },
        }));
      },

      getAPS: () => {
        const { getItemLevel, purchasedPackIds } = get();
        let basePassive = 0;
        let passiveMultiplier = 1.0;
        let finalMultiplier = 1.0;

        SHOP_ITEMS.forEach((item) => {
          const level = getItemLevel(item.id);
          if (level > 0) {
            if (item.type === "PASSIVE") {
              basePassive += (item.baseBenefitValue || 0) * level;
            } else if (item.type === "PASSIVE_MULT") {
              passiveMultiplier += (item.baseBenefitValue || 0) * level;
            } else if (item.type === "FINAL_MULT") {
              finalMultiplier *= (item.baseBenefitValue || 1) * level;
            }
          }
        });

        let videoMultiplier = 1;
        if (purchasedPackIds.includes("four-video")) {
          videoMultiplier = 4;
        } else if (purchasedPackIds.includes("two-video")) {
          videoMultiplier = 2;
        }

        const intervalTime = purchasedPackIds.includes("gigachad") ? 2.5 : 5.0;
        return (
          (basePassive *
            passiveMultiplier *
            videoMultiplier *
            finalMultiplier) /
          intervalTime
        );
      },

      setVideoCount: (count) => {
        set({ videoCount: count });
        get().randomizeVideo();
      },
      toggleMute: (index) => {
        set((state) => ({
          mutedVideos: {
            ...state.mutedVideos,
            [index]: !(state.mutedVideos[index] ?? true),
          },
        }));
      },
      randomizeVideo: () => {
        const { videoCount, videoUrls, selectedPackIds } = get();
        const selectedPool = selectedPackIds
          .flatMap((id) => BRAIN_ROT_VIDEOS[id] || [])
          .filter(Boolean);

        if (selectedPool.length === 0) return;

        const newUrls: string[] = [];
        const newStartTimes: number[] = [];
        let availablePool = [...selectedPool];

        for (let i = 0; i < videoCount; i++) {
          const selectedVideo = getRandomVideo(availablePool, [videoUrls[i]]);
          if (!selectedVideo) break;

          newUrls.push(selectedVideo.url);
          newStartTimes.push(getRandomStartTime(selectedVideo));
          availablePool = availablePool.filter(
            (v) => v.url !== selectedVideo.url
          );
        }

        set({ videoUrls: newUrls, videoStartTimes: newStartTimes });
      },

      randomizeSingleVideo: (index) => {
        const { videoUrls, videoStartTimes, selectedPackIds } = get();
        const selectedPool = selectedPackIds
          .flatMap((id) => BRAIN_ROT_VIDEOS[id] || [])
          .filter(Boolean);

        const selectedVideo = getRandomVideo(selectedPool, videoUrls);
        if (!selectedVideo) return;

        const newUrls = [...videoUrls];
        const newStartTimes = [...videoStartTimes];

        newUrls[index] = selectedVideo.url;
        newStartTimes[index] = getRandomStartTime(selectedVideo);

        set({ videoUrls: newUrls, videoStartTimes: newStartTimes });
      },

      buyPack: (packId) => {
        const {
          aura,
          purchasedPackIds,
          decreaseAura,
          togglePackSelection,
          getItemCost,
          increaseItemLevel,
        } = get();
        const cost = getItemCost(packId);

        if (aura >= cost) {
          decreaseAura(cost);
          const alreadyOwned = purchasedPackIds.includes(packId);

          if (!alreadyOwned) {
            set((state) => ({
              purchasedPackIds: [...state.purchasedPackIds, packId],
            }));

            // If it's a video mode feature, use togglePackSelection to handle exclusivity
            if (
              packId === "single-video" ||
              packId === "two-video" ||
              packId === "four-video"
            ) {
              togglePackSelection(packId);
            } else {
              set((state) => ({
                selectedPackIds: [...state.selectedPackIds, packId],
              }));
              get().randomizeVideo();
            }
          } else {
            increaseItemLevel(packId);
          }
          return true;
        }
        return false;
      },

      togglePackSelection: (packId) => {
        const { selectedPackIds } = get();
        const item = SHOP_ITEMS.find((i) => i.id === packId);
        if (!item) return;

        // Handle exclusive video count features
        if (packId === "single-video") {
          if (selectedPackIds.includes("single-video")) return; // Always keep one selected
          set({
            selectedPackIds: [
              ...selectedPackIds.filter(
                (id) => id !== "two-video" && id !== "four-video"
              ),
              "single-video",
            ],
            videoCount: 1,
          });
          get().randomizeVideo();
          return;
        }

        if (packId === "two-video") {
          if (selectedPackIds.includes("two-video")) return; // Always keep one selected
          set({
            selectedPackIds: [
              ...selectedPackIds.filter(
                (id) => id !== "single-video" && id !== "four-video"
              ),
              "two-video",
            ],
            videoCount: 2,
          });
          get().randomizeVideo();
          return;
        }

        if (packId === "four-video") {
          if (selectedPackIds.includes("four-video")) return;
          set({
            selectedPackIds: [
              ...selectedPackIds.filter(
                (id) => id !== "single-video" && id !== "two-video"
              ),
              "four-video",
            ],
            videoCount: 4,
          });
          get().randomizeVideo();
          return;
        }

        if (selectedPackIds.includes(packId)) {
          // If it's a standard pack, don't allow deselecting the last one
          if (item.category === "pack") {
            const selectedPacks = selectedPackIds.filter((id) => {
              const shopItem = SHOP_ITEMS.find((i) => i.id === id);
              return shopItem?.category === "pack";
            });

            if (selectedPacks.length <= 1) return;
          }

          set({
            selectedPackIds: selectedPackIds.filter((id) => id !== packId),
          });
          get().randomizeVideo();
        } else {
          set({ selectedPackIds: [...selectedPackIds, packId] });
          get().randomizeVideo();
        }
      },

      setAura: (amount) =>
        set((state) => ({
          aura: amount,
          lifetimeAura: Math.max(state.lifetimeAura, amount),
        })),
    }),
    {
      name: "rotcode-storage",
      partialize: (state) => ({
        aura: state.aura,
        lifetimeAura: state.lifetimeAura,
        completedProblemIds: state.completedProblemIds,
        currentProblemId: state.currentProblemId,
        isVimMode: state.isVimMode,
        userSolutions: state.userSolutions,
        fontSize: state.fontSize,
        videoCount: state.videoCount,
        purchasedPackIds: state.purchasedPackIds,
        selectedPackIds: state.selectedPackIds,
        itemLevels: state.itemLevels,
      }),
    }
  )
);
