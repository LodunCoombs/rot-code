import React, { useState, useEffect, useRef, useCallback, memo } from "react";
import { RefreshCw, Volume2, VolumeX } from "lucide-react";
import { useStore } from "../store/useStore";
import { playSound, SOUNDS } from "../utils/sounds";

declare global {
  interface Window {
    YT: typeof YT;
    onYouTubeIframeAPIReady: () => void;
  }
}

// Helper to get YouTube ID from URL
const getYoutubeId = (url: string) => {
  const regExp =
    /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|watch\/|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
};

interface VideoSlotProps {
  index: number;
  url: string;
  startTime: number;
  isMuted: boolean;
  onToggleMute: (index: number) => void;
  onVideoEnd: (index: number) => void;
}

const VideoSlot = memo(
  ({
    index,
    url,
    startTime,
    isMuted,
    onToggleMute,
    onVideoEnd,
  }: VideoSlotProps) => {
    const playerRef = useRef<YT.Player | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isPlayerReady, setIsPlayerReady] = useState(false);
    const [isBuffering, setIsBuffering] = useState(true);
    const lastVideoIdRef = useRef<string | null>(null);
    const lastStartTimeRef = useRef<number | null>(null);
    const bufferingTimeoutRef = useRef<number | null>(null);

    const onPlayerStateChange = useCallback(
      (event: YT.OnStateChangeEvent) => {
        // Clear any existing buffering timeout
        if (bufferingTimeoutRef.current) {
          clearTimeout(bufferingTimeoutRef.current);
          bufferingTimeoutRef.current = null;
        }

        if (event.data === window.YT.PlayerState.PLAYING) {
          setIsBuffering(false);
        } else if (
          event.data === window.YT.PlayerState.BUFFERING ||
          event.data === -1 // UNSTARTED
        ) {
          setIsBuffering(true);
          // If it stays buffering/unstarted for too long (5s), try to force play or skip
          bufferingTimeoutRef.current = window.setTimeout(() => {
            if (playerRef.current) {
              console.log("Video stuck, attempting recovery...");
              playerRef.current.playVideo();
              // If still stuck after another 5s, randomize
              bufferingTimeoutRef.current = window.setTimeout(() => {
                const state = playerRef.current?.getPlayerState();
                if (state === window.YT.PlayerState.BUFFERING || state === -1) {
                  console.log("Video still stuck, skipping...");
                  onVideoEnd(index);
                }
              }, 5000);
            }
          }, 5000);
        } else if (event.data === window.YT.PlayerState.ENDED) {
          onVideoEnd(index);
        }

        // Help with browser autoplay blocks
        if (
          !isMuted &&
          (event.data === window.YT.PlayerState.PAUSED || event.data === -1)
        ) {
          event.target.playVideo();
        }
      },
      [index, onVideoEnd, isMuted]
    );

    const initPlayer = useCallback(
      (videoId: string, initialMute: boolean, initialStart: number) => {
        if (!window.YT || !window.YT.Player || !containerRef.current) return;

        if (!playerRef.current) {
          setIsPlayerReady(false);
          lastVideoIdRef.current = videoId;
          lastStartTimeRef.current = initialStart;
          playerRef.current = new window.YT.Player(containerRef.current, {
            videoId: videoId,
            playerVars: {
              autoplay: 1,
              mute: initialMute ? 1 : 0,
              controls: 0,
              modestbranding: 1,
              rel: 0,
              iv_load_policy: 3,
              disablekb: 1,
              enablejsapi: 1,
              start: initialStart,
              origin: window.location.origin,
            },
            events: {
              onReady: (event) => {
                setIsPlayerReady(true);
                if (!initialMute) {
                  event.target.unMute();
                }
                event.target.playVideo();
              },
              onStateChange: onPlayerStateChange,
              onError: (e) => {
                console.error("YouTube Player Error:", e.data);
                onVideoEnd(index);
              },
            },
          });
        }
      },
      [index, onPlayerStateChange, onVideoEnd]
    );

    // 1. Initial Setup Effect
    useEffect(() => {
      const videoId = getYoutubeId(url);
      if (!videoId) return;

      const setup = () => {
        if (window.YT && window.YT.Player) {
          initPlayer(videoId, isMuted, startTime);
          return true;
        }
        return false;
      };

      if (!setup()) {
        const interval = setInterval(() => {
          if (setup()) clearInterval(interval);
        }, 100);
        return () => clearInterval(interval);
      }
    }, [initPlayer, isMuted, startTime, url]);

    // 2. Video Loading Effect (Re-use player)
    useEffect(() => {
      const videoId = getYoutubeId(url);
      if (!videoId || !playerRef.current || !isPlayerReady) return;

      if (
        lastVideoIdRef.current !== videoId ||
        lastStartTimeRef.current !== startTime
      ) {
        lastVideoIdRef.current = videoId;
        lastStartTimeRef.current = startTime;
        try {
          playerRef.current.loadVideoById({
            videoId: videoId,
            startSeconds: startTime,
          });
          // After loading, ensure it's playing and mute state is correct
          if (isMuted) {
            playerRef.current.mute();
          } else {
            playerRef.current.unMute();
            playerRef.current.playVideo();
          }
        } catch (e) {
          console.error("Error loading video:", e);
        }
      }
    }, [url, startTime, isPlayerReady, isMuted]);

    // 3. Mute Sync Effect
    useEffect(() => {
      if (!playerRef.current || !isPlayerReady) return;

      try {
        if (isMuted) {
          playerRef.current.mute();
        } else {
          playerRef.current.unMute();
          playerRef.current.playVideo();
        }
      } catch (e) {
        console.error("Error syncing mute:", e);
      }
    }, [isMuted, isPlayerReady]);

    // 4. Cleanup Effect
    useEffect(() => {
      return () => {
        if (bufferingTimeoutRef.current) {
          clearTimeout(bufferingTimeoutRef.current);
        }
        if (playerRef.current) {
          try {
            playerRef.current.destroy();
          } catch (e) {
            console.error("Error destroying player:", e);
          }
          playerRef.current = null;
        }
      };
    }, []);

    const [shouldPulse, setShouldPulse] = useState(true);

    useEffect(() => {
      const timer = setTimeout(() => {
        setShouldPulse(false);
      }, 7000); // Pulse for 7 seconds on load
      return () => clearTimeout(timer);
    }, []);

    return (
      <div className="relative overflow-hidden w-full h-full bg-black flex items-center justify-center">
        <div className="w-full h-full flex items-center justify-center relative">
          <div
            ref={containerRef}
            className="w-full h-full pointer-events-none"
          />
          <div className="absolute inset-0 z-10" />

          {isBuffering && (
            <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 backdrop-blur-sm transition-all duration-500">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-white/10 border-t-white rounded-full animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <RefreshCw size={24} className="text-white animate-pulse" />
                </div>
              </div>
            </div>
          )}

          <button
            onClick={() => onToggleMute(index)}
            className={`absolute bottom-2 left-2 z-30 p-2 rounded-xl backdrop-blur-md transition-all shadow-lg cursor-pointer flex items-center justify-center ${
              shouldPulse && isMuted
                ? "animate-pulse scale-125 bg-white/20 border-2 border-white"
                : "bg-black/60 hover:bg-black/80 text-white border border-white/20"
            }`}
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
        </div>
      </div>
    );
  }
);

VideoSlot.displayName = "VideoSlot";

export const VideoPlayer: React.FC = () => {
  const videoUrls = useStore((state) => state.videoUrls);
  const videoStartTimes = useStore((state) => state.videoStartTimes);
  const randomizeVideo = useStore((state) => state.randomizeVideo);
  const randomizeSingleVideo = useStore((state) => state.randomizeSingleVideo);
  const mutedVideos = useStore((state) => state.mutedVideos);
  const toggleMute = useStore((state) => state.toggleMute);
  const [isClient, setIsClient] = useState(false);
  const [shouldPulse, setShouldPulse] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);

    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
    }

    const timer = setTimeout(() => {
      setShouldPulse(false);
    }, 7000); // Pulse for 7 seconds on load
    return () => clearTimeout(timer);
  }, []);

  if (!isClient) return <div className="w-full h-full bg-black" />;

  return (
    <div className="w-full h-full relative bg-black group overflow-hidden">
      <div
        className={`w-full h-full grid gap-1 ${
          videoUrls.length === 1
            ? "grid-cols-1 grid-rows-1"
            : videoUrls.length === 2
            ? "grid-cols-1 grid-rows-2"
            : "grid-cols-2 grid-rows-2"
        }`}
      >
        {videoUrls.map((url, index) => (
          <VideoSlot
            key={`${index}-${url}-${videoStartTimes[index]}`} // Force remount on any change
            index={index}
            url={url}
            startTime={videoStartTimes[index] || 0}
            isMuted={mutedVideos[index] ?? true}
            onToggleMute={toggleMute}
            onVideoEnd={randomizeSingleVideo}
          />
        ))}
      </div>

      <button
        onClick={() => {
          playSound(SOUNDS.CLICK);
          randomizeVideo();
        }}
        className={`absolute bottom-4 right-4 z-20 p-2 rounded-full backdrop-blur-md transition-all border shadow-lg cursor-pointer ${
          shouldPulse
            ? "animate-pulse bg-black border-white text-white"
            : "bg-black/60 hover:bg-white/20 text-white border-white/10"
        }`}
        title="Skip All Videos"
      >
        <RefreshCw size={20} />
      </button>
    </div>
  );
};
