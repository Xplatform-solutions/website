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

const faqs = [
  [
    "What services does XPlatform Solutions offer?",
    "We work across web and app development, UI/UX design, AI and automation, data-driven products, cloud infrastructure and system integrations.",
  ],
  [
    "Can you work with an existing product or codebase?",
    "Yes. We can review an existing application, improve its user experience, fix issues, modernise the architecture or help take it to the next stage.",
  ],
  [
    "How do projects typically begin?",
    "We start with a conversation about your goals, users, constraints and desired outcomes. From there, we define a practical scope, milestones and a delivery plan.",
  ],
  [
    "Do you provide ongoing support?",
    "We can agree on post-launch support, maintenance and iterative improvements based on the needs of your product.",
  ],
  [
    "How much does a project cost?",
    "Pricing depends on scope, complexity, integrations and delivery timelines. We provide a clear proposal after understanding your requirements.",
  ],
];

export function FAQ() {
  const [active, setActive] = useState(0);
  return (
    <section className="faq section-pad" id="faqs">
      <div className="challenges-container">
        <Reveal>
          <div className="eyebrow">
            <span>GOOD TO KNOW</span>
          </div>
          <div className="faq-layout">
            <div>
              <h2>
                Questions?
                <br />
                <em>Let's make it clear.</em>
              </h2>
              <p>
                Have something else in mind? We'd be happy to talk it through.
              </p>
              <a href="#contact" className="text-link">
                Ask us anything <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="faq-list">
              {faqs.map(([q, a], i) => (
                <div
                  className={`faq-item ${active === i ? "active" : ""}`}
                  key={q}
                >
                  <button onClick={() => setActive(active === i ? -1 : i)}>
                    <span>{q}</span>
                    {active === i ? <Minus size={18} /> : <Plus size={18} />}
                  </button>
                  <div className="faq-answer">
                    <p>{a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

