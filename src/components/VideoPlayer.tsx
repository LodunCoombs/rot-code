import React, { useState, useEffect, useRef, useCallback, memo } from "react";
import { RefreshCw, Volume2, VolumeX } from "lucide-react";
import { useStore } from "../store/useStore";

declare global {
  interface Window {
    YT: typeof YT;
    onYouTubeIframeAPIReady: () => void;
  }
}

// Helper to get YouTube ID from URL
const getYoutubeId = (url: string) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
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

    const onPlayerStateChange = useCallback(
      (event: YT.OnStateChangeEvent) => {
        if (event.data === window.YT.PlayerState.ENDED) {
          onVideoEnd(index);
        }
      },
      [index, onVideoEnd]
    );

    const initPlayer = useCallback(
      (videoId: string) => {
        if (!window.YT || !window.YT.Player || !containerRef.current) return;

        if (playerRef.current) {
          try {
            playerRef.current.destroy();
          } catch (e) {
            console.error("Error destroying player:", e);
          }
          playerRef.current = null;
        }

        setIsPlayerReady(false);
        playerRef.current = new window.YT.Player(containerRef.current, {
          videoId: videoId,
          playerVars: {
            autoplay: 1,
            mute: isMuted ? 1 : 0,
            controls: 0,
            modestbranding: 1,
            rel: 0,
            iv_load_policy: 3,
            disablekb: 1,
            enablejsapi: 1,
            start: startTime,
          },
          events: {
            onReady: () => {
              setIsPlayerReady(true);
            },
            onStateChange: onPlayerStateChange,
          },
        });
      },
      [isMuted, onPlayerStateChange, startTime]
    );

    useEffect(() => {
      const videoId = getYoutubeId(url);
      if (!videoId) return;

      if (window.YT && window.YT.Player && !playerRef.current) {
        initPlayer(videoId);
      } else if (!window.YT || !window.YT.Player) {
        const checkAPI = setInterval(() => {
          if (window.YT && window.YT.Player) {
            initPlayer(videoId);
            clearInterval(checkAPI);
          }
        }, 100);
        return () => clearInterval(checkAPI);
      }

      return () => {
        if (playerRef.current) {
          try {
            playerRef.current.destroy();
          } catch (e) {
            console.error("Error destroying player:", e);
          }
          playerRef.current = null;
          setIsPlayerReady(false);
        }
      };
    }, []); // Only init on mount and destroy on unmount

    // Effect for loading new videos or syncing state when player becomes ready
    useEffect(() => {
      const videoId = getYoutubeId(url);
      if (!videoId || !playerRef.current || !isPlayerReady) return;

      try {
        const currentVideoId = playerRef.current.getVideoData?.()?.video_id;

        if (currentVideoId !== videoId) {
          playerRef.current.loadVideoById({
            videoId: videoId,
            startSeconds: startTime,
          });
        }

        if (isMuted) {
          playerRef.current.mute();
        } else {
          playerRef.current.unMute();
        }
      } catch (e) {
        console.error("Error loading video:", e);
      }
    }, [url, startTime, isPlayerReady, isMuted]);

    return (
      <div className="relative overflow-hidden w-full h-full bg-black flex items-center justify-center">
        <div className="w-full h-full flex items-center justify-center relative">
          <div
            ref={containerRef}
            className="w-full h-full pointer-events-none"
          />
          <div className="absolute inset-0 z-10" />

          <button
            onClick={() => onToggleMute(index)}
            className="absolute bottom-2 left-2 z-30 bg-black/60 hover:bg-black/80 text-white p-2 rounded-xl backdrop-blur-md transition-all border border-white/20 shadow-lg cursor-pointer flex items-center justify-center"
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

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);

    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName("script")[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
    }
  }, []);

  if (!isClient) return <div className="w-full h-full bg-black" />;

  return (
    <div className="w-full h-full relative bg-black group overflow-hidden">
      <div
        className={`w-full h-full grid gap-1 ${
          videoUrls.length > 1 ? "grid-rows-2" : "grid-rows-1"
        }`}
      >
        {videoUrls.map((url, index) => (
          <VideoSlot
            key={index} // Using index as key is fine here because the number of slots is stable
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
        onClick={randomizeVideo}
        className="absolute bottom-4 right-4 z-20 bg-black/60 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-md transition-all border border-white/10 cursor-pointer shadow-lg"
      >
        <RefreshCw size={20} />
      </button>
    </div>
  );
};
