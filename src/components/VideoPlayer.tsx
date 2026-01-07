import React, { useState, useEffect } from "react";
import { RefreshCw } from "lucide-react";

const BRAIN_ROT_VIDEOS = [
  "https://www.youtube.com/watch?v=u7kdVe8q5zs", // Minecraft
  "https://www.youtube.com/watch?v=Xo16J6fT1bE", // Subway
  "https://www.youtube.com/watch?v=lcPTDc9vHkE", // Slime
];

// Helper to get YouTube ID from URL
const getYoutubeId = (url: string) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
};

export const VideoPlayer: React.FC = () => {
  const [videoUrl, setVideoUrl] = useState(
    () => BRAIN_ROT_VIDEOS[Math.floor(Math.random() * BRAIN_ROT_VIDEOS.length)]
  );
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsClient(true);
  }, []);

  const randomizeVideo = () => {
    let newUrl;
    do {
      newUrl =
        BRAIN_ROT_VIDEOS[Math.floor(Math.random() * BRAIN_ROT_VIDEOS.length)];
    } while (newUrl === videoUrl && BRAIN_ROT_VIDEOS.length > 1);
    setVideoUrl(newUrl);
  };

  if (!isClient) return <div className="w-full h-full bg-black" />;

  const videoId = getYoutubeId(videoUrl);

  return (
    <div className="w-full h-full relative bg-black group overflow-hidden">
      {videoId ? (
        <div className="absolute inset-0 pointer-events-none scale-110">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1`}
            title="Brain Rot"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            style={{ width: "100%", height: "100%", pointerEvents: "none" }}
          />
        </div>
      ) : (
        <div className="text-white text-xs p-4">Invalid Video ID</div>
      )}

      {/* Overlay to block clicks on the iframe */}
      <div className="absolute inset-0 z-10 bg-transparent" />

      {/* Skip Button */}
      <button
        onClick={randomizeVideo}
        className="absolute bottom-4 right-4 z-20 bg-black/60 hover:bg-white/20 text-white p-2 rounded-full backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 border border-white/10"
      >
        <RefreshCw size={20} />
      </button>

      {/* Debug Info */}
      <div className="absolute top-2 right-2 z-0 text-[10px] text-green-500 font-mono opacity-20">
        ID: {videoId}
      </div>
    </div>
  );
};
