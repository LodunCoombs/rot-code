import React, { useState, useEffect } from "react";
import { RefreshCw } from "lucide-react";
import { useStore } from "../store/useStore";

// Helper to get YouTube ID from URL
const getYoutubeId = (url: string) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
};

export const VideoPlayer: React.FC = () => {
  const { videoUrls, randomizeVideo } = useStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
  }, []);

  if (!isClient) return <div className="w-full h-full bg-black" />;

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

          return (
            <div
              key={`${videoId}-${index}`}
              className="relative overflow-hidden w-full h-full bg-black"
            >
              <div className="absolute inset-0 pointer-events-none scale-[1.3] flex items-center justify-center">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1&enablejsapi=1`}
                  title={`Brain Rot ${index + 1}`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  style={{
                    width: "100%",
                    height: "100%",
                    pointerEvents: "none",
                    aspectRatio: "9/16",
                    objectFit: "cover",
                  }}
                />
              </div>
              {/* Overlay to block clicks on individual iframes */}
              <div className="absolute inset-0 z-10 bg-transparent" />
            </div>
          );
        })}
      </div>

      {/* Skip Button */}
      <button
        onClick={randomizeVideo}
        className="absolute bottom-4 right-4 z-20 bg-black/60 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 border border-white/10"
      >
        <RefreshCw size={20} />
      </button>

      {/* Debug Info */}
      <div className="absolute top-2 right-2 z-0 text-[10px] text-green-500 font-mono opacity-20">
        IDS: {videoUrls.map((u) => getYoutubeId(u)).join(", ")}
      </div>
    </div>
  );
};
