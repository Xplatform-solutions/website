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

export function Comparison() {
  const comparisons = [
    [
      "Cost",
      "Fair, transparent pricing",
      "$$$ (salary + benefits)",
      "$$$ – $$$$ (project-based)",
    ],
    [
      "Expertise",
      "Experienced, diverse skills",
      "Limited to individual hires",
      "Varies by agency",
    ],
    [
      "Turnaround",
      "Fast and reliable delivery",
      "Weeks + onboarding",
      "Often slower",
    ],
    [
      "Flexibility",
      "Scale up or down anytime",
      "Contracts required",
      "Project-based",
    ],
    ["Design", "Modern and original", "Depends on team", "Agency styles vary"],
    [
      "Client Focus",
      "Custom solutions",
      "Internal priorities",
      "Multiple clients at once",
    ],
    [
      "Support",
      "Ongoing partnership",
      "Internal capacity",
      "Often ends at delivery",
    ],
  ];

  return (
    <section className="comparison-section section-pad" id="why-us">
      <div className="comparison-container">
        <div className="comparison-heading">
          <span className="eyebrow">WHY XPLATFORM</span>
          <h2>
            What Makes Us <em>Different</em>
          </h2>
          <p>
            Why leading businesses choose us over hiring or outsourcing
            elsewhere?
          </p>
        </div>

        <div className="comparison-table-wrap">
          <table className="comparison-table">
            <thead>
              <tr>
                <th></th>
                <th className="comparison-brand">
                  <span className="brand-star">✧</span>
                  XPlatform Solutions
                </th>
                <th>Hiring Employees</th>
                <th>Other Agencies</th>
              </tr>
            </thead>

            <tbody>
              {comparisons.map((row, index) => (
                <tr key={index}>
                  <th scope="row">{row[0]}</th>
                  <td className="comparison-positive">
                    <span className="comparison-check">✓</span>
                    {row[1]}
                  </td>
                  <td className="comparison-negative">
                    <span className="comparison-cross">×</span>
                    {row[2]}
                  </td>
                  <td className="comparison-negative">
                    <span className="comparison-cross">×</span>
                    {row[3]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

