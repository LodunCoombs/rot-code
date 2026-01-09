import React from "react";
import {
  ShoppingCart,
  Film,
  X,
  Zap,
  Check,
  Lock,
  Power,
  Crown,
  Sparkles,
  Layout,
} from "lucide-react";
import { useStore } from "../store/useStore";
import { SHOP_ITEMS } from "../data/shopItems";
import { playSound, SOUNDS } from "../utils/sounds";

interface ShopProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Shop: React.FC<ShopProps> = ({ isOpen, onClose }) => {
  const {
    aura,
    purchasedPackIds,
    selectedPackIds,
    buyPack,
    togglePackSelection,
    setAura,
  } = useStore();
  const [auraDelta, setAuraDelta] = React.useState<number | null>(null);
  const [showAuraDelta, setShowAuraDelta] = React.useState(false);
  const prevAuraRef = React.useRef(aura);

  const selectedPacksCount = selectedPackIds.filter((id) => {
    const item = SHOP_ITEMS.find((i) => i.id === id);
    return item?.category === "pack";
  }).length;

  React.useEffect(() => {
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="bg-neutral-900 border border-neutral-800 w-full max-w-4xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-8 border-b border-neutral-800 flex items-center justify-between bg-neutral-900/50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-500 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.3)]">
              <ShoppingCart className="text-black" size={24} />
            </div>
            <div>
              <h2 className="text-3xl font-black tracking-tighter uppercase">
                Dopamine Store
              </h2>
              <p className="text-neutral-500 font-medium">
                Exchange your Aura for more brain rot
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            {/* Aura Cheat for testing */}
            <div className="flex flex-col items-end gap-1">
              <span className="text-[10px] font-black text-neutral-600 uppercase tracking-widest">
                Aura Debug
              </span>
              <input
                type="number"
                value={aura}
                onChange={(e) => setAura(parseInt(e.target.value) || 0)}
                className="w-24 bg-black/40 border border-neutral-800 rounded-lg px-2 py-1 text-xs font-mono text-neutral-400 focus:outline-none focus:border-neutral-600 transition-colors"
              />
            </div>

            <div className="relative">
              <div
                className={`flex items-center gap-2 text-yellow-400 font-mono bg-yellow-400/10 px-6 py-3 rounded-2xl border border-yellow-400/20 transition-transform ${
                  showAuraDelta ? "scale-105 ring-2 ring-yellow-400/40" : ""
                }`}
              >
                <Zap size={20} className="fill-yellow-400" />
                <span className="text-2xl font-black">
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
                onClose();
              }}
              className="p-3 hover:bg-neutral-800 rounded-2xl text-neutral-400 transition-colors cursor-pointer"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-12">
          {/* Standard Packs Section */}
          <section>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <Film className="text-neutral-500" size={20} />
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-neutral-500">
                  Standard Packs
                </h3>
              </div>
              <div className="flex items-center gap-2 text-green-500/50">
                <Sparkles size={14} />
                <span className="text-[10px] font-bold uppercase tracking-widest">
                  Benefits are permanent once purchased
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SHOP_ITEMS.filter(
                (item) => item.category === "pack" && item.id !== "gigachad"
              ).map((item) => {
                const isOwned = purchasedPackIds.includes(item.id);
                const isSelected = selectedPackIds.includes(item.id);
                const canAfford = aura >= item.cost;
                const canDeselect =
                  item.category === "feature" ||
                  selectedPacksCount > 1 ||
                  !isSelected;

                return (
                  <div
                    key={item.id}
                    className={`group relative bg-neutral-800/50 border p-6 rounded-2xl transition-all ${
                      isOwned
                        ? isSelected
                          ? "border-green-500/30"
                          : "border-red-500/30 grayscale-[0.5] opacity-80"
                        : "border-neutral-800 hover:border-neutral-600"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl border flex items-center justify-center group-hover:scale-110 transition-transform ${
                          isOwned
                            ? isSelected
                              ? "bg-green-500/10 border-green-500/20"
                              : "bg-red-500/10 border-red-500/20"
                            : "bg-neutral-900 border-neutral-800"
                        }`}
                      >
                        {isOwned ? (
                          <Check
                            className={
                              isSelected ? "text-green-500" : "text-red-500"
                            }
                            size={24}
                          />
                        ) : (
                          item.icon
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex flex-col">
                            <h4
                              className={`font-bold text-lg transition-colors whitespace-normal break-words leading-tight ${
                                isOwned
                                  ? isSelected
                                    ? "text-green-400"
                                    : "text-red-400/70"
                                  : ""
                              }`}
                            >
                              {item.name}
                            </h4>
                            {item.benefit && (
                              <span className="text-[10px] font-black text-green-500/80 uppercase tracking-widest mt-0.5">
                                {item.benefit}
                              </span>
                            )}
                          </div>
                          {isOwned ? (
                            <div className="flex items-center gap-2">
                              {!isSelected && (
                                <span className="text-[10px] font-black px-2 py-1 rounded bg-red-500/10 text-red-500 uppercase tracking-widest border border-red-500/20">
                                  Disabled
                                </span>
                              )}
                              {isSelected && (
                                <span className="text-[10px] font-black px-2 py-1 rounded bg-green-500/20 text-green-400 uppercase tracking-widest border border-green-500/20">
                                  Active
                                </span>
                              )}
                            </div>
                          ) : (
                            <div
                              className={`flex items-center gap-1 font-mono text-sm font-bold ${
                                canAfford
                                  ? "text-yellow-400"
                                  : "text-neutral-600"
                              }`}
                            >
                              <Zap
                                size={14}
                                className={
                                  canAfford
                                    ? "fill-yellow-400"
                                    : "fill-neutral-600"
                                }
                              />
                              {item.cost.toLocaleString()}
                            </div>
                          )}
                        </div>
                        <p className="text-sm text-neutral-500 leading-snug">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {isOwned ? (
                      <button
                        onClick={() => {
                          playSound(SOUNDS.CLICK);
                          togglePackSelection(item.id);
                        }}
                        disabled={!canDeselect}
                        className={`mt-4 w-full py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                          isSelected
                            ? canDeselect
                              ? "bg-neutral-800 text-neutral-400 hover:bg-red-500/10 hover:text-red-500 border border-neutral-700 hover:border-red-500/20 cursor-pointer"
                              : "bg-neutral-800 text-neutral-600 cursor-not-allowed border border-neutral-700"
                            : "bg-neutral-800 text-neutral-400 hover:bg-green-500/10 hover:text-green-500 border border-neutral-700 hover:border-green-500/20 cursor-pointer"
                        }`}
                      >
                        <Power size={14} />
                        {isSelected
                          ? canDeselect
                            ? "Disable Pack"
                            : "Last Pack Active"
                          : "Enable Pack"}
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          playSound(SOUNDS.CLICK);
                          buyPack(item.id, item.cost);
                        }}
                        disabled={!canAfford}
                        className={`mt-4 w-full py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all transform translate-y-2 group-hover:translate-y-0 duration-300 flex items-center justify-center gap-2 ${
                          canAfford
                            ? "bg-white text-black hover:bg-green-500 cursor-pointer opacity-0 group-hover:opacity-100"
                            : "bg-neutral-800 text-neutral-600 cursor-not-allowed opacity-40"
                        }`}
                      >
                        {!canAfford && <Lock size={14} />}
                        {canAfford ? "Unlock Pack" : "Insufficient Aura"}
                      </button>
                    )}
                  </div>
                );
              })}

              {/* Special row for Gigachad Exclusive at the bottom */}
              {SHOP_ITEMS.filter((item) => item.id === "gigachad").map(
                (item) => {
                  const isOwned = purchasedPackIds.includes(item.id);
                  const isSelected = selectedPackIds.includes(item.id);
                  const canAfford = aura >= item.cost;
                  const canDeselect =
                    item.category === "feature" ||
                    selectedPacksCount > 1 ||
                    !isSelected;

                  return (
                    <div
                      key={item.id}
                      className={`group relative md:col-span-2 bg-gradient-to-br from-purple-900/10 to-black border-2 p-6 rounded-3xl transition-all duration-500 ${
                        isOwned
                          ? isSelected
                            ? "border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.1)]"
                            : "border-purple-900/20 grayscale-[0.5] opacity-80"
                          : "border-purple-900/20 hover:border-purple-500/30"
                      }`}
                    >
                      <div className="flex flex-col md:flex-row md:items-center gap-6">
                        <div
                          className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center group-hover:scale-105 transition-transform duration-500 ${
                            isOwned
                              ? isSelected
                                ? "bg-purple-500/10 border-purple-500/30"
                                : "bg-purple-900/5 border-purple-900/10"
                              : "bg-neutral-900 border-purple-900/20"
                          }`}
                        >
                          <Crown
                            className={`w-7 h-7 ${
                              isOwned && isSelected
                                ? "text-purple-400"
                                : "text-purple-900"
                            }`}
                          />
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex flex-col">
                              <h4 className="text-xl font-black tracking-tight text-white group-hover:text-purple-400 transition-colors whitespace-normal break-words leading-tight">
                                {item.name}
                              </h4>
                              {item.benefit && (
                                <span className="text-[10px] font-black text-purple-400 uppercase tracking-widest mt-0.5">
                                  {item.benefit}
                                </span>
                              )}
                            </div>
                            {!isOwned && (
                              <div
                                className={`flex items-center gap-2 font-mono text-lg font-black ${
                                  canAfford
                                    ? "text-purple-400"
                                    : "text-neutral-700"
                                }`}
                              >
                                <Zap
                                  size={18}
                                  className={
                                    canAfford
                                      ? "fill-purple-400"
                                      : "fill-neutral-700"
                                  }
                                />
                                {item.cost.toLocaleString()}
                              </div>
                            )}
                          </div>
                          <p className="text-sm text-neutral-500 leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        <div className="md:w-56">
                          {isOwned ? (
                            <button
                              onClick={() => {
                                playSound(SOUNDS.CLICK);
                                togglePackSelection(item.id);
                              }}
                              disabled={!canDeselect}
                              className={`w-full py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                                isSelected
                                  ? canDeselect
                                    ? "bg-purple-600/20 text-purple-400 hover:bg-red-500/20 hover:text-red-400 border border-purple-500/30 hover:border-red-500/30 cursor-pointer"
                                    : "bg-neutral-800 text-neutral-600 cursor-not-allowed border border-neutral-700"
                                  : "bg-neutral-800 text-neutral-400 hover:bg-purple-600/20 hover:text-purple-400 border border-neutral-700 hover:border-purple-500/30 cursor-pointer"
                              }`}
                            >
                              <Power size={14} />
                              {isSelected
                                ? canDeselect
                                  ? "Disable Elite"
                                  : "Active Elite"
                                : "Enable Elite"}
                            </button>
                          ) : (
                            <button
                              onClick={() => {
                                playSound(SOUNDS.CLICK);
                                buyPack(item.id, item.cost);
                              }}
                              disabled={!canAfford}
                              className={`w-full py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                                canAfford
                                  ? "bg-purple-600 text-white hover:bg-purple-500 hover:scale-105 cursor-pointer shadow-lg shadow-purple-600/20"
                                  : "bg-neutral-800 text-neutral-600 cursor-not-allowed opacity-50"
                              }`}
                            >
                              {canAfford ? (
                                <>
                                  <Sparkles size={14} />
                                  Unlock Elite Status
                                </>
                              ) : (
                                <>
                                  <Lock size={14} />
                                  Insufficient Aura
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </section>

          {/* Upgrades Section */}
          <section>
            <div className="flex items-center gap-3 mb-8">
              <Layout className="text-neutral-500" size={20} />
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-neutral-500">
                System Upgrades
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SHOP_ITEMS.filter(
                (item) =>
                  item.category === "feature" && item.id !== "four-video"
              ).map((item) => {
                const isOwned = purchasedPackIds.includes(item.id);
                const isSelected = selectedPackIds.includes(item.id);
                const canAfford = aura >= item.cost;

                return (
                  <div
                    key={item.id}
                    className={`group relative bg-neutral-800/50 border p-6 rounded-2xl transition-all ${
                      isOwned
                        ? isSelected
                          ? "border-blue-500/30"
                          : "border-neutral-800"
                        : "border-neutral-800 hover:border-neutral-600"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl border flex items-center justify-center group-hover:scale-110 transition-transform ${
                          isOwned
                            ? isSelected
                              ? "bg-blue-500/10 border-blue-500/20"
                              : "bg-neutral-900 border-neutral-800"
                            : "bg-neutral-900 border-neutral-800"
                        }`}
                      >
                        {isOwned ? (
                          <Check
                            className={
                              isSelected ? "text-blue-500" : "text-neutral-500"
                            }
                            size={24}
                          />
                        ) : (
                          item.icon
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex flex-col">
                            <h4
                              className={`font-bold text-lg transition-colors whitespace-normal break-words leading-tight ${
                                isOwned && isSelected ? "text-blue-400" : ""
                              }`}
                            >
                              {item.name}
                            </h4>
                            {item.benefit && (
                              <span className="text-[10px] font-black text-blue-500/80 uppercase tracking-widest mt-0.5">
                                {item.benefit}
                              </span>
                            )}
                          </div>
                          {isOwned ? (
                            <div className="flex items-center gap-2">
                              {isSelected && (
                                <span className="text-[10px] font-black px-2 py-1 rounded bg-green-500/20 text-green-400 uppercase tracking-widest border border-green-500/20">
                                  Selected
                                </span>
                              )}
                            </div>
                          ) : (
                            <div
                              className={`flex items-center gap-1 font-mono text-sm font-bold ${
                                canAfford
                                  ? "text-yellow-400"
                                  : "text-neutral-600"
                              }`}
                            >
                              <Zap
                                size={14}
                                className={
                                  canAfford
                                    ? "fill-yellow-400"
                                    : "fill-neutral-600"
                                }
                              />
                              {item.cost.toLocaleString()}
                            </div>
                          )}
                        </div>
                        <p className="text-sm text-neutral-500 leading-snug">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    {isOwned ? (
                      <button
                        onClick={() => {
                          playSound(SOUNDS.CLICK);
                          togglePackSelection(item.id);
                        }}
                        disabled={isSelected}
                        className={`mt-4 w-full py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                          isSelected
                            ? "bg-neutral-800 text-neutral-600 cursor-not-allowed border border-neutral-700"
                            : "bg-neutral-800 text-neutral-400 hover:bg-green-500/10 hover:text-green-500 border border-neutral-700 hover:border-green-500/20 cursor-pointer"
                        }`}
                      >
                        <Power size={14} />
                        {isSelected ? "Currently Active" : "Activate Feature"}
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          playSound(SOUNDS.CLICK);
                          buyPack(item.id, item.cost);
                        }}
                        disabled={!canAfford}
                        className={`mt-4 w-full py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all transform translate-y-2 group-hover:translate-y-0 duration-300 flex items-center justify-center gap-2 ${
                          canAfford
                            ? "bg-white text-black hover:bg-green-500 cursor-pointer opacity-0 group-hover:opacity-100"
                            : "bg-neutral-800 text-neutral-600 cursor-not-allowed opacity-40"
                        }`}
                      >
                        {!canAfford && <Lock size={14} />}
                        {canAfford ? "Purchase Upgrade" : "Insufficient Aura"}
                      </button>
                    )}
                  </div>
                );
              })}

              {/* Special row for iPad Kid Mode at the bottom of Upgrades */}
              {SHOP_ITEMS.filter((item) => item.id === "four-video").map(
                (item) => {
                  const isOwned = purchasedPackIds.includes(item.id);
                  const isSelected = selectedPackIds.includes(item.id);
                  const canAfford = aura >= item.cost;
                  const hasPrerequisite =
                    purchasedPackIds.includes("two-video");
                  const isLocked = !isOwned && !hasPrerequisite;

                  return (
                    <div
                      key={item.id}
                      className={`group relative md:col-span-2 bg-gradient-to-br from-blue-900/20 via-purple-900/10 to-pink-900/20 border-2 p-6 rounded-3xl transition-all duration-500 ${
                        isOwned
                          ? isSelected
                            ? "border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.2)]"
                            : "border-blue-900/20 grayscale-[0.5] opacity-80"
                          : isLocked
                          ? "border-neutral-800 opacity-60"
                          : "border-blue-900/20 hover:border-blue-500/40"
                      }`}
                    >
                      <div className="flex flex-col md:flex-row md:items-center gap-6">
                        <div
                          className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 ${
                            isOwned
                              ? isSelected
                                ? "bg-blue-500/20 border-blue-500/40 animate-pulse"
                                : "bg-blue-900/10 border-blue-900/20"
                              : isLocked
                              ? "bg-neutral-900 border-neutral-800"
                              : "bg-neutral-900 border-blue-900/20"
                          }`}
                        >
                          {isLocked ? (
                            <Lock className="text-neutral-700" size={24} />
                          ) : (
                            <div className="grid grid-cols-2 gap-0.5 p-1.5">
                              <div
                                className={`w-2 h-2 rounded-sm ${
                                  isOwned && isSelected
                                    ? "bg-blue-400"
                                    : "bg-neutral-700"
                                }`}
                              />
                              <div
                                className={`w-2 h-2 rounded-sm ${
                                  isOwned && isSelected
                                    ? "bg-purple-400"
                                    : "bg-neutral-700"
                                }`}
                              />
                              <div
                                className={`w-2 h-2 rounded-sm ${
                                  isOwned && isSelected
                                    ? "bg-pink-400"
                                    : "bg-neutral-700"
                                }`}
                              />
                              <div
                                className={`w-2 h-2 rounded-sm ${
                                  isOwned && isSelected
                                    ? "bg-cyan-400"
                                    : "bg-neutral-700"
                                }`}
                              />
                            </div>
                          )}
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex flex-col">
                              <h4
                                className={`text-xl font-black tracking-tight group-hover:text-blue-400 transition-colors origin-left ${
                                  isLocked ? "text-neutral-600" : "text-white"
                                }`}
                              >
                                {item.name}
                              </h4>
                              {item.benefit && (
                                <span
                                  className={`text-[10px] font-black uppercase tracking-widest mt-0.5 ${
                                    isLocked
                                      ? "text-neutral-700"
                                      : "text-blue-400"
                                  }`}
                                >
                                  {item.benefit}
                                </span>
                              )}
                            </div>
                            {!isOwned && !isLocked && (
                              <div
                                className={`flex items-center gap-2 font-mono text-lg font-black ${
                                  canAfford
                                    ? "text-blue-400"
                                    : "text-neutral-700"
                                }`}
                              >
                                <Zap
                                  size={18}
                                  className={
                                    canAfford
                                      ? "fill-blue-400"
                                      : "fill-neutral-700"
                                  }
                                />
                                {item.cost.toLocaleString()}
                              </div>
                            )}
                          </div>
                          <p
                            className={`text-sm font-medium leading-relaxed ${
                              isLocked ? "text-neutral-700" : "text-neutral-400"
                            }`}
                          >
                            {isLocked
                              ? "Requires 'Double Vision' upgrade to unlock."
                              : item.description}
                          </p>
                        </div>

                        <div className="md:w-56">
                          {isOwned ? (
                            <button
                              onClick={() => {
                                playSound(SOUNDS.CLICK);
                                togglePackSelection(item.id);
                              }}
                              disabled={isSelected}
                              className={`w-full py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                                isSelected
                                  ? "bg-blue-600/20 text-blue-400 border border-blue-500/30 cursor-not-allowed"
                                  : "bg-neutral-800 text-neutral-400 hover:bg-blue-600/20 hover:text-blue-400 border border-neutral-700 hover:border-blue-500/30 cursor-pointer"
                              }`}
                            >
                              <Power size={14} />
                              {isSelected ? "Currently Active" : "Go Full iPad"}
                            </button>
                          ) : isLocked ? (
                            <div className="w-full py-3 rounded-xl font-black text-[10px] uppercase tracking-widest border border-neutral-800 text-neutral-700 flex items-center justify-center gap-2 bg-neutral-900/50">
                              <Lock size={14} />
                              Locked
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                playSound(SOUNDS.CLICK);
                                buyPack(item.id, item.cost);
                              }}
                              disabled={!canAfford}
                              className={`w-full py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                                canAfford
                                  ? "bg-blue-600 text-white hover:bg-blue-500 hover:scale-105 cursor-pointer shadow-lg shadow-blue-600/20 border border-white/10"
                                  : "bg-neutral-800 text-neutral-600 cursor-not-allowed opacity-50"
                              }`}
                            >
                              {canAfford ? (
                                <>
                                  <Sparkles size={14} />
                                  Unlock Max Stimulation
                                </>
                              ) : (
                                <>
                                  <Lock size={14} />
                                  Insufficient Aura
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-neutral-800 bg-neutral-900/50 text-center">
          <p className="text-xs font-bold text-neutral-600 uppercase tracking-[0.3em]">
            More slop coming soon...
          </p>
        </div>
      </div>
    </div>
  );
};
