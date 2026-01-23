import React from "react";
import {
  ShoppingCart,
  Film,
  X,
  Zap,
  Check,
  Lock,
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

const ToggleSlider: React.FC<{
  checked: boolean;
  onChange: () => void;
  disabled?: boolean;
  activeColor?: string;
  label?: string;
}> = ({ checked, onChange, disabled, activeColor = "bg-green-500", label }) => {
  return (
    <div className="flex items-center gap-3">
      {label && (
        <span
          className={`text-[10px] font-black uppercase tracking-widest ${
            disabled
              ? "text-neutral-700"
              : checked
              ? "text-white"
              : "text-neutral-500"
          }`}
        >
          {label}
        </span>
      )}
      <button
        onClick={(e) => {
          e.stopPropagation();
          if (!disabled) onChange();
        }}
        className={`relative inline-flex h-6 w-12 items-center rounded-full transition-all duration-300 focus:outline-none border ${
          disabled
            ? "opacity-40 cursor-not-allowed border-neutral-800"
            : "cursor-pointer hover:scale-105 active:scale-95"
        } ${
          checked
            ? `${activeColor} border-white/20 shadow-[0_0_15px_rgba(34,197,94,0.3)]`
            : "bg-neutral-950 border-neutral-800"
        }`}
        disabled={disabled}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-all duration-300 ease-in-out ${
            checked ? "translate-x-7" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
};

export const Shop: React.FC<ShopProps> = ({ isOpen, onClose }) => {
  const {
    aura,
    lifetimeAura,
    purchasedPackIds,
    selectedPackIds,
    buyPack,
    togglePackSelection,
    setAura,
    getItemLevel,
    getItemCost,
  } = useStore();
  const [activeTab, setActiveTab] = React.useState<"store" | "ascend">("store");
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

        {/* Tabs */}
        <div className="flex border-b border-neutral-800 px-8 bg-neutral-900/30">
          <button
            onClick={() => {
              playSound(SOUNDS.CLICK);
              setActiveTab("store");
            }}
            className={`px-8 py-4 text-xs font-black uppercase tracking-widest transition-all border-b-2 flex items-center gap-2 cursor-pointer ${
              activeTab === "store"
                ? "border-green-500 text-green-500"
                : "border-transparent text-neutral-500 hover:text-neutral-300"
            }`}
          >
            <ShoppingCart size={14} />
            Store
          </button>
          <button
            onClick={() => {
              playSound(SOUNDS.CLICK);
              setActiveTab("ascend");
            }}
            className={`px-8 py-4 text-xs font-black uppercase tracking-widest transition-all border-b-2 flex items-center gap-2 cursor-pointer ${
              activeTab === "ascend"
                ? "border-purple-500 text-purple-500"
                : "border-transparent text-neutral-500 hover:text-neutral-300"
            }`}
          >
            <Crown size={14} />
            Ascend
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          {activeTab === "store" ? (
            <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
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
                    const canAfford = aura >= getItemCost(item.id);
                    const canDeselect =
                      item.category === "feature" ||
                      selectedPacksCount > 1 ||
                      !isSelected;

                    return (
                      <div
                        key={item.id}
                        className={`group relative bg-neutral-800/40 border p-5 rounded-3xl transition-all flex flex-col gap-4 ${
                          isOwned
                            ? "border-green-500/20 bg-green-500/[0.02]"
                            : "border-neutral-800 hover:border-neutral-700"
                        }`}
                      >
                        {/* Header: Icon, Name, Level, and Toggle */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <div
                              className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                                isOwned
                                  ? "bg-green-500/10 border-green-500/20"
                                  : "bg-neutral-900 border-neutral-800"
                              }`}
                            >
                              {isOwned ? (
                                <Check className="text-green-500" size={24} />
                              ) : (
                                item.icon
                              )}
                            </div>
                            <div className="flex flex-col pt-1">
                              <div className="flex items-center gap-2">
                                <h4
                                  className={`font-black text-base tracking-tight leading-none ${
                                    isOwned ? "text-white" : "text-neutral-400"
                                  }`}
                                >
                                  {item.name}
                                </h4>
                                {isOwned && (
                                  <span className="px-1.5 py-0.5 rounded-md bg-green-500 text-[10px] text-black font-black uppercase tracking-tighter">
                                    Lvl {getItemLevel(item.id)}
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-neutral-500 font-medium mt-1 leading-tight line-clamp-2">
                                {item.description}
                              </p>
                            </div>
                          </div>

                          {isOwned && (
                            <ToggleSlider
                              checked={isSelected}
                              onChange={() => {
                                playSound(SOUNDS.CLICK);
                                togglePackSelection(item.id);
                              }}
                              disabled={!canDeselect}
                              label={isSelected ? "Enabled" : "Disabled"}
                            />
                          )}
                        </div>

                        {/* Stats Section: Current -> Next Benefit */}
                        <div className="bg-black/20 rounded-2xl p-3 border border-neutral-800/50 flex items-center justify-between gap-2">
                          <div className="flex flex-col">
                            <span className="text-[9px] font-black text-neutral-600 uppercase tracking-widest">
                              Current
                            </span>
                            <span
                              className={`text-xs font-bold ${
                                isOwned ? "text-green-400" : "text-neutral-500"
                              }`}
                            >
                              {item.baseBenefitValue
                                ? `${
                                    item.type === "PASSIVE" ? "+" : ""
                                  }${Math.round(
                                    item.baseBenefitValue *
                                      getItemLevel(item.id) *
                                      (item.type.includes("MULT") ||
                                      item.type === "SYNERGY"
                                        ? 100
                                        : 1)
                                  )}${
                                    item.type.includes("MULT") ||
                                    item.type === "SYNERGY"
                                      ? "%"
                                      : ""
                                  } ${
                                    item.type === "PASSIVE"
                                      ? "Aura"
                                      : item.type === "ACTIVE_MULT"
                                      ? "Problem Aura"
                                      : item.type === "PASSIVE_MULT"
                                      ? "Passive"
                                      : item.type === "SYNERGY"
                                      ? "Passive Aura to Reward"
                                      : ""
                                  }`
                                : "None"}
                            </span>
                          </div>
                          <div className="flex items-center text-neutral-700">
                            <Sparkles size={12} className="animate-pulse" />
                          </div>
                          <div className="flex flex-col text-right">
                            <span className="text-[9px] font-black text-neutral-600 uppercase tracking-widest">
                              Next Level
                            </span>
                            <span className="text-xs font-bold text-white/40">
                              {item.baseBenefitValue
                                ? `${
                                    item.type === "PASSIVE" ? "+" : ""
                                  }${Math.round(
                                    item.baseBenefitValue *
                                      (getItemLevel(item.id) + 1) *
                                      (item.type.includes("MULT") ||
                                      item.type === "SYNERGY"
                                        ? 100
                                        : 1)
                                  )}${
                                    item.type.includes("MULT") ||
                                    item.type === "SYNERGY"
                                      ? "%"
                                      : ""
                                  }`
                                : "???"}
                            </span>
                          </div>
                        </div>

                        {/* Action: Purchase or Upgrade Button */}
                        <button
                          onClick={() => {
                            playSound(SOUNDS.CLICK);
                            buyPack(item.id);
                          }}
                          disabled={!canAfford}
                          className={`w-full py-3.5 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 group/btn ${
                            isOwned
                              ? canAfford
                                ? "bg-white text-black hover:bg-green-500 cursor-pointer shadow-lg shadow-white/5"
                                : "bg-neutral-800 text-neutral-600 cursor-not-allowed"
                              : canAfford
                              ? "bg-green-500 text-black hover:scale-[1.02] cursor-pointer shadow-lg shadow-green-500/20"
                              : "bg-neutral-800 text-neutral-600 cursor-not-allowed opacity-40"
                          }`}
                        >
                          {isOwned ? (
                            <>
                              <Sparkles
                                size={14}
                                className="group-hover/btn:rotate-12 transition-transform"
                              />
                              Upgrade Pack
                            </>
                          ) : (
                            <>
                              {!canAfford && <Lock size={12} />}
                              Unlock Pack
                            </>
                          )}
                          <div className="h-4 w-px bg-current/20 mx-1" />
                          <div className="flex items-center gap-1">
                            <Zap
                              size={12}
                              className={
                                canAfford ? "fill-current" : "fill-neutral-600"
                              }
                            />
                            {getItemCost(item.id).toLocaleString()}
                          </div>
                        </button>
                      </div>
                    );
                  })}

                  {/* Special row for Gigachad Exclusive at the bottom */}
                  {SHOP_ITEMS.filter((item) => item.id === "gigachad").map(
                    (item) => {
                      const isOwned = purchasedPackIds.includes(item.id);
                      const isSelected = selectedPackIds.includes(item.id);
                      const canAfford = aura >= getItemCost(item.id);
                      const canDeselect =
                        item.category === "feature" ||
                        selectedPacksCount > 1 ||
                        !isSelected;

                      return (
                        <div
                          key={item.id}
                          className={`group relative md:col-span-2 bg-gradient-to-br from-purple-900/10 to-black border-2 p-6 rounded-3xl transition-all duration-500 ${
                            isOwned
                              ? "border-purple-500/50 shadow-[0_0_20px_rgba(168,85,247,0.1)]"
                              : "border-purple-900/20 hover:border-purple-500/30"
                          }`}
                        >
                          <div className="flex flex-col md:flex-row md:items-center gap-6">
                            <div
                              className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center group-hover:scale-105 transition-transform duration-500 ${
                                isOwned
                                  ? "bg-purple-500/10 border-purple-500/30"
                                  : "bg-neutral-900 border-purple-900/20"
                              }`}
                            >
                              <Crown
                                className={`w-7 h-7 ${
                                  isOwned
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
                                    {getItemCost(item.id).toLocaleString()}
                                  </div>
                                )}
                              </div>
                              <p className="text-sm text-neutral-500 leading-relaxed">
                                {item.description}
                              </p>
                            </div>

                            <div className="md:w-56">
                              {isOwned ? (
                                <div className="flex flex-col items-center gap-3">
                                  <ToggleSlider
                                    checked={isSelected}
                                    onChange={() => {
                                      playSound(SOUNDS.CLICK);
                                      togglePackSelection(item.id);
                                    }}
                                    disabled={!canDeselect}
                                    activeColor="bg-purple-500"
                                    label={
                                      isSelected
                                        ? "Gigachad Active"
                                        : "Gigachad Inactive"
                                    }
                                  />
                                  {!canDeselect && (
                                    <span className="text-[9px] font-black text-purple-500/50 uppercase tracking-widest">
                                      Cannot deactivate last pack
                                    </span>
                                  )}
                                </div>
                              ) : (
                                <button
                                  onClick={() => {
                                    playSound(SOUNDS.CLICK);
                                    buyPack(item.id);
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
                            ? "border-blue-500/30"
                            : "border-neutral-800 hover:border-neutral-600"
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className={`w-12 h-12 rounded-xl border flex items-center justify-center group-hover:scale-110 transition-transform ${
                              isOwned
                                ? "bg-blue-500/10 border-blue-500/20"
                                : "bg-neutral-900 border-neutral-800"
                            }`}
                          >
                            {isOwned ? (
                              <Check className="text-blue-500" size={24} />
                            ) : (
                              item.icon
                            )}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex flex-col">
                                <h4
                                  className={`font-bold text-lg transition-colors whitespace-normal break-words leading-tight ${
                                    isOwned ? "text-blue-400" : ""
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
                                  {getItemCost(item.id).toLocaleString()}
                                </div>
                              )}
                            </div>
                            <p className="text-sm text-neutral-500 leading-snug">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        {isOwned ? (
                          <div className="mt-4 pt-4 border-t border-neutral-800 flex flex-col items-center gap-2">
                            <ToggleSlider
                              checked={isSelected}
                              onChange={() => {
                                playSound(SOUNDS.CLICK);
                                togglePackSelection(item.id);
                              }}
                              disabled={
                                isSelected &&
                                (item.id === "single-video" ||
                                  item.id === "two-video")
                              }
                              activeColor="bg-blue-500"
                              label={
                                isSelected
                                  ? "Feature Active"
                                  : "Feature Disabled"
                              }
                            />
                            {isSelected &&
                              (item.id === "single-video" ||
                                item.id === "two-video") && (
                                <span className="text-[9px] font-black text-blue-500/50 uppercase tracking-widest">
                                  Cannot deactivate mode
                                </span>
                              )}
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              playSound(SOUNDS.CLICK);
                              buyPack(item.id);
                            }}
                            disabled={!canAfford}
                            className={`mt-4 w-full py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all transform translate-y-2 group-hover:translate-y-0 duration-300 flex items-center justify-center gap-2 ${
                              canAfford
                                ? "bg-white text-black hover:bg-green-500 cursor-pointer opacity-0 group-hover:opacity-100"
                                : "bg-neutral-800 text-neutral-600 cursor-not-allowed opacity-40"
                            }`}
                          >
                            {!canAfford && <Lock size={14} />}
                            {canAfford
                              ? "Purchase Upgrade"
                              : "Insufficient Aura"}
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
                              ? "border-blue-500/50 shadow-[0_0_30px_rgba(59,130,246,0.2)]"
                              : isLocked
                              ? "border-neutral-800 opacity-60"
                              : "border-blue-900/20 hover:border-blue-500/40"
                          }`}
                        >
                          <div className="flex flex-col md:flex-row md:items-center gap-6">
                            <div
                              className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 ${
                                isOwned
                                  ? "bg-blue-500/20 border-blue-500/40 animate-pulse"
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
                                      isOwned ? "bg-blue-400" : "bg-neutral-700"
                                    }`}
                                  />
                                  <div
                                    className={`w-2 h-2 rounded-sm ${
                                      isOwned
                                        ? "bg-purple-400"
                                        : "bg-neutral-700"
                                    }`}
                                  />
                                  <div
                                    className={`w-2 h-2 rounded-sm ${
                                      isOwned ? "bg-pink-400" : "bg-neutral-700"
                                    }`}
                                  />
                                  <div
                                    className={`w-2 h-2 rounded-sm ${
                                      isOwned ? "bg-cyan-400" : "bg-neutral-700"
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
                                      isLocked
                                        ? "text-neutral-600"
                                        : "text-white"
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
                                    {getItemCost(item.id).toLocaleString()}
                                  </div>
                                )}
                              </div>
                              <p className="text-sm text-neutral-500 leading-relaxed">
                                {isLocked
                                  ? "Locked: Requires Double Vision upgrade."
                                  : item.description}
                              </p>
                            </div>

                            <div className="md:w-56">
                              {isOwned ? (
                                <div className="flex flex-col items-center gap-3">
                                  <ToggleSlider
                                    checked={isSelected}
                                    onChange={() => {
                                      playSound(SOUNDS.CLICK);
                                      togglePackSelection(item.id);
                                    }}
                                    disabled={isSelected}
                                    activeColor="bg-blue-600"
                                    label={
                                      isSelected
                                        ? "iPad Mode Active"
                                        : "iPad Mode Inactive"
                                    }
                                  />
                                  {isSelected && (
                                    <span className="text-[9px] font-black text-blue-500/50 uppercase tracking-widest">
                                      Cannot deactivate mode
                                    </span>
                                  )}
                                </div>
                              ) : (
                                <button
                                  onClick={() => {
                                    playSound(SOUNDS.CLICK);
                                    buyPack(item.id);
                                  }}
                                  disabled={!canAfford || isLocked}
                                  className={`w-full py-3 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                                    canAfford && !isLocked
                                      ? "bg-blue-600 text-white hover:bg-blue-500 hover:scale-105 cursor-pointer shadow-lg shadow-blue-600/20"
                                      : "bg-neutral-800 text-neutral-600 cursor-not-allowed opacity-50"
                                  }`}
                                >
                                  {isLocked ? (
                                    <>
                                      <Lock size={14} />
                                      Prerequisite Required
                                    </>
                                  ) : canAfford ? (
                                    <>
                                      <Sparkles size={14} />
                                      Activate Ultimate Mode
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
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in zoom-in-95 duration-500 py-12">
              <div className="relative">
                <div className="w-32 h-32 bg-purple-500/10 rounded-full flex items-center justify-center border-2 border-purple-500/20 shadow-[0_0_50px_rgba(168,85,247,0.2)]">
                  <Crown size={64} className="text-purple-500 animate-pulse" />
                </div>
                {lifetimeAura >= 1000000 && (
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center border-4 border-neutral-900 animate-bounce">
                    <Check size={16} className="text-black font-black" />
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <h3 className="text-4xl font-black uppercase tracking-tighter bg-gradient-to-b from-white to-purple-400 bg-clip-text text-transparent">
                  Ascend to Greatness
                </h3>
                <p className="text-neutral-400 font-medium max-w-md mx-auto leading-relaxed">
                  Sacrifice your current progress to reach a higher state of
                  existence. Unlock permanent multipliers and legendary rewards.
                </p>
              </div>

              {/* Progress Section */}
              <div className="w-full max-w-md space-y-4">
                <div className="flex justify-between items-end px-1">
                  <div className="flex flex-col items-start">
                    <span className="text-[10px] font-black text-neutral-600 uppercase tracking-widest">
                      Lifetime Earnings
                    </span>
                    <span className="text-xl font-mono font-black text-purple-400">
                      {lifetimeAura.toLocaleString()} / 1,000,000
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-black text-white">
                      {Math.min(
                        100,
                        Math.floor((lifetimeAura / 1000000) * 100)
                      )}
                      %
                    </span>
                  </div>
                </div>

                <div className="h-4 w-full bg-neutral-800 rounded-full overflow-hidden border border-neutral-700 p-1">
                  <div
                    className="h-full bg-gradient-to-r from-purple-600 to-fuchsia-400 rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(168,85,247,0.5)]"
                    style={{
                      width: `${Math.min(
                        100,
                        (lifetimeAura / 1000000) * 100
                      )}%`,
                    }}
                  />
                </div>

                <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-[0.2em]">
                  {lifetimeAura < 1000000
                    ? `Earn ${(
                        1000000 - lifetimeAura
                      ).toLocaleString()} more Aura to unlock Ascension`
                    : "Requirements met. You are ready to transcend."}
                </p>
              </div>

              <div className="pt-4">
                <button
                  disabled={lifetimeAura < 1000000}
                  className={`px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm transition-all duration-300 ${
                    lifetimeAura >= 1000000
                      ? "bg-purple-600 text-white hover:bg-purple-500 hover:scale-105 shadow-[0_0_30px_rgba(168,85,247,0.4)] cursor-pointer"
                      : "bg-neutral-800 text-neutral-600 border border-neutral-700 cursor-not-allowed opacity-50"
                  }`}
                >
                  {lifetimeAura >= 1000000 ? "Transcend Now" : "Locked"}
                </button>
              </div>
            </div>
          )}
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
