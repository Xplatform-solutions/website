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
      "/projects/project1/hrms-portal-cover.webp",
      "/projects/project1/screenshot-01.webp",
      "/projects/project1/screenshot-02.webp",
      "/projects/project1/screenshot-03.webp",
      "/projects/project1/screenshot-04.webp",
      "/projects/project1/screenshot-05.webp",
      "/projects/project1/screenshot-06.webp",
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
      "/projects/project2/housing-platform-cover.webp",
      "/projects/project2/screenshot-01.webp",
      "/projects/project2/screenshot-02.webp",
      "/projects/project2/screenshot-03.webp",
      "/projects/project2/screenshot-04.webp",
      "/projects/project2/screenshot-05.webp",
      "/projects/project2/screenshot-06.webp",
    ],
},

{
  id: 3,
  title: "Matrimonial App",
  category: "Mobile Application",
  tone: "rose",
  desc: "A modern matrimonial mobile application that helps users discover compatible life partners, connect and build meaningful relationships.",
  overview:
    "A feature-rich matrimonial application designed to simplify the partner discovery journey. Users can create profiles, explore nearby partners, discover matches, chat with other members and manage their matrimonial preferences through an intuitive mobile experience.",
  challenge:
    "Finding compatible life partners, discovering genuine profiles and connecting with potential matches can be challenging. Traditional matchmaking approaches often lack convenience, accessibility and an engaging digital experience.",
  solution:
    "Developed a user-friendly matrimonial application with profile management, partner discovery, nearby search, match browsing and real-time communication features. The platform provides a centralized experience for discovering and connecting with potential life partners.",
  technologies: [
    "Flutter",
    "Firebase",
    "Node.js",
    "Express.js",
    "MongoDB",
    "REST APIs",
    "Push Notifications"
  ],
  features: [
    "User registration and secure login",
    "Google authentication and OTP login",
    "Personal profile creation and management",
    "Nearby partner discovery",
    "Advanced partner search",
    "Match discovery and browsing",
    "Detailed partner profiles",
    "Real-time chat and messaging",
    "Push notifications",
    "Saved profiles and favourites",
    "Premium membership",
    "Wallet and payment management",
    "Profile sharing",
    "Multi-language support",
    "Account and privacy settings",
    "Responsive mobile-first interface"
  ],
  screenshots: [
    "/projects/project3/Cover.webp",
    "/projects/project3/1.webp",
  ],
},


{
  id: 4,
  title: "Exam Portal",
  category: "Web Development",
  tone: "blue",
  desc: "A secure online examination platform for creating exams, managing candidates, conducting assessments and tracking results.",
  overview:
    "A comprehensive online examination platform designed to simplify digital assessments for organizations and educational institutions. It provides separate student and admin portals for exam management, question paper creation, candidate registration, online examinations, evaluation and result tracking.",
  challenge:
    "Managing examinations manually, creating multiple question paper sets, monitoring candidate activities and evaluating results can be time-consuming. Traditional examination systems also lack centralized management and effective online assessment capabilities.",
  solution:
    "Developed a centralized examination platform with dedicated admin and student portals. Administrators can create exams, manage question sets, import questions through Excel, monitor candidate submissions and evaluate results, while students can register and complete timed online examinations through a secure interface.",
  technologies: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JavaScript",
    "REST APIs",
    "Docker",
    "AWS EC2"
  ],
  features: [
    "Separate Admin and Student Portals",
    "Exam Creation and Management",
    "Multiple Question Paper Sets",
    "Excel-Based Question Import",
    "MCQ and Descriptive Questions",
    "Candidate Registration and Management",
    "Timed Online Examinations",
    "Automatic Answer Saving",
    "Online Exam Monitoring",
    "Browser Activity Monitoring",
    "Face Detection and Proctoring",
    "Warning-Based Exam Monitoring",
    "Automatic Exam Submission",
    "Manual and Automatic Evaluation",
    "Results and Performance Dashboard",
    "Email Notifications",
    "Exam History and Submission Tracking",
    "Responsive User Interface"
  ],
  screenshots: [
    "/projects/project4/cover.webp",
    "/projects/project4/1.webp",
    "/projects/project4/2.webp",
    "/projects/project4/3.webp",
    "/projects/project4/4.webp",
    "/projects/project4/5.webp",
  ],
},

{
  id: 5,
  title: "Training Portal",
  category: "Web Development",
  tone: "blue",
  desc: "A comprehensive employee training and development platform for managing people, training programs, assessments, interviews and organizational performance.",
  overview:
    "A centralized training management platform designed to streamline employee development and organizational operations. It provides dedicated management features for employee records, business units, training materials, technical domains, interviews, bench tracking, assessments and performance insights.",
  challenge:
    "Managing employee information, training activities, technical skill development, interview schedules and deployment status across different teams can become complex. Disconnected workflows make it difficult to track employee progress, coordinate training programs and maintain organizational visibility.",
  solution:
    "Developed a centralized Training Portal with an administrative dashboard that brings employee management, training operations, interview coordination and performance tracking into one platform. Administrators can manage engineers, organize training materials, monitor bench and deployment status, coordinate interviews and analyze organizational data through interactive dashboards.",
  technologies: [
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JavaScript",
    "REST APIs",
    "Docker",
    "AWS EC2"
  ],
  features: [
    "Centralized Admin Dashboard",
    "Employee and Engineer Management",
    "Bulk Employee Upload",
    "Business Unit Management",
    "Business Unit Categories",
    "Training Program Management",
    "Training Materials and Resources",
    "Technical Domain Management",
    "Interview Scheduling and Management",
    "Bench Tracking and Monitoring",
    "Employee Deployment Tracking",
    "Trainer Assignment",
    "Client Interview Management",
    "Mock Interview Tracking",
    "Client Submission Management",
    "Email Communication",
    "Automated Email Workflows",
    "Community and Knowledge Sharing",
    "Organizational Analytics and Insights",
    "Role-Based Admin Access",
    "Mobile-Friendly Interface"
  ],
  screenshots: [
    "/projects/project5/cover.webp",
    "/projects/project5/1.webp",
    "/projects/project5/2.webp",
    "/projects/project5/3.webp",
    "/projects/project5/4.webp",
    "/projects/project5/5.webp",
    "/projects/project5/6.webp",
  ],
},
];

export function Work() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  const openProject = (project) => {
    setActiveImage(0);
    setSelectedProject(project);
  };

  const closeProject = () => {
    setSelectedProject(null);
    setActiveImage(0);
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
                    decoding="async"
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

