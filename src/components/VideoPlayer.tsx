import React, { useState, useEffect } from "react";
import { RefreshCw, Volume2, VolumeX } from "lucide-react";
import { useStore } from "../store/useStore";

// Helper to get YouTube ID from URL
const getYoutubeId = (url: string) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
};

export const VideoPlayer: React.FC = () => {
  const {
    videoUrls,
    videoStartTimes,
    randomizeVideo,
    mutedVideos,
    toggleMute,
  } = useStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
  }, []);

  // Effect to sync mute state whenever videos change or mute state is toggled
  useEffect(() => {
    if (!isClient) return;

    videoUrls.forEach((_, index) => {
      const isMuted = mutedVideos[index] ?? true;
      const iframe = document.getElementById(
        `youtube-iframe-${index}`
      ) as HTMLIFrameElement;

      if (iframe && iframe.contentWindow) {
        const sendMuteCommand = () => {
          iframe.contentWindow?.postMessage(
            JSON.stringify({
              event: "command",
              func: isMuted ? "mute" : "unMute",
              args: [],
            }),
            "*"
          );
        };

        // Try sending immediately
        sendMuteCommand();
        // Also send after a short delay to catch videos that are still initializing
        const timeout = setTimeout(sendMuteCommand, 1000);
        return () => clearTimeout(timeout);
      }
    });
  }, [videoUrls, mutedVideos, isClient]);

  if (!isClient) return <div className="w-full h-full bg-black" />;

  const handleToggleMute = (index: number) => {
    toggleMute(index);
    // The useEffect will handle sending the postMessage
  };

  return (
    <div className="w-full h-full relative bg-black group overflow-hidden">
      <div
        className={`w-full h-full grid gap-1 ${
          videoUrls.length > 1 ? "grid-rows-2" : "grid-rows-1"
        }`}
      >
        {videoUrls.map((url, index) => {
          const videoId = getYoutubeId(url);
          if (!videoId) return null;

          const isMuted = mutedVideos[index] ?? true;

          return (
            <div
              key={`${videoId}-${index}`}
              className="relative overflow-hidden w-full h-full bg-black flex items-center justify-center"
            >
              <div className="w-full h-full flex items-center justify-center relative">
                <iframe
                  id={`youtube-iframe-${index}`}
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1&enablejsapi=1&start=${
                    videoStartTimes[index] || 0
                  }`}
                  title={`Brain Rot ${index + 1}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  className="w-full h-full pointer-events-none"
                />

                {/* Individual Mute Toggle */}
                <button
                  onClick={() => handleToggleMute(index)}
                  className="absolute bottom-2 left-2 z-30 bg-black/60 hover:bg-black/80 text-white p-2 rounded-xl backdrop-blur-md transition-all border border-white/20 shadow-lg cursor-pointer flex items-center justify-center"
                  title={isMuted ? "Unmute" : "Mute"}
                >
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
              </div>

              {/* Overlay to block clicks on individual iframes (except our custom buttons) */}
              <div className="absolute inset-0 z-10 bg-transparent pointer-events-none" />
            </div>
          );
        })}
      </div>

      {/* Skip Button */}
      <button
        onClick={randomizeVideo}
        className="absolute bottom-4 right-4 z-20 bg-black/60 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-md transition-all border border-white/10 cursor-pointer shadow-lg"
      >
        <RefreshCw size={20} />
      </button>
    </div>
  );
};
