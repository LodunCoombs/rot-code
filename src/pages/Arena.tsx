import React, { useState, useEffect, useMemo } from "react";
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
} from "lucide-react";
import { useStore } from "../store/useStore";
import { CodeEditor } from "../components/CodeEditor";
import { VideoPlayer } from "../components/VideoPlayer";
import { PROBLEMS } from "../data/problems";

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
    videoCount,
    setVideoCount,
  } = useStore();

  const currentProblem = useMemo(
    () => PROBLEMS.find((p) => p.id === currentProblemId) || PROBLEMS[0],
    [currentProblemId]
  );

  const [code, setCode] = useState(
    userSolutions[currentProblem.id] || currentProblem.defaultCode
  );
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
  } | null>(null);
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

  // Reset code when problem changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCode(userSolutions[currentProblem.id] || currentProblem.defaultCode);
    setResult(null);
    setTestResult(null);
    setLogs([]);
    setActiveTab("results");
  }, [currentProblem, userSolutions]);

  // Randomize video on mount
  useEffect(() => {
    randomizeVideo();
  }, [randomizeVideo]);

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
      "Low Aura": 1000,
      "Mid Aura": 2000,
      "High Aura": 3000,
      "Gigachad Aura": 5000,
    };
    const rewardAmount =
      difficultyAuraMap[
        currentProblem.difficulty as keyof typeof difficultyAuraMap
      ] || 1000;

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
      decreaseAura(100);
      const failureMessage = "ERROR: Execution Timed Out (2s). -100 AURA";
      setResult({
        success: false,
        message: failureMessage,
      });
      setTestResult({
        success: false,
        message: failureMessage,
      });
      setTimeout(() => setResult(null), 4000);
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
        const firstTime = markProblemComplete(currentProblem.id, rewardAmount);
        const successMessage = firstTime
          ? `ACCEPTED! +${rewardAmount.toLocaleString()} AURA`
          : "ACCEPTED! (Aura already claimed)";

        setResult({
          success: true,
          message: successMessage,
        });
        setTestResult({
          success: true,
          message: successMessage,
          passedCount,
          totalCount,
        });
      } else {
        decreaseAura(100);
        const failureMessage = error
          ? `Error: ${error}. -100 AURA`
          : `Wrong Answer. -100 AURA`;

        setResult({
          success: false,
          message: failureMessage,
        });
        setTestResult({
          success: false,
          message: failureMessage,
          passedCount,
          totalCount,
          firstFailure,
        });
      }

      setTimeout(() => setResult(null), 4000);
    };

    worker.onerror = (err) => {
      clearTimeout(timeoutId);
      worker.terminate();
      decreaseAura(100);
      const failureMessage = `Worker Error: ${err.message}. -100 AURA`;
      setResult({
        success: false,
        message: failureMessage,
      });
      setTestResult({
        success: false,
        message: failureMessage,
      });
      setTimeout(() => setResult(null), 4000);
    };

    worker.postMessage({
      code,
      funcName,
      testCases: currentProblem.testCases,
    });
  };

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
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-neutral-800 rounded-lg text-neutral-400 transition-colors cursor-pointer"
          >
            <LayoutList size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          {isSidebarOpen && (
            <div className="px-4 mb-4 text-xs font-bold text-neutral-500 uppercase tracking-widest">
              Problems ({completedProblemIds.length}/{PROBLEMS.length})
            </div>
          )}
          <div className="flex flex-col gap-1 px-2">
            {PROBLEMS.map((p) => {
              const isCompleted = completedProblemIds.includes(p.id);
              const isActive = currentProblem.id === p.id;
              const colors = getDifficultyColor(p.difficulty);

              return (
                <button
                  key={p.id}
                  onClick={() => setCurrentProblem(p.id)}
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
                    <div className="flex-1 text-left">
                      <div className="text-sm font-bold truncate">
                        {p.title}
                      </div>
                      <div className="text-[10px] opacity-50 font-mono">
                        {p.difficulty}
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Problem & Brain Rot */}
        <div className="w-1/2 flex flex-col border-r border-neutral-800 relative">
          {/* Result Overlay */}
          {result && (
            <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-50 pointer-events-none">
              <div
                className={`px-6 py-3 rounded-full font-bold text-lg flex items-center gap-2 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300 ${
                  result.success
                    ? "bg-green-500 text-black shadow-[0_0_30px_rgba(34,197,94,0.4)]"
                    : "bg-red-600 text-white shadow-[0_0_30px_rgba(220,38,38,0.4)]"
                }`}
              >
                {result.success ? <CheckCircle /> : <XCircle />}
                {result.message}
              </div>
            </div>
          )}

          <div className="flex-1 bg-neutral-900 p-8 overflow-y-auto scrollbar-thin">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-4xl font-black tracking-tight text-white mb-2">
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
              <div className="flex items-center gap-1 text-yellow-400 font-mono bg-yellow-400/10 px-4 py-2 rounded-2xl border border-yellow-400/20 shadow-[0_0_20px_rgba(250,204,21,0.1)]">
                <Zap size={20} className="fill-yellow-400" />
                <span className="text-xl font-bold">
                  {aura.toLocaleString()}
                </span>
              </div>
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
                onClick={() => setActiveTab("results")}
                className={`px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors border-b-2 cursor-pointer ${
                  activeTab === "results"
                    ? "border-green-500 text-green-500"
                    : "border-transparent text-neutral-500 hover:text-neutral-300"
                }`}
              >
                Results
              </button>
              <button
                onClick={() => setActiveTab("console")}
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
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setVideoCount(videoCount === 1 ? 2 : 1)}
                  className="bg-neutral-800 hover:bg-neutral-700 text-neutral-400 px-4 py-3 rounded-xl font-bold text-xs uppercase transition-all cursor-pointer"
                >
                  {videoCount === 1 ? "Double Video" : "Single Video"}
                </button>
                <button
                  onClick={handleRunCode}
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
    </div>
  );
};
