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

export function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-kicker", {
        y: 20,
        opacity: 0,
        duration: 0.6,
      })
        .from(
          ".hero-title .line",
          {
            yPercent: 110,
            opacity: 0,
            stagger: 0.15,
            duration: 0.9,
          },
          "-=0.2",
        )
        .from(
          ".hero-copy, .hero-actions, .hero-proof",
          {
            y: 20,
            opacity: 0,
            stagger: 0.15,
            duration: 0.7,
          },
          "-=0.3",
        )
        .from(
          ".floating-card",
          {
            scale: 0.8,
            opacity: 0,
            stagger: 0.2,
            duration: 0.8,
          },
          "-=0.6",
        );

      gsap.to(".testimonial-left", {
        y: -15,
        rotation: -1,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".testimonial-right", {
        y: 15,
        rotation: 1,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".hero-decoration", {
        rotation: 360,
        duration: 25,
        repeat: -1,
        ease: "none",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero hero-reference" id="home" ref={heroRef}>
      <div className="hero-grid"></div>
      <div className="hero-decoration"></div>

      {/* Left floating card */}
      <div className="floating-card testimonial-left">
        <span className="quote-mark">“</span>
        <h1>
        <p>
          Thoughtful digital experiencesThoughtful digital experiences that turn ambitious ideas into
          meaningful solutions.
        </p>
        </h1>
        <strong>DESIGN WITH PURPOSE</strong>
      </div>

      {/* Right floating card */}
      <div className="floating-card testimonial-right">
        <span className="quote-mark">“</span>
        <p>
          Smart engineering, modern technology and solutions built to grow with
          your business.
        </p>
        <strong>ENGINEERED TO SCALE</strong>
      </div>

      {/* Center content */}
      <div className="hero-center">
        <div className="hero-kicker">
          <span className="status-dot"></span>
          XPLATFORM SOLUTIONS
          <ArrowRight size={15} />
        </div>

        <h1 className="hero-title">
          <span className="line-wrap">
            <span className="line">Your Vision.</span>
          </span>

          <span className="line-wrap">
            <span className="line">
              <em>Our Technology.</em> <br />
              Your Success.
            </span>
          </span>
        </h1>

        <p className="hero-copy">
          We build intelligent digital products, powerful applications and
          scalable technology solutions that move businesses forward.
        </p>

        <div className="hero-actions">
          <a href="#contact" className="button button-dark">
            <span className="cta-icon">
              <ArrowUpRight size={16} />
            </span>
            Book a Free Consultation
          </a>
        </div>

        <div className="hero-proof">
          <div className="proof-avatars">
            <span>XP</span>
            <span>AI</span>
            <span>DEV</span>
            <span>+</span>
          </div>

          <div className="proof-details">
            <div className="stars">★★★★★</div>
            <small>Technology. Creativity. Results.</small>
          </div>
        </div>
      </div>
      {/* Bottom project preview */}
      {/* <div className="hero-projects">
        <div className="hero-project-track">
          <div className="hero-project project-one">
            <span>01 / WEB DEVELOPMENT</span>
            <div className="project-artwork">
              <img src="/web-development.webp" alt="Web Development" />
            </div>
          </div>

          <div className="hero-project project-two">
            <span>02 / MOBILE APP DEVELOPMENT</span>
            <div className="project-artwork">
              <img
                src="/mobile-app-development.webp"
                alt="Mobile App Development"
              />
            </div>
          </div>

          <div className="hero-project project-three">
            <span>03 / UI/UX DESIGN</span>
            <div className="project-artwork">
              <img src="/ui-ux-design.webp" alt="UI/UX Design" />
            </div>
          </div>

          <div className="hero-project project-four">
            <span>04 / AI AUTOMATION</span>
            <div className="project-artwork">
              <img src="/ai-automation.webp" alt="AI Automation" />
            </div>
          </div>

          <div className="hero-project project-five">
            <span>05 / AI & MACHINE LEARNING</span>
            <div className="project-artwork">
              <img src="/ai-machine-learning.webp" alt="AI and Machine Learning" />
            </div>
          </div>

          <div className="hero-project project-six">
            <span>06 / AI AGENTS & CHATBOTS</span>
            <div className="project-artwork">
              <img src="/ai-agents-chatbots.webp" alt="AI Agents and Chatbots" />
            </div>
          </div>

          <div className="hero-project project-seven">
            <span>07 / ENTERPRISE SOFTWARE</span>
            <div className="project-artwork">
              <img
                src="/enterprise-software.webp"
                alt="Enterprise Software"
              />
            </div>
          </div>

          <div className="hero-project project-eight">
            <span>08 / CLOUD & API INTEGRATION</span>
            <div className="project-artwork">
              <img
                src="/cloud-api-integration.webp"
                alt="Cloud and API Integration"
              />
            </div>
          </div>
        </div>
      </div> */}
    </section>
  );
}

