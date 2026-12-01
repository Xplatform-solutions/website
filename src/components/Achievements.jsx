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

export function Achievements() {
  const achievements = [
    {
      id: 1,
      title: "30+ Clients Served",
      description:
        "Helping businesses across various industries achieve their goals.",
      type: "brands",
      image: "/clients-served.webp",
    },
    {
      id: 2,
      title: "3 Years of Experience",
      description: "Bringing seasoned expertise to every project.",
      type: "experience",
      image: "/experience.webp",
    },
    {
      id: 3,
      title: "Empowering Brands to Scale",
      description:
        "We help brands redirect resources to fuel innovation and expansion.",
      type: "growth",
      image: "/business-growth.webp",
    },
  ];

  const services = [
    "AI Applications",
    "Cloud & DevOps",
    "Logo Designing",
    "Web Development",
    "App Development",
    "API & System Integrations",
  ];

  return (
    <section className="achievement-section section-pad" id="achievements">
      <div className="achievement-container">
        <div className="achievement-heading">
          {/* <span className="eyebrow">OUR TRACK RECORD</span> */}
          <h2>
            Our <em>Achievements</em>
          </h2>
          <p>
            Curious about what we've accomplished? Let our track record speak
            for itself.
          </p>
        </div>

        <div className="achievement-grid">
          {achievements.map((item) => (
            <article className="achievement-card" key={item.id}>
              <div className={`achievement-visual ${item.type}`}>
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>

              <div className="achievement-info">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// function WhyUs() {
//   const benefits = [
//     [
//       "Built around your goals",
//       "We start with the outcome you need, not a technology looking for a problem.",
//       Target,
//     ],
//     [
//       "Small-team collaboration",
//       "Direct communication, clear ownership and a team that cares about the details.",
//       Users,
//     ],
//     [
//       "Quality at every layer",
//       "We consider usability, performance, security and maintainability from day one.",
//       ShieldCheck,
//     ],
//     [
//       "Practical innovation",
//       "We use emerging tools where they create real value—not just for the novelty.",
//       Zap,
//     ],
//   ];
//   return (
//     <section className="why section-pad">
//       <Reveal>
//         <div className="eyebrow">
//           <span>04</span> / WHY XPLATFORM
//         </div>
//         <div className="why-layout">
//           <h2>
//             Big-picture thinking.
//             <br />
//             <em>Detail-level care.</em>
//           </h2>
//           <div className="benefit-grid">
//             {benefits.map(([t, d, I]) => (
//               <div className="benefit" key={t}>
//                 <I size={22} />
//                 <h3>{t}</h3>
//                 <p>{d}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </Reveal>
//     </section>
//   );
// }

// function Approach() {
//   const steps = [
//     [
//       "Discover",
//       "Understand your users, business context and what success should look like.",
//     ],
//     [
//       "Shape",
//       "Define the right scope, experience and technical direction before we build.",
//     ],
//     [
//       "Build",
//       "Develop in focused iterations, sharing progress and validating decisions.",
//     ],
//     [
//       "Improve",
//       "Launch with confidence, learn from real use and keep making it better.",
//     ],
//   ];
//   return (
//     <section className="approach section-pad" id="approach">
//       <Reveal>
//         <div className="eyebrow">
//           <span>05</span> / HOW WE WORK
//         </div>
//         <div className="section-heading">
//           <h2>
//             A clear path from
//             <br />
//             <em>idea to impact.</em>
//           </h2>
//           <p>
//             Good collaboration makes ambitious work achievable. We keep the
//             process transparent, focused and human.
//           </p>
//         </div>
//       </Reveal>
//       <div className="steps">
//         {steps.map(([t, d], i) => (
//           <Reveal key={t} className="step">
//             <div className="step-index">0{i + 1}</div>
//             <div className="step-main">
//               <h3>{t}</h3>
//               <p>{d}</p>
//             </div>
//             <ArrowUpRight className="step-arrow" />
//           </Reveal>
//         ))}
//       </div>
//     </section>
//   );
// }

