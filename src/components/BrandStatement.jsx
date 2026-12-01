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

export function BrandStatement() {
  return (
    <section className="brand-statement">
      <div className="brand-statement-content">
        <img
          src="/founder-yash-soni.webp"
          alt="Founder, Yash Soni"
          className="brand-statement-avatar"
        />

        <blockquote>
          It's not the lines we type,
          <br />
          it's the solutions they unlock.
        </blockquote>

        <p className="brand-statement-author">- Founder, Yash Soni</p>
      </div>
    </section>
  );
}

