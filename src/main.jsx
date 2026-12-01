
import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./components/App.jsx";
import "./style.css";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCreative } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-creative";
import "./style.css";
import { createPortal } from "react-dom";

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

function Logo({ light = false }) {
  return (
    <a
      className={`brand ${light ? "brand-light" : ""}`}
      href="#home"
      aria-label="XPlatform Solutions home"
    >
      <img src="/logo.png" alt="" />
      <span>
        XPlatform <b>Solutions</b>
      </span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Services", "#services"],
    ["Our Work", "#work"],
    ["Achievements", "#achievements"],
    ["FAQs", "#faqs"],
    ["Contact", "#contact"],
  ];

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
      {/* Left: Logo */}
      <div className="header-left">
        <Logo />
      </div>

      {/* Center: Glass Navigation */}
      <nav className={open ? "nav nav-open" : "nav"}>
        {links.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}

        <a
          className="mobile-cta"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Let's talk <ArrowUpRight size={16} />
        </a>
      </nav>

      {/* Right: CTA */}
      <div className="header-right">
        <a className="button button-dark header-cta" href="#contact">
          Start a project <ArrowUpRight size={16} />
        </a>
      </div>

      {/* Mobile Menu */}
      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 36, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

function Hero() {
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
        <p>
          Thoughtful digital experiences that turn ambitious ideas into
          meaningful solutions.
        </p>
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
              <img src="public\Web-dev.png" alt="Web Development" />
            </div>
          </div>

          <div className="hero-project project-two">
            <span>02 / MOBILE APP DEVELOPMENT</span>
            <div className="project-artwork">
              <img
                src="public\mobile-app-dev.png "
                alt="Mobile App Development"
              />
            </div>
          </div>

          <div className="hero-project project-three">
            <span>03 / UI/UX DESIGN</span>
            <div className="project-artwork">
              <img src="public\ui-ux.png" alt="UI/UX Design" />
            </div>
          </div>

          <div className="hero-project project-four">
            <span>04 / AI AUTOMATION</span>
            <div className="project-artwork">
              <img src="public\ai-automation.png" alt="AI Automation" />
            </div>
          </div>

          <div className="hero-project project-five">
            <span>05 / AI & MACHINE LEARNING</span>
            <div className="project-artwork">
              <img src="public\ai-ml.png" alt="AI and Machine Learning" />
            </div>
          </div>

          <div className="hero-project project-six">
            <span>06 / AI AGENTS & CHATBOTS</span>
            <div className="project-artwork">
              <img src="public\chatbot.png" alt="AI Agents and Chatbots" />
            </div>
          </div>

          <div className="hero-project project-seven">
            <span>07 / ENTERPRISE SOFTWARE</span>
            <div className="project-artwork">
              <img
                src="public\enterprise-software.png"
                alt="Enterprise Software"
              />
            </div>
          </div>

          <div className="hero-project project-eight">
            <span>08 / CLOUD & API INTEGRATION</span>
            <div className="project-artwork">
              <img
                src="public\cloud-integration.png"
                alt="Cloud and API Integration"
              />
            </div>
          </div>
        </div>
      </div> */}
    </section>
  );
}

function Marquee() {
  const items = [
    "WEB & APP DEVELOPMENT",
    "AI / AUTOMATION",
    "PRODUCT DESIGN",
    "DATA & ANALYTICS",
    "CLOUD & INTEGRATION",
  ];
  return (
    <div className="marquee">
      <div className="marquee-track">
        {[...items, ...items, ...items].map((x, i) => (
          <span key={i}>
            {x}
            <i>✳</i>
          </span>
        ))}
      </div>
    </div>
  );
}

function BrandStatement() {
  return (
    <section className="brand-statement">
      <div className="brand-statement-content">
        <img
          src="/founder.png"
          alt="Founder, Yash Soni"
          className="brand-statement-avatar"
        />

        <blockquote>
          It's not the lines we type,
          <br />
          it's the solutions they unlock.
        </blockquote>

        <p className="brand-statement-author">- Founder, Yash Soni</p>
      </div>
    </section>
  );
}

const challenges = [
  {
    id: 1,
    problem: "Outdated Digital Presence",
    problemText: "Outdated website or app turns away potential clients.",
    solution: "Modern Digital Experiences",
    solutionText:
      "Modern web and app designs that impress visitors and convert them into customers.",
    problemImage: "/images/challenges/digital-problem.png",
    solutionImage: "/images/challenges/digital-solution.png",
  },
  {
    id: 2,
    problem: "Lack of Technical Expertise",
    problemText:
      "Struggling with evolving technology and costly in-house teams.",
    solution: "Expert Technology Team",
    solutionText:
      "Access skilled developers and AI specialists to bring your ideas to life.",
    problemImage: "/images/challenges/team-problem.png",
    solutionImage: "/images/challenges/team-solution.png",
  },
  {
    id: 3,
    problem: "Inefficient Processes",
    problemText: "Manual work and outdated tools slow teams down.",
    solution: "Intelligent Automation",
    solutionText:
      "Automate repetitive workflows and connect systems to improve productivity.",
    problemImage: "/images/challenges/process-problem.png",
    solutionImage: "/images/challenges/process-solution.png",
  },
  {
    id: 4,
    problem: "Inconsistent Branding",
    problemText: "Brand looks different across platforms, weakening trust.",
    solution: "Consistent Brand Identity",
    solutionText:
      "Create a unified visual identity and consistent experience across every platform.",
    problemImage: "/images/challenges/branding-problem.png",
    solutionImage: "/images/challenges/branding-solution.png",
  },
  {
    id: 5,
    problem: "Low Online Visibility",
    problemText: "Brand buried in search results with weak online presence.",
    solution: "Stronger Digital Presence",
    solutionText:
      "Improve discoverability through modern websites, SEO and digital strategies.",
    problemImage: "/images/challenges/visibility-problem.png",
    solutionImage: "/images/challenges/visibility-solution.png",
  },
  {
    id: 6,
    problem: "Ever-Changing Demands",
    problemText: "Business evolves but rigid solutions can't keep pace.",
    solution: "Scalable Technology",
    solutionText:
      "Build flexible and scalable software that grows with your business.",
    problemImage: "/images/challenges/demands-problem.png",
    solutionImage: "/images/challenges/demands-solution.png",
  },
];

function ChallengeRow({ item, index }) {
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

function ChallengesSection() {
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

function WhyChooseUs() {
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

function Intro() {
  return (
    <section className="intro section-pad">
      <Reveal>
        <div className="eyebrow">
          <span>01</span> / WHO WE ARE
        </div>
        <div className="intro-layout">
          <h2>
            Technology should move your business <em>forward.</em>
          </h2>
          <div className="intro-text">
            <p>
              At XPlatform Solutions, we bring design, engineering and emerging
              technology together to solve meaningful business challenges.
            </p>
            <p>
              From the first sketch to launch and beyond, we turn complex ideas
              into useful, reliable digital experiences.
            </p>
            <a className="text-link" href="#approach">
              Get to know our approach <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Services() {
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
      ["01 / WEB DEVELOPMENT", "/Web-dev.png", "Web Development", "project-one"],
      ["02 / MOBILE APP DEVELOPMENT", "/mobile-app-dev.png", "Mobile App Development", "project-two"],
      ["03 / UI/UX DESIGN", "/ui-ux.png", "UI/UX Design", "project-three"],
      ["04 / AI AUTOMATION", "/ai-automation.png", "AI Automation", "project-four"],
      ["05 / AI & MACHINE LEARNING", "/ai-ml.png", "AI and Machine Learning", "project-five"],
      ["06 / AI AGENTS & CHATBOTS", "/chatbot.png", "AI Agents and Chatbots", "project-six"],
      ["07 / ENTERPRISE SOFTWARE", "/Enterprise-software.png", "Enterprise Software", "project-seven"],
      ["08 / CLOUD & API INTEGRATION", "/Cloud-integration.png", "Cloud and API Integration", "project-eight"],
    ].concat([
      ["01 / WEB DEVELOPMENT", "/Web-dev.png", "Web Development", "project-one"],
      ["02 / MOBILE APP DEVELOPMENT", "/mobile-app-dev.png", "Mobile App Development", "project-two"],
      ["03 / UI/UX DESIGN", "/ui-ux.png", "UI/UX Design", "project-three"],
      ["04 / AI AUTOMATION", "/ai-automation.png", "AI Automation", "project-four"],
      ["05 / AI & MACHINE LEARNING", "/ai-ml.png", "AI and Machine Learning", "project-five"],
      ["06 / AI AGENTS & CHATBOTS", "/chatbot.png", "AI Agents and Chatbots", "project-six"],
      ["07 / ENTERPRISE SOFTWARE", "/Enterprise-software.png", "Enterprise Software", "project-seven"],
      ["08 / CLOUD & API INTEGRATION", "/Cloud-integration.png", "Cloud and API Integration", "project-eight"],
    ]).map(([label, src, alt, className], index) => (
      <div className={`hero-project ${className}`} key={`${className}-${index}`}>
        <span>{label}</span>
        <div className="project-artwork">
          <img src={src} alt={alt} draggable="false" />
        </div>
      </div>
    ))}
  </div>
</div>

    </section>
  );
}

const projects = [
  {
    id: 1,
    title: "HRMS Portal",
    category: "Enterprise Software",
    tone: "blue",
    desc: "A complete HR management platform for employee operations and automation.",
    overview:
      "An integrated HRMS platform designed to simplify employee management, attendance, payroll workflows and organizational operations.",
    challenge:
      "Managing employee records, attendance and HR processes across disconnected systems.",
    solution:
      "A centralized HR platform with employee management, attendance tracking, dashboards and automated HR workflows.",
    technologies: ["React", "Node.js", "MongoDB", "Express"],
    features: [
      "Employee management",
      "Attendance tracking",
      "HR automation",
      "Analytics dashboard",
    ],
    screenshots: [
      "/projects/project1/cover.png",
      "/projects/project1/1.png",
      "/projects/project1/2.png",
      "/projects/project1/3.png",
      "/projects/project1/4.png",
      "/projects/project1/5.png",
      "/projects/project1/6.png",
    ],
  },
  
{
  id: 2,
  title: "The Housing Stories",
  category: "Web Development",
  tone: "teal",
  desc: "A modern real estate platform for discovering properties, scheduling visits and managing property bookings.",
  overview:
    "A responsive real estate platform that connects property seekers with property owners through property listings, advanced search, scheduled visits and secure online payments.",
  challenge:
    "Finding suitable properties, coordinating property visits and managing bookings through traditional methods was time-consuming and inconvenient.",
  solution:
    "Developed a centralized real estate platform with property discovery, location-based search, visit scheduling, online payments and property management features.",
  technologies: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JavaScript",
    "REST APIs",
    "AWS"
  ],
  features: [
    "Property listings and discovery",
    "Location-based property search",
    "Property visit scheduling",
    "Online payment integration",
    "Property management dashboard",
    "User authentication and profiles",
    "Booking and payment tracking",
    "Responsive mobile-friendly design"
  ],
    screenshots: [
      "/projects/project2/cover.png",
      "/projects/project2/1.png",
      "/projects/project2/2.png",
      "/projects/project2/3.png",
      "/projects/project2/4.png",
      "/projects/project2/5.png",
      "/projects/project2/6.png",
    ],
},

  // {
  //   id: 3,
  //   title: "AI Knowledge Assistant",
  //   category: "AI & Machine Learning",
  //   tone: "green",
  //   desc: "An intelligent knowledge assistant powered by retrieval-augmented generation.",
  //   overview:
  //     "An AI-powered application that allows users to interact with documents and retrieve relevant information.",
  //   challenge:
  //     "Finding specific information across large collections of documents.",
  //   solution:
  //     "A conversational AI assistant using document retrieval and language models.",
  //   technologies: ["Python", "LangChain", "FAISS", "LLM"],
  //   features: [
  //     "Document processing",
  //     "Semantic search",
  //     "AI-powered answers",
  //     "Knowledge retrieval",
  //   ],
  //   screenshots: [
  //     "/images/projects/ai-assistant/chat.png",
  //     "/images/projects/ai-assistant/documents.png",
  //     "/images/projects/ai-assistant/results.png",
  //   ],
  // },
];

function Work() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const openProject = (project) => {
    setSelectedProject(project);
    setActiveImage(0);
    document.body.style.overflow = "hidden";
  };

  const closeProject = () => {
    setSelectedProject(null);
    setActiveImage(0);
    document.body.style.overflow = "";
  };

  const changeImage = (direction) => {
    setActiveImage((current) => {
      const total = selectedProject.screenshots.length;
      return (current + direction + total) % total;
    });
  };

  useEffect(() => {
    if (!selectedProject) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [selectedProject]);

  return (
    <section className="work section-pad" id="work">
      <div className="challenges-container">
        <Reveal>
          <div className="section-heading">
            <div>
              <div className="eyebrow">
                <span>OUR WORK</span>
              </div>

              <h2>
                Ideas turned into
                <br />
                <em>real experiences.</em>
              </h2>
            </div>

            <p>
              Explore a selection of projects, digital products and technology
              solutions we've worked on.
            </p>
          </div>
        </Reveal>

        {/* PROJECT SLIDER */}

        <Swiper
          className="work-swiper"
          modules={[Autoplay]}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          loop={projects.length > 1}
          speed={700}
          slidesPerView={1}
          spaceBetween={22}
          breakpoints={{
            600: {
              slidesPerView: 1,
            },
            1024: {
              slidesPerView: 2,
            },
          }}
        >
          {projects.map((project, index) => (
            <SwiperSlide key={project.id}>
              <article
                className={`portfolio-card project-${project.tone}`}
                onClick={() => openProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter") openProject(project);
                }}
              >
                <div className="portfolio-meta">
                  <span>{project.category}</span>
                  <span>
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(projects.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="portfolio-preview">
                  <img
                    src={project.screenshots[0]}
                    alt={`${project.title} project screenshot`}
                    loading="lazy"
                  />

                  <div className="portfolio-overlay">
                    <span>VIEW PROJECT</span>
                    <ArrowUpRight size={22} />
                  </div>
                </div>

                <div className="portfolio-info">
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.desc}</p>
                  </div>

                  <span className="portfolio-open">
                    <ArrowUpRight size={19} />
                  </span>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="work-foot">
          <span>SELECTED PROJECTS & DIGITAL EXPERIENCES</span>
          <span>CLICK ANY PROJECT TO EXPLORE</span>
        </div>
      </div>

      {/* PROJECT DETAILS MODAL */}

      {selectedProject &&
        createPortal(
          <div className="project-modal-backdrop" onClick={closeProject}>
            <div
              className="project-modal"
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.title} project details`}
            >
              <button
                className="project-modal-close"
                onClick={closeProject}
                aria-label="Close project details"
              >
                <X size={22} />
              </button>

              <div className="project-modal-content">
                <div className="project-modal-heading">
                  <span className="eyebrow">{selectedProject.category}</span>

                  <h2>{selectedProject.title}</h2>

                  <p>{selectedProject.desc}</p>
                </div>

                {/* SCREENSHOT GALLERY */}

                <div className="project-gallery">
                  <div className="project-gallery-main">
                    <img
                      src={selectedProject.screenshots[activeImage]}
                      alt={`${selectedProject.title} screenshot ${activeImage + 1}`}
                    />

                    {selectedProject.screenshots.length > 1 && (
                      <div className="gallery-controls">
                        <button
                          onClick={() => changeImage(-1)}
                          aria-label="Previous screenshot"
                        >
                          <ChevronLeft />
                        </button>

                        <span>
                          {activeImage + 1} /{" "}
                          {selectedProject.screenshots.length}
                        </span>

                        <button
                          onClick={() => changeImage(1)}
                          aria-label="Next screenshot"
                        >
                          <ChevronRight />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="project-thumbnails">
                    {selectedProject.screenshots.map((image, index) => (
                      <button
                        key={image}
                        className={activeImage === index ? "selected" : ""}
                        onClick={() => setActiveImage(index)}
                        aria-label={`View screenshot ${index + 1}`}
                      >
                        <img src={image} alt="" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* PROJECT OVERVIEW */}

                <div className="project-details-grid">
                  <div>
                    <span className="project-detail-label">OVERVIEW</span>
                    <p>{selectedProject.overview}</p>
                  </div>

                  <div>
                    <span className="project-detail-label">THE CHALLENGE</span>
                    <p>{selectedProject.challenge}</p>
                  </div>

                  <div>
                    <span className="project-detail-label">OUR SOLUTION</span>
                    <p>{selectedProject.solution}</p>
                  </div>

                  <div>
                    <span className="project-detail-label">KEY FEATURES</span>
                    <div className="project-feature-list">
                      {selectedProject.features.map((feature) => (
                        <span key={feature}>{feature}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* TECHNOLOGIES */}

                <div className="project-technologies">
                  <span className="project-detail-label">
                    TECHNOLOGIES USED
                  </span>

                  <div className="tag-row">
                    {selectedProject.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}

function Comparison() {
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

function Achievements() {
  const achievements = [
    {
      id: 1,
      title: "30+ Clients Served",
      description:
        "Helping businesses across various industries achieve their goals.",
      type: "brands",
      image: "/achievement1.png",
    },
    {
      id: 2,
      title: "3 Years of Experience",
      description: "Bringing seasoned expertise to every project.",
      type: "experience",
      image: "/achievement2.png",
    },
    {
      id: 3,
      title: "Empowering Brands to Scale",
      description:
        "We help brands redirect resources to fuel innovation and expansion.",
      type: "growth",
      image: "/achievement3.png",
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

function FAQ() {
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

function Contact() {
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

function Footer() {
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

        <a href="#contact" className="footer-cta-button">
          Start a Project <span>→</span>
        </a>
      </div>

      <div className="footer-divider"></div>

      {/* FOOTER CONTENT */}
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <div className="header-left">
              <Logo />
            </div>
            {/* <span>
              XPlatform <b>Solutions</b>
            </span> */}
          </a>

          <p>
            Building digital solutions.
            <br />
            Empowering businesses.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="LinkedIn">
              in
            </a>
            <a href="#" aria-label="Instagram">
              ◎
            </a>
            <a href="#" aria-label="Facebook">
              f
            </a>
            <a href="#" aria-label="YouTube">
              ▶
            </a>
          </div>

          <a className="footer-email" href="mailto:hello@xplatformsolution.com">
            Contact us: hello@xplatformsolution.com
          </a>
        </div>

        <div className="footer-links">
          <div>
            <h4>EXPLORE</h4>
            <a href="#services">Our Services</a>
            <a href="#work">Our Work</a>
            <a href="#achievements">Achievements</a>
            <a href="#why-us">Why Choose Us</a>
          </div>

          <div>
            <h4>COMPANY</h4>
            <a href="#about">About Us</a>
            <a href="#contact">Contact</a>
            <a href="#faq">FAQs</a>
            <a href="#home">Back to Top ↑</a>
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

function Cursor() {
  const dot = useRef(null),
    ring = useRef(null);
  useEffect(() => {
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const move = (e) => {
      gsap.to(dot.current, { x: e.clientX, y: e.clientY, duration: 0.12 });
      gsap.to(ring.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.38,
        ease: "power3.out",
      });
    };
    const enter = () => ring.current?.classList.add("cursor-hover"),
      leave = () => ring.current?.classList.remove("cursor-hover");
    window.addEventListener("mousemove", move);
    const targets = document.querySelectorAll("a,button");
    targets.forEach((el) => {
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
    });
    return () => {
      window.removeEventListener("mousemove", move);
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
    };
  }, []);
  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
    </>
  );
}

// function App() {
//   useEffect(() => {
//     const refresh = () => ScrollTrigger.refresh();
//     const timer = setTimeout(refresh, 500);
//     return () => clearTimeout(timer);
//   }, []);
//   return (
//     <>
//       <Cursor />
//       <Header />
//       <main>
//         <Hero />
//         <Marquee />
//         {/* <BrandStatement /> */}
//         <ChallengesSection />
//         <WhyChooseUs />
//         {/* <Intro /> */}
//         <Services />
//         <Work />
//         <Comparison />
//         <Achievements />
//         {/* <WhyUs /> */}
//         {/* <Approach /> */}
//         {/* <Achievements /> */}
//         <FAQ />
//         <Contact />
//       </main>
//       <Footer />
//     </>
//   );
// }

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
