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
}

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: "classic-slop",
    name: "Classic Slop",
    description:
      "The essential foundations of focus-destruction. Minecraft, Subway Surfers, and more.",
    cost: 0,
    icon: <Film className="w-6 h-6" />,
    category: "pack",
  },
  {
    id: "gamers-brainrot",
    name: "Gamer's Brainrot",
    description:
      "High-intensity gameplay clips. CS:GO Surfing, Geometry Dash, and speedruns.",
    cost: 1000,
    icon: <Gamepad2 className="w-6 h-6" />,
    category: "pack",
  },
  {
    id: "oddly-satisfying",
    name: "Oddly Satisfying",
    description:
      "Kinetic sand, soap cutting, and hydraulic presses to melt your brain.",
    cost: 1000,
    icon: <Sparkles className="w-6 h-6" />,
    category: "pack",
  },
  {
    id: "cat-memes",
    name: "Cat Memes",
    description:
      "The internet was made for this. Cat vibing, meowing, and pure feline chaos.",
    cost: 3000,
    icon: <Cat className="w-6 h-6" />,
    category: "pack",
  },
  {
    id: "meme-vault",
    name: "Meme Vault",
    description:
      "Skibidi-adjacent content, deep-fried memes, and viral soundboard edits.",
    cost: 5000,
    icon: <Skull className="w-6 h-6" />,
    category: "pack",
  },
  {
    id: "ai-chaos",
    name: "AI Chaos",
    description: "Uncanny AI-generated animations and fever dream simulations.",
    cost: 5000,
    icon: <Cpu className="w-6 h-6" />,
    category: "pack",
  },
  {
    id: "gigachad",
    name: "Gigachad Exclusive",
    description:
      "A single, ultra-high-quality Gigachad montage. The ultimate status symbol.",
    cost: 25000,
    icon: <Crown className="w-6 h-6 text-yellow-500" />,
    category: "pack",
  },
  {
    id: "single-video",
    name: "Focus Mode",
    description:
      "A single, concentrated stream of brainrot. For when you need to lock in.",
    cost: 0,
    icon: <Layout className="w-6 h-6" />,
    category: "feature",
  },
  {
    id: "two-video",
    name: "Double Vision",
    description:
      "Unlock the ability to watch two videos simultaneously. Double the dopamine.",
    cost: 3000,
    icon: <Layout className="w-6 h-6" />,
    category: "feature",
  },
  {
    id: "four-video",
    name: "iPad Kid Mode",
    description:
      "Four videos at once. Maximum stimulation. Perfect for your 3-second attention span.",
    cost: 10000,
    icon: <Layout className="w-6 h-6" />,
    category: "feature",
  },
];
