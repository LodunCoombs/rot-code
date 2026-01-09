import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Zap,
  Play,
  CheckCircle,
  XCircle,
  Terminal,
  Info,
  LayoutList,
  Trophy,
  Plus,
  Minus,
  ShoppingCart,
  RotateCcw,
  AlertTriangle,
  Search,
  X,
} from "lucide-react";
import { useStore } from "../store/useStore";
import { CodeEditor } from "../components/CodeEditor";
import { VideoPlayer } from "../components/VideoPlayer";
import { Shop } from "../components/Shop";
import { PROBLEMS } from "../data/problems";
import { playSound, SOUNDS } from "../utils/sounds";
import confetti from "canvas-confetti";

export const Arena: React.FC = () => {
  const {
    aura,
    decreaseAura,
    isVimMode,
    toggleVimMode,
    randomizeVideo,
    currentProblemId,
    markProblemComplete,
    completedProblemIds,
    setCurrentProblem,
    userSolutions,
    setUserSolution,
    fontSize,
    setFontSize,
    videoUrls,
    increaseAura,
    purchasedPackIds,
  } = useStore();

  const currentProblem = useMemo(
    () => PROBLEMS.find((p) => p.id === currentProblemId) || PROBLEMS[0],
    [currentProblemId]
  );

  const [code, setCode] = useState(
    userSolutions[currentProblem.id] || currentProblem.defaultCode
  );
  const [testResult, setTestResult] = useState<{
    success: boolean;
    message: string;
    passedCount?: number;
    totalCount?: number;
    firstFailure?: {
      input: string;
      expected: string;
      actual: string;
    };
  } | null>(null);
  const [logs, setLogs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"results" | "console">("results");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [auraDelta, setAuraDelta] = useState<number | null>(null);
  const [showAuraDelta, setShowAuraDelta] = useState(false);
  const prevAuraRef = useRef(aura);

  // Reset code when problem changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCode(userSolutions[currentProblem.id] || currentProblem.defaultCode);
    setTestResult(null);
    setLogs([]);
    setActiveTab("results");
  }, [currentProblem, userSolutions]);

  // Randomize video on mount
  useEffect(() => {
    randomizeVideo();
  }, [randomizeVideo]);

  useEffect(() => {
    const prev = prevAuraRef.current;
    if (aura !== prev) {
      const delta = aura - prev;
      if (delta !== 0) {
        setAuraDelta(delta);
        setShowAuraDelta(true);
        setTimeout(() => setShowAuraDelta(false), 1500);
      }
      prevAuraRef.current = aura;
    }
  }, [aura]);

  // Passive Aura income: base pack income * permanent video multiplier
  useEffect(() => {
    const intervalTime = purchasedPackIds.includes("gigachad") ? 2500 : 5000;

    const interval = setInterval(() => {
      let baseIncome = 0;
      if (purchasedPackIds.includes("gamers-brainrot")) baseIncome += 5;
      if (purchasedPackIds.includes("cat-memes")) baseIncome += 10;
      if (purchasedPackIds.includes("ai-chaos")) baseIncome += 20;

      // Permanent multiplier based on highest video slot purchased
      let videoMultiplier = 1;
      if (purchasedPackIds.includes("four-video")) {
        videoMultiplier = 4;
      } else if (purchasedPackIds.includes("two-video")) {
        videoMultiplier = 2;
      }

      const totalIncome = baseIncome * videoMultiplier;

      if (totalIncome > 0) {
        increaseAura(totalIncome);
      }
    }, intervalTime);
    return () => clearInterval(interval);
  }, [purchasedPackIds, increaseAura]);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Low Aura":
        return {
          bg: "bg-green-500",
          text: "text-green-500",
          border: "border-green-500/20",
          lightBg: "bg-green-500/10",
          lightText: "text-green-400",
          dimBg: "bg-green-500/20",
        };
      case "Mid Aura":
        return {
          bg: "bg-yellow-500",
          text: "text-yellow-500",
          border: "border-yellow-500/20",
          lightBg: "bg-yellow-500/10",
          lightText: "text-yellow-400",
          dimBg: "bg-yellow-500/20",
        };
      case "High Aura":
        return {
          bg: "bg-red-500",
          text: "text-red-500",
          border: "border-red-500/20",
          lightBg: "bg-red-500/10",
          lightText: "text-red-400",
          dimBg: "bg-red-500/20",
        };
      case "Gigachad Aura":
        return {
          bg: "bg-fuchsia-500",
          text: "text-fuchsia-500",
          border: "border-fuchsia-500/20",
          lightBg: "bg-fuchsia-500/10",
          lightText: "text-fuchsia-400",
          dimBg: "bg-fuchsia-500/20",
        };
      default:
        return {
          bg: "bg-neutral-500",
          text: "text-neutral-500",
          border: "border-neutral-500/20",
          lightBg: "bg-neutral-500/10",
          lightText: "text-neutral-400",
          dimBg: "bg-neutral-500/20",
        };
    }
  };

  const handleRunCode = () => {
    randomizeVideo();
    setLogs([]);
    setActiveTab("results");

    const difficultyAuraMap = {
      "Low Aura": 10000,
      "Mid Aura": 20000,
      "High Aura": 30000,
      "Gigachad Aura": 50000,
    };
    const baseReward =
      difficultyAuraMap[
        currentProblem.difficulty as keyof typeof difficultyAuraMap
      ] || 10000;

    let rewardMultiplier = 1.0;
    if (purchasedPackIds.includes("oddly-satisfying")) rewardMultiplier += 0.1;
    if (purchasedPackIds.includes("meme-vault")) rewardMultiplier += 0.2;

    const rewardAmount = Math.floor(baseReward * rewardMultiplier);

    const funcNameMatch = currentProblem.defaultCode.match(/function\s+(\w+)/);
    const funcName = funcNameMatch ? funcNameMatch[1] : "";

    // Create worker
    const worker = new Worker(
      new URL("../workers/codeRunner.ts", import.meta.url),
      {
        type: "module",
      }
    );

    const timeoutId = setTimeout(() => {
      worker.terminate();
      decreaseAura(1000);
      playSound(SOUNDS.WRONG);
      const failureMessage = "ERROR: Execution Timed Out (2s). -1,000 AURA";
      setTestResult({
        success: false,
        message: failureMessage,
      });
    }, 2000);

    worker.onmessage = (e) => {
      clearTimeout(timeoutId);
      worker.terminate();

      const {
        success,
        error,
        logs: workerLogs,
        passedCount,
        totalCount,
        firstFailure,
      } = e.data;
      setLogs(workerLogs);

      if (success) {
        playSound(SOUNDS.CORRECT);

        const duration = 1.5 * 1000;
        const end = Date.now() + duration;
        const colors = ["#22c55e", "#10b981", "#ffffff"];

        (function frame() {
          confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.6 },
            colors: colors,
            startVelocity: 100,
          });
          confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.6 },
            colors: colors,
            startVelocity: 100,
          });

          if (Date.now() < end) {
            requestAnimationFrame(frame);
          }
        })();

        const firstTime = markProblemComplete(currentProblem.id, rewardAmount);
        const successMessage = firstTime
          ? `ACCEPTED! +${rewardAmount.toLocaleString()} AURA`
          : "ACCEPTED! (Aura already claimed)";

        setTestResult({
          success: true,
          message: successMessage,
          passedCount,
          totalCount,
        });
      } else {
        playSound(SOUNDS.WRONG);
        decreaseAura(1000);
        const failureMessage = error
          ? `Error: ${error}. -1,000 AURA`
          : `Wrong Answer. -1,000 AURA`;

        setTestResult({
          success: false,
          message: failureMessage,
          passedCount,
          totalCount,
          firstFailure,
        });
      }
    };

    worker.onerror = (err) => {
      clearTimeout(timeoutId);
      worker.terminate();
      playSound(SOUNDS.WRONG);
      decreaseAura(1000);
      const failureMessage = `Worker Error: ${err.message}. -1,000 AURA`;
      setTestResult({
        success: false,
        message: failureMessage,
      });
    };

    worker.postMessage({
      code,
      funcName,
      testCases: currentProblem.testCases,
    });
  };

  const handleResetCode = () => {
    setCode(currentProblem.defaultCode);
    setUserSolution(currentProblem.id, currentProblem.defaultCode);
    setIsResetModalOpen(false);
  };

  const filteredProblems = useMemo(() => {
    return PROBLEMS.filter(
      (p) =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.difficulty.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="h-screen w-screen bg-neutral-900 text-white flex overflow-hidden font-sans">
      {/* Sidebar */}
      <div
        className={`bg-black border-r border-neutral-800 flex flex-col transition-all duration-300 ease-in-out ${
          isSidebarOpen ? "w-72" : "w-16"
        }`}
      >
        <div
          className={`h-16 flex items-center border-b border-neutral-800 ${
            isSidebarOpen ? "px-4 justify-between" : "justify-center"
          }`}
        >
          {isSidebarOpen && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center font-bold text-black shadow-[0_0_15px_rgba(34,197,94,0.3)]">
                RC
              </div>
              <span className="font-black tracking-tighter text-xl">
                ROTCODE
              </span>
            </div>
          )}
          <button
            onClick={() => {
              playSound(SOUNDS.CLICK);
              setIsSidebarOpen(!isSidebarOpen);
            }}
            className="p-2 hover:bg-neutral-800 rounded-lg text-neutral-400 transition-colors cursor-pointer"
          >
            <LayoutList size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          {isSidebarOpen && (
            <>
              <div className="px-4 mb-4 text-xs font-bold text-neutral-500 uppercase tracking-widest flex justify-between items-center">
                <span>
                  Problems ({completedProblemIds.length}/{PROBLEMS.length})
                </span>
              </div>

              {/* Search Bar */}
              <div className="px-4 mb-4">
                <div className="relative group">
                  <Search
                    size={14}
                    className={`absolute left-3 top-1/2 -translate-y-1/2 transition-colors ${
                      searchQuery
                        ? "text-green-500"
                        : "text-neutral-600 group-hover:text-neutral-400"
                    }`}
                  />
                  <input
                    type="text"
                    placeholder="Search problems..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-neutral-900/50 border border-neutral-800 rounded-xl py-2 pl-9 pr-8 text-xs focus:outline-none focus:border-green-500/50 focus:ring-1 focus:ring-green-500/20 transition-all placeholder:text-neutral-700"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-neutral-800 rounded-md text-neutral-500 hover:text-neutral-300 transition-colors"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              </div>
            </>
          )}

          <div className="flex flex-col gap-1 px-2">
            {filteredProblems.length > 0
              ? filteredProblems.map((p) => {
                  const isCompleted = completedProblemIds.includes(p.id);
                  const isActive = currentProblem.id === p.id;
                  const colors = getDifficultyColor(p.difficulty);

                  return (
                    <button
                      key={p.id}
                      onClick={() => {
                        playSound(SOUNDS.CLICK);
                        setCurrentProblem(p.id);
                      }}
                      className={`group flex items-center p-3 rounded-xl transition-all cursor-pointer ${
                        isSidebarOpen ? "gap-3" : "justify-center"
                      } ${
                        isActive
                          ? `${colors.lightBg} ${colors.lightText} border ${colors.border}`
                          : "text-neutral-400 hover:bg-neutral-800 hover:text-neutral-200"
                      }`}
                    >
                      <div
                        className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold transition-all ${
                          isCompleted
                            ? `${colors.dimBg} ${colors.text}`
                            : isActive
                            ? `${colors.bg} text-black`
                            : `${colors.lightBg} ${colors.lightText} opacity-40 group-hover:opacity-100`
                        }`}
                      >
                        {isCompleted ? <Trophy size={16} /> : p.title.charAt(0)}
                      </div>
                      {isSidebarOpen && (
                        <div className="flex-1 text-left min-w-0">
                          <div className="text-sm font-bold whitespace-normal break-words leading-tight">
                            {p.title}
                          </div>
                          <div className="text-[10px] opacity-50 font-mono">
                            {p.difficulty}
                          </div>
                        </div>
                      )}
                    </button>
                  );
                })
              : isSidebarOpen && (
                  <div className="px-4 py-8 text-center">
                    <div className="w-12 h-12 bg-neutral-900 rounded-2xl flex items-center justify-center mx-auto mb-3 text-neutral-700">
                      <Search size={20} />
                    </div>
                    <p className="text-xs font-bold text-neutral-600 uppercase tracking-widest">
                      No brain rot found
                    </p>
                    <p className="text-[10px] text-neutral-700 mt-1">
                      Try a different keyword
                    </p>
                  </div>
                )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Problem & Brain Rot */}
        <div className="w-1/2 flex flex-col border-r border-neutral-800 relative">
          <div className="flex-1 bg-neutral-900 p-8 overflow-y-auto scrollbar-thin">
            <div className="flex justify-between items-start mb-6 gap-8">
              <div className="flex-1 min-w-0 max-w-[65%]">
                <h2 className="text-4xl font-black tracking-tight text-white mb-2 break-words">
                  {currentProblem.title}
                </h2>
                <div className="flex gap-2">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
                      currentProblem.difficulty === "Low Aura"
                        ? "bg-green-500/20 text-green-500"
                        : currentProblem.difficulty === "Mid Aura"
                        ? "bg-yellow-500/20 text-yellow-500"
                        : currentProblem.difficulty === "High Aura"
                        ? "bg-red-500/20 text-red-500"
                        : "bg-fuchsia-500/20 text-fuchsia-500 shadow-[0_0_10px_rgba(217,70,239,0.3)]"
                    }`}
                  >
                    {currentProblem.difficulty}
                  </span>
                  {completedProblemIds.includes(currentProblem.id) && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 uppercase tracking-wider">
                      Completed
                    </span>
                  )}
                </div>
              </div>
              <div className="relative">
                <div
                  className={`flex items-center gap-1 text-yellow-400 font-mono bg-yellow-400/10 px-4 py-2 rounded-2xl border border-yellow-400/20 shadow-[0_0_20px_rgba(250,204,21,0.1)] transition-transform ${
                    showAuraDelta ? "scale-105 ring-2 ring-yellow-400/40" : ""
                  }`}
                >
                  <Zap size={20} className="fill-yellow-400" />
                  <span className="text-xl font-bold">
                    {aura === 0 ? "You have no Aura" : aura.toLocaleString()}
                  </span>
                </div>
                {showAuraDelta && auraDelta !== null && (
                  <div
                    className={`absolute -top-3 right-0 px-2 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      auraDelta > 0
                        ? "bg-green-500 text-black"
                        : "bg-red-600 text-white"
                    }`}
                  >
                    {auraDelta > 0
                      ? `+${auraDelta.toLocaleString()}`
                      : `-${Math.abs(auraDelta).toLocaleString()}`}
                  </div>
                )}
              </div>
              <button
                onClick={() => {
                  playSound(SOUNDS.CLICK);
                  setIsShopOpen(true);
                }}
                className="flex items-center gap-2.5 bg-gradient-to-r from-green-400 to-emerald-600 hover:from-green-300 hover:to-emerald-500 text-black px-6 py-3 rounded-2xl font-black text-sm transition-all shadow-[0_0_25px_rgba(34,197,94,0.3)] hover:shadow-[0_0_35px_rgba(34,197,94,0.5)] hover:scale-105 active:scale-95 cursor-pointer border border-green-300/20 group/shop"
              >
                <ShoppingCart
                  size={20}
                  className="group-hover/shop:rotate-12 transition-transform"
                />
                SHOP
              </button>
            </div>

            <div className="prose prose-invert max-w-none mb-12">
              <p className="text-xl text-neutral-400 leading-relaxed whitespace-pre-wrap font-medium">
                {currentProblem.description}
              </p>

              <h3 className="text-xl font-black mt-12 mb-6 flex items-center gap-2 uppercase tracking-tighter text-neutral-500">
                <Info size={20} />
                Test Examples
              </h3>
              <div className="grid gap-4">
                {currentProblem.examples.map((ex, i) => (
                  <div
                    key={i}
                    className="bg-black/40 rounded-2xl p-6 border border-neutral-800 hover:border-neutral-700 transition-colors"
                  >
                    <div className="text-xs font-bold text-neutral-600 uppercase tracking-widest mb-4">
                      Case #{i + 1}
                    </div>
                    <div className="grid gap-3 font-mono text-sm">
                      <div className="flex gap-4">
                        <span className="text-neutral-500 w-16">INPUT</span>
                        <code className="text-green-400">{ex.input}</code>
                      </div>
                      <div className="flex gap-4">
                        <span className="text-neutral-500 w-16">OUTPUT</span>
                        <code className="text-blue-400">{ex.output}</code>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Brain Rot Video Section */}
          <div className="h-[45%] bg-black border-t border-neutral-800 relative group">
            <VideoPlayer />
          </div>
        </div>

        {/* Right Panel: Editor & Output */}
        <div className="w-1/2 flex flex-col bg-neutral-950">
          <div className="flex-1 min-h-0 relative">
            <CodeEditor
              initialCode={code}
              onChange={(val) => {
                const newCode = val || "";
                setCode(newCode);
                setUserSolution(currentProblem.id, newCode);
              }}
            />
          </div>

          {/* Tabbed Output Section */}
          <div className="h-1/3 border-t border-neutral-800 flex flex-col bg-neutral-900/50">
            <div className="flex border-b border-neutral-800 px-4">
              <button
                onClick={() => {
                  playSound(SOUNDS.CLICK);
                  setActiveTab("results");
                }}
                className={`px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors border-b-2 cursor-pointer ${
                  activeTab === "results"
                    ? "border-green-500 text-green-500"
                    : "border-transparent text-neutral-500 hover:text-neutral-300"
                }`}
              >
                Results
              </button>
              <button
                onClick={() => {
                  playSound(SOUNDS.CLICK);
                  setActiveTab("console");
                }}
                className={`px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors border-b-2 flex items-center gap-2 cursor-pointer ${
                  activeTab === "console"
                    ? "border-green-500 text-green-500"
                    : "border-transparent text-neutral-500 hover:text-neutral-300"
                }`}
              >
                <Terminal size={14} />
                Console
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 font-mono text-sm lg:text-base">
              {activeTab === "results" ? (
                <div className="space-y-4">
                  {!testResult && (
                    <div className="text-neutral-600 flex items-center gap-2">
                      <Play size={14} />
                      Waiting for brain execution...
                    </div>
                  )}
                  {testResult && (
                    <div
                      className={`p-4 rounded-xl border ${
                        testResult.success
                          ? "bg-green-500/10 border-green-500/20 text-green-400"
                          : "bg-red-500/10 border-red-500/20 text-red-400"
                      }`}
                    >
                      <div className="font-black mb-1 flex items-center gap-2">
                        {testResult.success ? (
                          <CheckCircle size={16} />
                        ) : (
                          <XCircle size={16} />
                        )}
                        {testResult.success ? "SUCCESS" : "WRONG ANSWER"}
                      </div>
                      <div className="mb-2 text-xs lg:text-sm opacity-80">
                        {testResult.message}
                      </div>

                      {testResult.totalCount !== undefined && (
                        <div className="mt-4 flex flex-col gap-3">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-2 bg-neutral-800 rounded-full overflow-hidden">
                              <div
                                className={`h-full transition-all duration-500 ${
                                  testResult.success
                                    ? "bg-green-500"
                                    : "bg-red-500"
                                }`}
                                style={{
                                  width: `${
                                    (testResult.passedCount! /
                                      testResult.totalCount!) *
                                    100
                                  }%`,
                                }}
                              />
                            </div>
                            <span className="text-xs font-bold font-mono">
                              {testResult.passedCount}/{testResult.totalCount}{" "}
                              PASSED
                            </span>
                          </div>

                          {!testResult.success && testResult.firstFailure && (
                            <div className="bg-black/40 rounded-lg p-4 border border-red-500/10 space-y-3 font-mono text-xs lg:text-sm">
                              <div className="flex flex-col gap-1">
                                <span className="text-neutral-500 uppercase text-[10px] font-bold">
                                  Last Input
                                </span>
                                <code className="text-neutral-200">
                                  {testResult.firstFailure.input}
                                </code>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div className="flex flex-col gap-1">
                                  <span className="text-neutral-500 uppercase text-[10px] font-bold">
                                    Expected
                                  </span>
                                  <code className="text-green-400">
                                    {testResult.firstFailure.expected}
                                  </code>
                                </div>
                                <div className="flex flex-col gap-1">
                                  <span className="text-neutral-500 uppercase text-[10px] font-bold">
                                    Actual
                                  </span>
                                  <code className="text-red-400">
                                    {testResult.firstFailure.actual}
                                  </code>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-2">
                  {logs.length > 0 ? (
                    logs.map((log, i) => (
                      <div
                        key={i}
                        className="flex gap-4 text-neutral-300 group"
                      >
                        <span className="text-neutral-700 select-none">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1">{log}</span>
                      </div>
                    ))
                  ) : (
                    <div className="text-neutral-600 italic">
                      No logs emitted. Use console.log() to debug your aura.
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="p-6 bg-neutral-900 border-t border-neutral-800 flex justify-between items-center">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2 bg-neutral-800/50 p-1 rounded-lg border border-neutral-700/50">
                  <button
                    onClick={() => setFontSize(Math.max(8, fontSize - 1))}
                    className="p-1.5 hover:bg-neutral-800 rounded-md text-neutral-400 transition-colors cursor-pointer"
                    title="Decrease Font Size"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="text-[10px] font-bold font-mono text-neutral-500 min-w-[20px] text-center uppercase tracking-tighter">
                    {fontSize}px
                  </span>
                  <button
                    onClick={() => setFontSize(Math.min(72, fontSize + 1))}
                    className="p-1.5 hover:bg-neutral-800 rounded-md text-neutral-400 transition-colors cursor-pointer"
                    title="Increase Font Size"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                <button
                  onClick={toggleVimMode}
                  className={`text-[10px] font-bold px-3 py-2 rounded-lg border transition-all uppercase tracking-wider cursor-pointer ${
                    isVimMode
                      ? "bg-blue-500/20 border-blue-500 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                      : "bg-neutral-800/50 border-neutral-700/50 text-neutral-500 hover:text-neutral-300"
                  }`}
                >
                  VIM MODE: {isVimMode ? "ON" : "OFF"}
                </button>

                <button
                  onClick={() => {
                    playSound(SOUNDS.CLICK);
                    setIsResetModalOpen(true);
                  }}
                  className="flex items-center gap-2 text-[10px] font-bold px-3 py-2 rounded-lg border bg-neutral-800/50 border-neutral-700/50 text-neutral-500 hover:text-red-400 hover:border-red-500/50 transition-all uppercase tracking-wider cursor-pointer"
                  title="Reset to Starter Code"
                >
                  <RotateCcw size={14} />
                  Reset
                </button>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    playSound(SOUNDS.CLICK);
                    handleRunCode();
                  }}
                  className="bg-green-600 hover:bg-green-500 text-white px-8 py-3 rounded-xl font-black uppercase tracking-tighter flex items-center gap-3 transition-all active:scale-95 shadow-[0_0_30px_rgba(22,163,74,0.3)] hover:shadow-[0_0_40px_rgba(22,163,74,0.5)] cursor-pointer"
                >
                  <Play size={20} fill="currentColor" />
                  Run Code
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Shop isOpen={isShopOpen} onClose={() => setIsShopOpen(false)} />

      {/* Reset Confirmation Modal */}
      {isResetModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsResetModalOpen(false)}
          />
          <div className="relative bg-neutral-900 border border-neutral-800 rounded-3xl p-8 max-w-md w-full shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-red-500/20 rounded-2xl flex items-center justify-center mb-6 text-red-500">
                <AlertTriangle size={32} />
              </div>
              <h3 className="text-2xl font-black mb-2 uppercase tracking-tight">
                Are you cooked?
              </h3>
              <p className="text-neutral-400 mb-8">
                This will reset your current code back to the starter code. You
                will lose all your progress on this problem.
              </p>
              <div className="flex gap-3 w-full">
                <button
                  onClick={() => setIsResetModalOpen(false)}
                  className="flex-1 px-6 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 font-bold transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleResetCode}
                  className="flex-1 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] cursor-pointer"
                >
                  Reset Code
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
