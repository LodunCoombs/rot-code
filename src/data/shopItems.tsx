import React from "react";
import {
  Film,
  Gamepad2,
  Sparkles,
  Cat,
  Skull,
  Cpu,
  Crown,
  Layout,
} from "lucide-react";

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  cost: number;
  icon: React.ReactNode;
  category: "pack" | "feature";
  benefit?: string;
}

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: "classic-slop",
    name: "Classic Slop",
    description:
      "The essential foundations of dopamine. Minecraft, Subway Surfers, and more.",
    cost: 0,
    icon: <Film className="w-6 h-6" />,
    category: "pack",
    benefit: "Starter Pack",
  },
  {
    id: "gamers-brainrot",
    name: "Gamer's Brainrot",
    description: "Intense and satisfying gameplay clips to rot your brain.",
    cost: 10000,
    icon: <Gamepad2 className="w-6 h-6" />,
    category: "pack",
    benefit: "+5 Passive Aura",
  },
  {
    id: "oddly-satisfying",
    name: "Oddly Satisfying",
    description:
      "Kinetic sand, soap cutting, ASMR, and hydraulic presses to melt your brain.",
    cost: 10000,
    icon: <Sparkles className="w-6 h-6" />,
    category: "pack",
    benefit: "+10% Problem Aura",
  },
  {
    id: "cat-memes",
    name: "Cat Memes",
    description:
      "The internet was made for this. Cats vibing, singing, meowing, and chaos.",
    cost: 30000,
    icon: <Cat className="w-6 h-6" />,
    category: "pack",
    benefit: "+10 Passive Aura",
  },
  {
    id: "meme-vault",
    name: "Meme Vault",
    description:
      "Skibidi-adjacent content, deep-fried memes, and viral soundboard edits.",
    cost: 50000,
    icon: <Skull className="w-6 h-6" />,
    category: "pack",
    benefit: "+20% Problem Aura",
  },
  {
    id: "ai-chaos",
    name: "AI Chaos",
    description: "Uncanny AI-generated animations and fever dream simulations.",
    cost: 50000,
    icon: <Cpu className="w-6 h-6" />,
    category: "pack",
    benefit: "+20 Passive Aura",
  },
  {
    id: "gigachad",
    name: "Gigachad Exclusive",
    description:
      "A single, ultra-high-quality Gigachad montage. The ultimate status symbol.",
    cost: 250000,
    icon: <Crown className="w-6 h-6 text-yellow-500" />,
    category: "pack",
    benefit: "2x Passive Speed",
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
  },
  {
    id: "two-video",
    name: "Double Vision",
    description:
      "Unlock the ability to watch two videos simultaneously. Double the dopamine.",
    cost: 30000,
    icon: <Layout className="w-6 h-6" />,
    category: "feature",
    benefit: "x2 Passive Aura",
  },
  {
    id: "four-video",
    name: "iPad Kid Mode",
    description:
      "Four videos at once. Maximum stimulation. Perfect for your 3-second attention span.",
    cost: 100000,
    icon: <Layout className="w-6 h-6" />,
    category: "feature",
    benefit: "x4 Passive Aura",
  },
];
