import React from "react";
import { useNavigate } from "react-router-dom";
import { Brain, Zap } from "lucide-react";
import { playSound, SOUNDS } from "../utils/sounds";

export const Landing: React.FC = () => {
  const navigate = useNavigate();

  const handleEnter = () => {
    playSound(SOUNDS.ENTER_ROT);
    setTimeout(() => {
      navigate("/arena");
    }, 100);
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Chaos */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 animate-bounce text-9xl">
          🧠
        </div>
        <div className="absolute bottom-20 right-20 animate-pulse text-9xl">
          🧟
        </div>
        <div className="absolute top-1/2 left-1/3 animate-spin text-9xl">
          🌀
        </div>
      </div>

      <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 mb-8 text-center z-10 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">
        RotCode
      </h1>

      <p className="text-xl md:text-2xl text-neutral-400 mb-12 text-center max-w-2xl z-10">
        The only coding platform optimized for your{" "}
        <span className="text-yellow-400 font-bold">
          fried dopamine receptors
        </span>
        .
      </p>

      <button
        onClick={handleEnter}
        className="group relative px-8 py-4 bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xl rounded-full transform hover:scale-110 transition-all duration-200 shadow-[0_0_30px_rgba(250,204,21,0.6)] flex items-center gap-2 cursor-pointer"
      >
        <Zap className="w-6 h-6 fill-black group-hover:animate-ping" />
        ENTER THE ROT
        <Brain className="w-6 h-6 group-hover:rotate-180 transition-transform duration-500" />
      </button>

      <div className="mt-16 text-sm text-neutral-600">
        Warning: May cause a decreased attention span.
      </div>
    </div>
  );
};
