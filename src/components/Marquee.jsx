import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCreative } from "swiper/modules";
import { createPortal } from "react-dom";
import {
  Lightbulb,
  Rocket,
  BadgeIndianRupee,
  Users,
  Handshake,
  Target,
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Sparkles,
  Code2,
  Smartphone,
  BrainCircuit,
  Database,
  Cloud,
  Palette,
  ShieldCheck,
  Zap,
  Check,
  Plus,
  Minus,
  MoveUpRight,
  Globe2,
  Layers3,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Marquee() {
  const items = [
    "WEB & APP DEVELOPMENT",
    "AI / AUTOMATION",
    "PRODUCT DESIGN",
    "DATA & ANALYTICS",
    "CLOUD & INTEGRATION",
  ];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {[...items, ...items, ...items].map((x, i) => (
          <span key={i}>
            {x}
            <i>✳</i>
          </span>
        ))}
      </div>
    </div>
  );
}

