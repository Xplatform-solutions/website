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

const challenges = [
  {
    id: 1,
    problem: "Outdated Digital Presence",
    problemText: "Outdated website or app turns away potential clients.",
    solution: "Modern Digital Experiences",
    solutionText:
      "Modern web and app designs that impress visitors and convert them into customers.",
  },
  {
    id: 2,
    problem: "Lack of Technical Expertise",
    problemText:
      "Struggling with evolving technology and costly in-house teams.",
    solution: "Expert Technology Team",
    solutionText:
      "Access skilled developers and AI specialists to bring your ideas to life.",
  },
  {
    id: 3,
    problem: "Inefficient Processes",
    problemText: "Manual work and outdated tools slow teams down.",
    solution: "Intelligent Automation",
    solutionText:
      "Automate repetitive workflows and connect systems to improve productivity.",
  },
  {
    id: 4,
    problem: "Inconsistent Branding",
    problemText: "Brand looks different across platforms, weakening trust.",
    solution: "Consistent Brand Identity",
    solutionText:
      "Create a unified visual identity and consistent experience across every platform.",
  },
  {
    id: 5,
    problem: "Low Online Visibility",
    problemText: "Brand buried in search results with weak online presence.",
    solution: "Stronger Digital Presence",
    solutionText:
      "Improve discoverability through modern websites, SEO and digital strategies.",
  },
  {
    id: 6,
    problem: "Ever-Changing Demands",
    problemText: "Business evolves but rigid solutions can't keep pace.",
    solution: "Scalable Technology",
    solutionText:
      "Build flexible and scalable software that grows with your business.",
  },
];

export function ChallengeRow({ item, index }) {
  const [active, setActive] = useState(false);

  return (
    <article
      className={`challenge-row ${active ? "active" : ""}`}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onClick={() => setActive((prev) => !prev)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setActive((prev) => !prev);
        }
      }}
    >
      <div className="challenge-number">
        {String(index + 1).padStart(2, "0")}
      </div>

      <div className="challenge-copy">
        {/* Problem */}
        <div className="challenge-problem">
          <span className="challenge-label">THE CHALLENGE</span>
          <h3>{item.problem}</h3>
          <p>{item.problemText}</p>
        </div>

        {/* Solution */}
        <div className="challenge-solution">
          <span className="challenge-label">OUR SOLUTION</span>
          <h3>{item.solution}</h3>
          <p>{item.solutionText}</p>
        </div>
      </div>

      <div className="challenge-hint">
        <span className="hint-problem">+</span>
        <span className="hint-solution">↗</span>
      </div>
    </article>
  );
}

export function ChallengesSection() {
  return (
    <section className="challenges-section" id="challenges">
      <div className="challenges-container">
        <div className="challenges-heading">
          <div>
            <span className="section-eyebrow">WHAT WE SOLVE</span>

            <h2>
              Business challenges.
              <br />
              <span>Technology solutions.</span>
            </h2>
          </div>

          <p>
            Every business has a challenge. We turn yours into an opportunity
            with thoughtful design and technology.
          </p>
        </div>

        <div className="challenges-list">
          {challenges.map((item, index) => (
            <ChallengeRow key={item.id} item={item} index={index} />
          ))}
        </div>

        <div className="challenges-footer">
          <span>HAVE A CHALLENGE IN MIND?</span>

          <a href="#contact" className="challenges-cta">
            Let's solve it together
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

