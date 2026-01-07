import React, { useState } from "react";
import { Zap, Play, CheckCircle, XCircle } from "lucide-react";
import { useStore } from "../store/useStore";
import { CodeEditor } from "../components/CodeEditor";
import { VideoPlayer } from "../components/VideoPlayer";
import { PROBLEMS } from "../data/problems";

export const Arena: React.FC = () => {
  const {
    aura,
    increaseAura,
    decreaseAura,
    isVimMode,
    toggleVimMode,
    randomizeVideo,
  } = useStore();
  const [currentProblem] = useState(PROBLEMS[0]);
  const [code, setCode] = useState(currentProblem.defaultCode);
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);

  const handleRunCode = () => {
    // Every submission triggers a video change for maximum brain rot
    randomizeVideo();

    try {
      // 1. Prepare the function
      // We wrap the user code to extract the function
      // This is a naive implementation for the hackathon/MVP vibe

      const userFunc = new Function(`
        ${code}
        return twoSum;
      `)();

      // 2. Run test cases
      let allPassed = true;
      for (const testCase of currentProblem.testCases) {
        const [nums, target] = testCase.input;
        const expected = JSON.stringify(
          [...testCase.output].sort((a: number, b: number) => a - b)
        );

        const result = userFunc(nums, target);
        const actual = JSON.stringify(
          Array.isArray(result)
            ? [...result].sort((a: number, b: number) => a - b)
            : []
        );

        if (actual !== expected) {
          allPassed = false;
          throw new Error(
            `Failed: Input [${nums}, ${target}] -> Expected ${expected}, got ${actual}`
          );
        }
      }

      if (allPassed) {
        increaseAura(1000);
        setResult({ success: true, message: "ACCEPTED! +1000 AURA" });
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Unknown error";
      decreaseAura(500);
      setResult({
        success: false,
        message: `Runtime Error: ${errorMessage}. -500 AURA`,
      });
    }

    // Clear result after 3 seconds
    setTimeout(() => setResult(null), 3000);
  };

  return (
    <div className="h-screen w-screen bg-neutral-900 text-white flex overflow-hidden font-sans">
      {/* Result Overlay */}
      {result && (
        <div className="absolute top-10 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
          <div
            className={`px-6 py-3 rounded-full font-bold text-xl flex items-center gap-2 shadow-[0_0_20px_rgba(0,0,0,0.5)] ${
              result.success
                ? "bg-green-500 text-black"
                : "bg-red-600 text-white"
            }`}
          >
            {result.success ? <CheckCircle /> : <XCircle />}
            {result.message}
          </div>
        </div>
      )}

      {/* Left Panel: Problem & Brain Rot */}
      <div className="w-1/2 flex flex-col border-r border-neutral-800 relative">
        <div className="flex-1 bg-neutral-900 p-6 overflow-y-auto scrollbar-thin">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
              {currentProblem.title}
            </h2>
            <div className="flex items-center gap-1 text-yellow-400 font-mono bg-yellow-400/10 px-3 py-1 rounded-full border border-yellow-400/20">
              <Zap size={16} className="fill-yellow-400" />
              <span>{aura.toLocaleString()} Aura</span>
            </div>
          </div>

          <div className="prose prose-invert max-w-none mb-8">
            <p className="text-lg text-neutral-300">
              {currentProblem.description}
            </p>
          </div>

          <div className="space-y-4">
            {currentProblem.examples.map((ex, i) => (
              <div
                key={i}
                className="bg-neutral-800/50 p-4 rounded-lg border border-neutral-800"
              >
                <div className="text-sm font-mono text-neutral-400 mb-1">
                  Example {i + 1}
                </div>
                <div className="font-mono text-sm">
                  <div className="mb-1">
                    <span className="text-blue-400">Input:</span> {ex.input}
                  </div>
                  <div>
                    <span className="text-green-400">Output:</span> {ex.output}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Brain Rot Player Container */}
        <div className="h-[35%] bg-black relative border-t-4 border-neutral-800">
          <div className="absolute top-2 left-2 z-10 bg-black/50 px-2 py-1 rounded text-xs text-white/50 font-mono pointer-events-none">
            Dopamine Injection System v1.0
          </div>
          <VideoPlayer />
        </div>
      </div>

      {/* Right Panel: Code Editor */}
      <div className="w-1/2 flex flex-col bg-[#1e1e1e]">
        <div className="h-14 bg-[#1e1e1e] border-b border-[#333] flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="ml-2 font-mono text-sm text-neutral-400">
              solution.js
            </span>
          </div>

          <div className="flex gap-3">
            <button
              onClick={toggleVimMode}
              className={`px-3 py-1.5 rounded text-xs font-bold transition-all ${
                isVimMode
                  ? "bg-blue-600 text-white shadow-[0_0_10px_rgba(37,99,235,0.5)]"
                  : "bg-neutral-700 text-neutral-400 hover:bg-neutral-600"
              }`}
            >
              VIM: {isVimMode ? "ON" : "OFF"}
            </button>

            <button
              onClick={handleRunCode}
              className="px-6 py-1.5 bg-green-600 hover:bg-green-500 text-black font-black text-sm rounded flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(22,163,74,0.4)] hover:shadow-[0_0_20px_rgba(22,163,74,0.6)] active:scale-95"
            >
              <Play size={16} className="fill-black" />
              RUN
            </button>
          </div>
        </div>

        <div className="flex-1 relative">
          <CodeEditor
            initialCode={code}
            onChange={(value) => setCode(value || "")}
          />
        </div>
      </div>
    </div>
  );
};
