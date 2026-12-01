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

const services = [
  {
    icon: Code2,
    title: "Web Development",
    desc: "Fast, accessible and scalable websites and web applications built around your business goals.",
    tags: ["React", "Next.js", "Node.js"],
  },
  {
    icon: Smartphone,
    title: "App Development",
    desc: "Intuitive mobile experiences that connect your customers to the services they need.",
    tags: ["Flutter", "React Native", "iOS & Android"],
  },
  {
    icon: BrainCircuit,
    title: "AI & Automation",
    desc: "Practical AI, intelligent workflows and automation that help teams do more with less.",
    tags: ["GenAI", "Machine Learning", "Automation"],
  },
  {
    icon: Database,
    title: "Data-Driven Products",
    desc: "Turn disconnected information into clear insights, useful dashboards and smarter decisions.",
    tags: ["Analytics", "BI", "Data Engineering"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    desc: "Thoughtful product design that makes complex experiences feel simple and natural.",
    tags: ["Research", "Prototyping", "Design Systems"],
  },
  {
    icon: Cloud,
    title: "Cloud & Integrations",
    desc: "Reliable infrastructure and connected systems designed to grow with your operations.",
    tags: ["AWS", "APIs", "DevOps"],
  },
];

// const projects = [
//   {
//     category: "DIGITAL PRODUCT",
//     title: "A better way to manage work",
//     desc: "A streamlined digital workspace concept bringing teams, tasks and information together.",
//     tone: "blue",
//     url: "Product platform",
//   },
//   {
//     category: "AI & AUTOMATION",
//     title: "Intelligence into action",
//     desc: "An AI-powered experience designed to turn everyday data into practical next steps.",
//     tone: "violet",
//     url: "AI experience",
//   },
//   {
//     category: "WEB EXPERIENCE",
//     title: "A storefront built to convert",
//     desc: "A clean commerce experience with a strong visual system and a frictionless journey.",
//     tone: "peach",
//     url: "Commerce website",
//   },
// ];

export function Services() {
  const projectTrackRef = useRef(null);

  useEffect(() => {
  const track = projectTrackRef.current;
  const container = track?.parentElement;

  if (!track || !container) return;

  let isDragging = false;
  let startX = 0;
  let startTranslate = 0;
  let currentTranslate = 0;

  const getPosition = () => {
    const transform = getComputedStyle(track).transform;

    if (transform === "none") return 0;

    return new DOMMatrixReadOnly(transform).m41;
  };

  const startDrag = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    isDragging = true;
    startX = e.clientX;
    currentTranslate = getPosition();
    startTranslate = currentTranslate;

    track.style.animationPlayState = "paused";
    track.style.transform = `translate3d(${currentTranslate}px, 0, 0)`;

    container.classList.add("is-dragging");
    container.setPointerCapture(e.pointerId);
  };

  const drag = (e) => {
    if (!isDragging) return;

    const delta = e.clientX - startX;
    currentTranslate = startTranslate + delta;

    track.style.transform = `translate3d(${currentTranslate}px, 0, 0)`;
  };

  const stopDrag = () => {
    if (!isDragging) return;

    isDragging = false;
    container.classList.remove("is-dragging");

    // Resume autoplay from the animation's normal position
    track.style.transform = "";
    track.style.animationPlayState = "";
  };

  container.addEventListener("pointerdown", startDrag);
  container.addEventListener("pointermove", drag);
  container.addEventListener("pointerup", stopDrag);
  container.addEventListener("pointercancel", stopDrag);

  return () => {
    container.removeEventListener("pointerdown", startDrag);
    container.removeEventListener("pointermove", drag);
    container.removeEventListener("pointerup", stopDrag);
    container.removeEventListener("pointercancel", stopDrag);
  };
}, []);
  return (
    <section className="services section-pad" id="services">
      <div className="services-container">
        <Reveal>
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span>WHAT WE DO</span>
              </div>
              <h2>
                Solutions for a <br />
                <em>changing</em> world.
              </h2>
            </div>
            <p>
              From bold ideas to dependable technology, we bring the right
              skills together to make progress real.
            </p>
          </div>
        </Reveal>

        {/* <div className="service-grid">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} className="service-cell">
                <div className="service-number">0{i + 1}</div>
                <div className="service-icon">
                  <Icon size={23} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="tag-row">
                  {s.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <a
                  href="#contact"
                  className="circle-arrow"
                  aria-label={`Discuss ${s.title}`}
                >
                  <ArrowUpRight size={18} />
                </a>
              </Reveal>
            );
          })}
        </div> */}
      </div>
      
{/* Bottom project preview */}
<div className="hero-projects">
  <div
    className="hero-project-track"
    ref={projectTrackRef}
    onMouseEnter={() => {
      projectTrackRef.current?.classList.add("paused");
    }}
    onMouseLeave={() => {
      projectTrackRef.current?.classList.remove("paused");
    }}
  >
    {[
      ["01 / WEB DEVELOPMENT", "/web-development.webp", "Web Development", "project-one"],
      ["02 / MOBILE APP DEVELOPMENT", "/mobile-app-development.webp", "Mobile App Development", "project-two"],
      ["03 / UI/UX DESIGN", "/ui-ux-design.webp", "UI/UX Design", "project-three"],
      ["04 / AI AUTOMATION", "/ai-automation.webp", "AI Automation", "project-four"],
      ["05 / AI & MACHINE LEARNING", "/ai-machine-learning.webp", "AI and Machine Learning", "project-five"],
      ["06 / AI AGENTS & CHATBOTS", "/ai-agents-chatbots.webp", "AI Agents and Chatbots", "project-six"],
      ["07 / ENTERPRISE SOFTWARE", "/enterprise-software.webp", "Enterprise Software", "project-seven"],
      ["08 / CLOUD & API INTEGRATION", "/cloud-api-integration.webp", "Cloud and API Integration", "project-eight"],
    ].concat([
      ["01 / WEB DEVELOPMENT", "/web-development.webp", "Web Development", "project-one"],
      ["02 / MOBILE APP DEVELOPMENT", "/mobile-app-development.webp", "Mobile App Development", "project-two"],
      ["03 / UI/UX DESIGN", "/ui-ux-design.webp", "UI/UX Design", "project-three"],
      ["04 / AI AUTOMATION", "/ai-automation.webp", "AI Automation", "project-four"],
      ["05 / AI & MACHINE LEARNING", "/ai-machine-learning.webp", "AI and Machine Learning", "project-five"],
      ["06 / AI AGENTS & CHATBOTS", "/ai-agents-chatbots.webp", "AI Agents and Chatbots", "project-six"],
      ["07 / ENTERPRISE SOFTWARE", "/enterprise-software.webp", "Enterprise Software", "project-seven"],
      ["08 / CLOUD & API INTEGRATION", "/cloud-api-integration.webp", "Cloud and API Integration", "project-eight"],
    ]).map(([label, src, alt, className], index) => (
      <div className={`hero-project ${className}`} key={`${className}-${index}`}>
        <span>{label}</span>
        <div className="project-artwork">
          <img src={src} alt={alt} loading="lazy" decoding="async" draggable="false" />
        </div>
      </div>
    ))}
  </div>
</div>

    </section>
  );
}

