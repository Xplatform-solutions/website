import { Logo } from "./Header.jsx";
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

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid-bg"></div>

      {/* CTA */}
      <div className="footer-cta">
        <span className="footer-kicker">YOUR NEXT BIG IDEA STARTS HERE</span>

        <h2>
          Ready to build
          <br />
          <span>something great?</span>
        </h2>

        <p>
          Let's turn your vision into powerful digital experiences. Build,
          innovate and grow with XPlatform Solutions.
        </p>

        <a href="/#contact" className="footer-cta-button">
          Start a Project <span>→</span>
        </a>
      </div>

      <div className="footer-divider"></div>

      {/* FOOTER CONTENT */}
      <div className="footer-main">
        <div className="footer-brand">
          <div className="footer-logo">
            <Logo />
          </div>

          <p>
            Building digital solutions.
            <br />
            Empowering businesses.
          </p>


          <a className="footer-email" href="mailto:hello@xplatformsolutions.com">
            Contact us: hello@xplatformsolutions.com
          </a>
        </div>

        <div className="footer-links">
          <div>
            <h4>EXPLORE</h4>
            <a href="/#services">Our Services</a>
            <a href="/#work">Our Work</a>
            <a href="/#achievements">Achievements</a>
            <a href="/#why-choose-us">Why Choose Us</a>
          </div>

          <div>
            <h4>SERVICES</h4>
            <a href="/services/web-development/">Web Development</a>
            <a href="/services/mobile-app-development/">Mobile App Development</a>
            <a href="/services/ai-automation/">AI &amp; Automation</a>
            <a href="/services/data-driven-products/">Data &amp; Analytics</a>
            <a href="/services/ui-ux-design/">UI/UX Design</a>
            <a href="/services/cloud-integrations/">Cloud &amp; Integrations</a>
          </div>
          <div>
            <h4>COMPANY</h4>
            <a href="/#home">About Us</a>
            <a href="/#contact">Contact</a>
            <a href="/#faqs">FAQs</a>
            <a href="/#home">Back to Top ↑</a>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} XPlatform Solutions. All rights reserved.
        </span>
        <span>Designed to build what's next.</span>
      </div>

      <div className="footer-watermark">XPlatform</div>
    </footer>
  );
}

