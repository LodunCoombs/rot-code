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
  videoStartTimes: number[];
  videoCount: number;
  mutedVideos: Record<number, boolean>;
  setVideoCount: (count: number) => void;
  toggleMute: (index: number) => void;
  randomizeVideo: () => void;
  randomizeSingleVideo: (index: number) => void;
}

const BRAIN_ROT_VIDEOS = [
  { url: "https://www.youtube.com/watch?v=u7kdVe8q5zs", duration: 1852 }, // Minecraft Parkour
  { url: "https://www.youtube.com/watch?v=Xo16J6fT1bE", duration: 555 }, // Subway
  { url: "https://www.youtube.com/watch?v=lcPTDc9vHkE", duration: 1200 }, // Slime
  { url: "https://www.youtube.com/watch?v=N1nnCsqS8vg", duration: 1240 }, // Roblox Parkour
  { url: "https://www.youtube.com/watch?v=noLL5xy0UnU", duration: 1801 }, // Bedwars Gameplay
  { url: "https://www.youtube.com/watch?v=49R3ZQd3DIw", duration: 139 }, // Gigachad Montage
  { url: "https://www.youtube.com/watch?v=cm-Cyyx2V_s", duration: 56 }, // Mobile Ads Be Like (Minecraft)
  { url: "https://www.youtube.com/watch?v=7DsDL3T3gmU", duration: 87 }, // How Sweats Play Cold War
  { url: "https://www.youtube.com/watch?v=aXAtheKVubk", duration: 70 }, // Italian Brainrot
  { url: "https://www.youtube.com/watch?v=L1fFCnb_SUk", duration: 3602 }, // Sora AI Videos Compliation
  { url: "https://www.youtube.com/watch?v=AFqksA1YDNM", duration: 924 }, // Only Up Speedrun
  { url: "https://www.youtube.com/watch?v=OMm_-TlFdRQ", duration: 490 }, // BeamNG.drive Wipeout Course
  { url: "https://www.youtube.com/watch?v=VahKXgW2nXc", duration: 3703 }, // Hydraulic Press Compliation
  { url: "https://www.youtube.com/watch?v=etp46Aca_UM", duration: 4212 }, // Kinetic Sand Cutting
  { url: "https://www.youtube.com/watch?v=uOAvgzd8M6Y", duration: 9225 }, // Skibidi Toilet Episodes
  { url: "https://www.youtube.com/watch?v=qlg_9XVVkj4", duration: 1085 }, // Geometry Dash (Lobotomy Dash)
  { url: "https://www.youtube.com/watch?v=Lixl3-jz7k8", duration: 4034 }, // CSGO Surfing
  { url: "https://www.youtube.com/watch?v=KipjW4NNbro", duration: 98151 }, // Power Wash Simulator
  { url: "https://www.youtube.com/watch?v=M-6fjWFEHbE", duration: 77 }, // Falling Through Years of Minecraft
  { url: "https://www.youtube.com/watch?v=nOOrK9KBQBY", duration: 368 }, // Galaxy Collapse WhiteCat Osu!
  { url: "https://www.youtube.com/watch?v=4DLKNVcYOvY", duration: 515 }, // Teardown Black Hole
  { url: "https://www.youtube.com/watch?v=jQviW9MlQZg", duration: 339 }, // Count Masters Mobile Game
  { url: "https://www.youtube.com/watch?v=jskhmfC-wh4", duration: 322 }, // Beat Saber Camelia Ghost Expert Plus
  { url: "https://www.youtube.com/watch?v=DsSbjQYFo1A", duration: 630 }, // Cluster Truck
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

      videoUrls: [BRAIN_ROT_VIDEOS[0].url],
      videoStartTimes: [0],
      videoCount: 1,
      mutedVideos: {},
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
        const { videoCount, videoUrls } = get();
        const newUrls: string[] = [];
        const newStartTimes: number[] = [];
        let availablePool = [...BRAIN_ROT_VIDEOS];

        for (let i = 0; i < videoCount; i++) {
          if (availablePool.length === 0) break;

          const currentVideoInSlot = videoUrls[i];
          const poolForThisSlot = availablePool.filter(
            (v) => v.url !== currentVideoInSlot
          );

          const activePool =
            poolForThisSlot.length > 0 ? poolForThisSlot : availablePool;

          const randomIndex = Math.floor(Math.random() * activePool.length);
          const selectedVideo = activePool[randomIndex];

          newUrls.push(selectedVideo.url);

          // Pick a random start time within the first 90% of the video
          const maxStart = Math.floor(selectedVideo.duration * 0.9);
          newStartTimes.push(Math.floor(Math.random() * maxStart));

          availablePool = availablePool.filter(
            (v) => v.url !== selectedVideo.url
          );
        }

        set({ videoUrls: newUrls, videoStartTimes: newStartTimes });
      },

      randomizeSingleVideo: (index) => {
        const { videoUrls, videoStartTimes } = get();
        const availablePool = BRAIN_ROT_VIDEOS.filter(
          (v) => !videoUrls.includes(v.url)
        );

        if (availablePool.length === 0) return;

        const randomIndex = Math.floor(Math.random() * availablePool.length);
        const selectedVideo = availablePool[randomIndex];

        const newUrls = [...videoUrls];
        const newStartTimes = [...videoStartTimes];

        newUrls[index] = selectedVideo.url;
        const maxStart = Math.floor(selectedVideo.duration * 0.9);
        newStartTimes[index] = Math.floor(Math.random() * maxStart);

        set({ videoUrls: newUrls, videoStartTimes: newStartTimes });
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
