import { Clapperboard, Globe, Bot, TrendingUp } from "lucide-react";
import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "creative-production",
    title: "Creative Production",
    icon: Clapperboard,
    subItems: [
      "Video Production",
      "3D Design",
      "Graphic Design",
      "Content & Script Writing",
    ],
  },
  {
    id: "digital-presence",
    title: "Digital Presence",
    icon: Globe,
    subItems: [
      "Web Development",
      "App Development",
      "UI/UX Design",
      "E-commerce Optimization",
    ],
  },
  {
    id: "intelligence-automation",
    title: "Intelligence & Automation",
    icon: Bot,
    subItems: [
      "Agentic AI",
      "Custom AI Agents & Chatbots",
      "IoT Home Automation",
    ],
  },
  {
    id: "growth",
    title: "Growth",
    icon: TrendingUp,
    subItems: ["Social Media Management"],
  },
];
