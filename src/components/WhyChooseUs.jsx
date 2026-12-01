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

const benefits = [
  {
    icon: Lightbulb,
    title: "Impact-Driven Solutions",
    description:
      "Every product we build is crafted to create real business impact.",
  },
  {
    icon: Rocket,
    title: "Fast & Reliable Delivery",
    description: "Get high-quality results in days or weeks, not months.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Transparent & Fair Pricing",
    description: "Honest, customized pricing with no hidden fees or surprises.",
  },
  {
    icon: Users,
    title: "Expert Problem Solvers",
    description:
      "We tackle technical and creative challenges with innovative solutions.",
  },
  {
    icon: Handshake,
    title: "Seamless Collaboration",
    description:
      "Clear communication and feedback at every stage of the project.",
  },
  {
    icon: Target,
    title: "Direct Access to Top Talent",
    description:
      "Work directly with experienced professionals without unnecessary layers.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="why-section" id="why-choose-us">
      <div className="why-container">
        {/* Heading */}
        <div className="why-heading">
          <span className="section-eyebrow">WHY XPLATFORM</span>

          <h2>Why Choose XPlatform?</h2>

          <p>
            Discover the advantages of partnering with a team that's built for
            results and long-term success.
          </p>
        </div>

        {/* Benefits */}
        <div className="why-grid">
          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="why-item" key={index}>
                <div className="why-icon">
                  <Icon size={34} strokeWidth={1.5} />
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="why-footer">
          <a href="#contact" className="why-cta">
            Let's Work Together
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

