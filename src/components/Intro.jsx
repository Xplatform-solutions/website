import { Reveal } from "./Header.jsx";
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

export function Intro() {
  return (
    <section className="intro section-pad">
      <Reveal>
        <div className="eyebrow">
          <span>01</span> / WHO WE ARE
        </div>
        <div className="intro-layout">
          <h2>
            Technology should move your business <em>forward.</em>
          </h2>
          <div className="intro-text">
            <p>
              At XPlatform Solutions, we bring design, engineering and emerging
              technology together to solve meaningful business challenges.
            </p>
            <p>
              From the first sketch to launch and beyond, we turn complex ideas
              into useful, reliable digital experiences.
            </p>
            <a className="text-link" href="#approach">
              Get to know our approach <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

