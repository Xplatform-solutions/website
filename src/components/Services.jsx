import { Reveal } from "./Header.jsx";
import  { useEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  Code2,
  Smartphone,
  BrainCircuit,
  Cloud,
  Palette,
  Zap,
  Layers3,

} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export const services = [
  {
    icon: Code2,
    title: "Web Development",
    slug: "web-development",
    desc: "Modern, responsive and high-performance websites and web applications.",
    tags: ["React", "Next.js", "Node.js"],
    details:
      "We build fast, secure and scalable websites tailored to your business goals. From corporate websites to complex web applications, we create digital experiences that help businesses grow.",
    features: [
      "Business & Corporate Websites",
      "Custom Web Applications",
      "E-commerce Development",
      "Frontend & Backend Development",
      "Website Maintenance & Optimization",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    slug: "mobile-app-development",
    desc: "Powerful mobile applications for Android and iOS platforms.",
    tags: ["Flutter", "React Native", "iOS & Android"],
    details:
      "We develop intuitive and feature-rich mobile applications that deliver seamless experiences across Android and iOS devices.",
    features: [
      "Android App Development",
      "iOS App Development",
      "Cross-platform Applications",
      "API & Backend Integration",
      "App Maintenance & Support",
    ],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    slug: "ui-ux-design",
    desc: "Beautiful, intuitive and user-focused digital product experiences.",
    tags: ["Research", "Figma", "Prototyping"],
    details:
      "We design meaningful digital experiences through research, creative thinking and user-centered design principles.",
    features: [
      "Website UI/UX Design",
      "Mobile App Design",
      "Wireframing & Prototyping",
      "Design Systems",
      "User Experience Research",
    ],
  },
  {
    icon: Zap,
    title: "AI Automation",
    slug: "ai-automation",
    desc: "Automate repetitive workflows and improve business productivity.",
    tags: ["n8n", "Python", "Workflows"],
    details:
      "We implement intelligent automation solutions that reduce manual work, connect business systems and improve operational efficiency.",
    features: [
      "Business Process Automation",
      "Workflow Automation",
      "CRM & API Automation",
      "Document Processing",
      "AI-powered Workflows",
    ],
  },
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    slug: "ai-machine-learning",
    desc: "Transform business data into intelligent and predictive solutions.",
    tags: ["Python", "ML", "Deep Learning"],
    details:
      "We develop intelligent systems using machine learning and AI to help businesses analyze information, automate decisions and solve complex problems.",
    features: [
      "Predictive Analytics",
      "Machine Learning Models",
      "Computer Vision",
      "Natural Language Processing",
      "Data Science Solutions",
    ],
  },
  {
    icon: Sparkles,
    title: "AI Agents & Chatbots",
    slug: "ai-agents-chatbots",
    desc: "Build intelligent conversational assistants for your business.",
    tags: ["LLMs", "RAG", "LangChain"],
    details:
      "We create AI-powered assistants that understand business information, answer questions and help automate customer and internal operations.",
    features: [
      "AI Customer Support Chatbots",
      "Custom AI Agents",
      "RAG Knowledge Assistants",
      "WhatsApp Chatbots",
      "LLM Integration",
    ],
  },
  {
    icon: Layers3,
    title: "Enterprise Software",
    slug: "enterprise-software",
    desc: "Custom software solutions designed around your business operations.",
    tags: ["ERP", "CRM", "Custom Software"],
    details:
      "We develop scalable business software that simplifies operations, centralizes information and improves team productivity.",
    features: [
      "Custom Business Software",
      "ERP & CRM Development",
      "Management Portals",
      "Business Process Systems",
      "Third-party Integrations",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud & API Integration",
    slug: "cloud-api-integration",
    desc: "Connect systems and deploy reliable, scalable cloud infrastructure.",
    tags: ["AWS", "REST APIs", "DevOps"],
    details:
      "We help businesses build connected digital ecosystems through cloud infrastructure, API integrations and reliable deployment solutions.",
    features: [
      "AWS Cloud Deployment",
      "REST API Development",
      "Third-party API Integration",
      "Cloud Migration",
      "DevOps & Infrastructure",
    ],
  },
];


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

        <div className="service-grid">
          {services.map((s, i) => {
            const Icon = s.icon;

            return (
              <Reveal key={s.slug} className="service-cell">
                <a href={`/services/${s.slug}`} className="service-card">
                  <div className="service-card-top">
                    <span className="service-number">0{i + 1}</span>

                    <div className="service-icon">
                      <Icon size={25} strokeWidth={1.7} />
                    </div>

                    <ArrowUpRight className="service-arrow" size={22} />
                  </div>

                  <h3>{s.title}</h3>

                  <p>{s.desc}</p>

                  <div className="tag-row">
                    {s.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="service-card-bottom">
                    <span>Explore Service</span>
                    <ArrowRight size={16} />
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
