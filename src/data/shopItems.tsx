import React from "react";
import {
  Film,
  Gamepad2,
  Sparkles,
  Cat,
  Cpu,
  Crown,
  MessageSquare,
  Zap,
  MousePointer2,
  TrendingUp,
  Globe,
  Layout,
} from "lucide-react";

export type ShopItemType =
  | "PASSIVE"
  | "ACTIVE_MULT"
  | "MULTIPLIER"
  | "SYNERGY"
  | "PASSIVE_MULT"
  | "SPEED"
  | "FINAL_MULT";

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  icon: React.ReactNode;
  category: "pack" | "feature";
  benefit?: string;
  baseBenefitValue?: number;
  type: ShopItemType;
}

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: "classic-slop",
    name: "Classic Slop",
    description:
      "The essential foundations of dopamine. Minecraft, Subway Surfers, and more.",
    cost: 20,
    icon: <Film className="w-6 h-6" />,
    category: "pack",
    benefit: "+1 Passive Aura",
    baseBenefitValue: 1,
    type: "PASSIVE",
  },
  {
    id: "gamers-brainrot",
    name: "Gamer Brainrot",
    description: "Intense and satisfying gameplay clips to rot your brain.",
    cost: 100,
    icon: <Gamepad2 className="w-6 h-6" />,
    category: "pack",
    benefit: "+5 Passive Aura",
    baseBenefitValue: 5,
    type: "PASSIVE",
  },
  {
    id: "oddly-satisfying",
    name: "Oddly Satisfying",
    description:
      "Kinetic sand, soap cutting, ASMR, and hydraulic presses to melt your brain.",
    cost: 1200,
    icon: <Sparkles className="w-6 h-6" />,
    category: "pack",
    benefit: "+25% Problem Aura",
    baseBenefitValue: 0.25,
    type: "ACTIVE_MULT",
  },
  {
    id: "cat-memes",
    name: "Cat Memes",
    description:
      "The internet was made for this. Cats vibing, singing, meowing, and chaos.",
    cost: 8000,
    icon: <Cat className="w-6 h-6" />,
    category: "pack",
    benefit: "+20 Passive Aura",
    baseBenefitValue: 20,
    type: "PASSIVE",
  },
  {
    id: "single-video",
    name: "Focus Mode",
    description:
      "A single, concentrated stream of brainrot. For when you need to lock in.",
    cost: 0,
    icon: <Layout className="w-6 h-6" />,
    category: "feature",
    benefit: "x1 Passive Aura",
    type: "MULTIPLIER",
  },
  {
    id: "two-video",
    name: "Double Vision",
    description:
      "Unlock the ability to watch two videos simultaneously. Double the dopamine.",
    cost: 20000,
    icon: <Layout className="w-6 h-6" />,
    category: "feature",
    benefit: "2.0x Passive",
    baseBenefitValue: 2.0,
    type: "MULTIPLIER",
  },
  {
    id: "skill-issue",
    name: "Skill Issue",
    description:
      "Massive boost to manual solving. For when you finally git gud.",
    cost: 50000,
    icon: <Zap className="w-6 h-6" />,
    category: "pack",
    benefit: "+150% Problem Aura",
    baseBenefitValue: 1.5,
    type: "ACTIVE_MULT",
  },
  {
    id: "ai-chaos",
    name: "AI Chaos",
    description: "Uncanny AI-generated animations and fever dream simulations.",
    cost: 25000,
    icon: <Cpu className="w-6 h-6" />,
    category: "pack",
    benefit: "+50 Passive Aura",
    baseBenefitValue: 50,
    type: "PASSIVE",
  },
  {
    id: "four-video",
    name: "iPad Kid Mode",
    description:
      "Four videos at once. Maximum stimulation. Perfect for your 3-second attention span.",
    cost: 60000,
    icon: <Layout className="w-6 h-6" />,
    category: "feature",
    benefit: "4.0x Passive",
    baseBenefitValue: 4.0,
    type: "MULTIPLIER",
  },
  {
    id: "chatgpt-pro",
    name: "ChatGPT Pro",
    description:
      "Adds a percentage of your total Passive Aura (APS) to every Problem you solve.",
    cost: 75000,
    icon: <MessageSquare className="w-6 h-6" />,
    category: "pack",
    benefit: "+25% APS to Reward",
    baseBenefitValue: 0.25,
    type: "SYNERGY",
  },
  {
    id: "ctrl-v",
    name: "Ctrl+C Ctrl+V",
    description: "The ultimate copy-paste strategy for maximum efficiency.",
    cost: 150000,
    icon: <MousePointer2 className="w-6 h-6" />,
    category: "pack",
    benefit: "+300 Passive Aura",
    baseBenefitValue: 300,
    type: "PASSIVE",
  },
  {
    id: "rizz",
    name: "Rizz",
    description: "Passive power increase per level. Unspoken rizz is real.",
    cost: 400000,
    icon: <TrendingUp className="w-6 h-6" />,
    category: "pack",
    benefit: "+10% Passive Power",
    baseBenefitValue: 0.1,
    type: "PASSIVE_MULT",
  },
  {
    id: "gigachad",
    name: "Gigachad Exclusive",
    description:
      "A single, ultra-high-quality Gigachad montage. The ultimate status symbol.",
    cost: 10000000,
    icon: <Crown className="w-6 h-6 text-yellow-500" />,
    category: "pack",
    benefit: "2x Passive Speed",
    baseBenefitValue: 2.0,
    type: "SPEED",
  },
  {
    id: "dead-internet",
    name: "Dead Internet Theory",
    description: "The victory item. 10x Global Passive income.",
    cost: 5000000000,
    icon: <Globe className="w-6 h-6" />,
    category: "pack",
    benefit: "10.0x Global Passive",
    baseBenefitValue: 10.0,
    type: "FINAL_MULT",
  },
];
