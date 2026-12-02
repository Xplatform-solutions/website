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

export function Contact() {
  const [sent, setSent] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    contactNumber: "",
    service: "Web development",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbzbrrTZw_2g6Ek49PFBRdrZE4FXqGjtTbRiAnwqvz9pRYkkBqS7mtFD_joobeH5cuM/exec";

  const submit = async (e) => {
    e.preventDefault();

    setSubmitting(true);
    setSent(false);
    setError("");

    try {
      const payload = new URLSearchParams({
        name: form.name.trim(),
        email: form.email.trim(),
        contactNumber: form.contactNumber,
        service: form.service,
        message: form.message.trim(),
        website: "",
      });

      await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: payload,
      });

      // no-cors responses are opaque: this confirms dispatch,
      // not that Google successfully wrote the spreadsheet row.
      setSent(true);

      setForm({
        name: "",
        email: "",
        contactNumber: "",
        service: "Web development",
        message: "",
      });
    } catch (err) {
      console.error("Enquiry submission error:", err);
      setError("Unable to send your enquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact-simple section-pad" id="contact">
      <div className="contact-simple-container">
        <Reveal>
          <div className="contact-simple-heading">
            <div className="eyebrow">
              <span>LET'S CONNECT</span>
            </div>

            <h2>
              Have an idea?
              <br />
              <em>Let's make it real.</em>
            </h2>

            <p>
              Have a project in mind? Tell us what you're looking to build. We'd
              love to hear from you.
            </p>

            <div className="contact-simple-email">
              <span>EMAIL US DIRECTLY</span>
              <a href="mailto:hello@xplatformsolutions.com">
                hello@xplatformsolutions.com <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <form onSubmit={submit} className="contact-simple-form">
            <input
              type="text"
              name="website"
              tabIndex="-1"
              autoComplete="off"
              aria-hidden="true"
              style={{
                position: "absolute",
                left: "-9999px",
                width: "1px",
                height: "1px",
              }}
            />
            <div className="contact-form-row">
              <label>
                Your name
                <input
                  name="name"
                  value={form.name}
                  onChange={change}
                  placeholder="Enter your name"
                  required
                />
              </label>

              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={change}
                  placeholder="you@company.com"
                  required
                />
              </label>
            </div>

            <div className="contact-form-row">
              <label>
                Contact number
                <input
                  type="tel"
                  name="contactNumber"
                  placeholder="Contact Number"
                  value={form.contactNumber}
                  onChange={change}
                  required
                />
              </label>

              <label>
                Service you're interested in
                <select name="service" value={form.service} onChange={change}>
                  <option>Web development</option>
                  <option>App development</option>
                  <option>AI & automation</option>
                  <option>UI/UX design</option>
                  <option>Data & analytics</option>
                  <option>Cloud & integrations</option>
                  <option>Something else</option>
                </select>
              </label>
            </div>

            <label>
              Tell us about your project
              <textarea
                name="message"
                value={form.message}
                onChange={change}
                placeholder="Describe your project..."
                rows="4"
                required
              />
            </label>

            <button
              className="contact-simple-submit"
              type="submit"
              disabled={submitting}
            >
              {submitting
                ? "Sending..."
                : sent
                  ? "Enquiry sent"
                  : "Send enquiry"}

              <ArrowUpRight size={18} />
            </button>

            {sent && (
              <p className="form-success">
                Your request has been sent. Thank you for contacting us!
              </p>
            )}

            {error && <p className="form-error">{error}</p>}

            <small>
              Your enquiry will open in your default email application.
            </small>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

