
import React, { useEffect } from "react";
import "./Founder.css";

export default function Founder() {
  useEffect(() => {
    document.title = "Yash Soni | Founder of XPlatform Solutions";

    const description =
      "Meet Yash Soni, Founder of XPlatform Solutions, a technology company delivering web development, mobile applications, AI automation and software solutions.";

    let meta = document.querySelector('meta[name="description"]');

    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }

    meta.content = description;

    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = "https://xplatformsolutions.com/founder/";

    const profileSchema = {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "name": "Yash Soni - Founder of XPlatform Solutions",
      "url": "https://xplatformsolutions.com/founder/",
      "mainEntity": {
        "@type": "Person",
        "@id": "https://xplatformsolutions.com/founder/#person",
        "name": "Yash Soni",
        "image": "https://xplatformsolutions.com/founder.webp",
        "jobTitle": "Founder",
        "description": description,
        "worksFor": {
          "@type": "Organization",
          "name": "XPlatform Solutions",
          "url": "https://xplatformsolutions.com/"
        }
      }
    };

    let script = document.getElementById("founder-profile-schema");

    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = "founder-profile-schema";
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(profileSchema);

    return () => {
      document.getElementById("founder-profile-schema")?.remove();
    };
  }, []);

  return (
    <main className="founder-page">
      <div className="founder-background-glow glow-one"></div>
      <div className="founder-background-glow glow-two"></div>

      <nav className="founder-nav">
        <a href="/" className="founder-brand">
          <span className="brand-symbol">X</span>
          <span>XPlatform<span className="brand-highlight">.</span></span>
        </a>

        <a href="/" className="founder-back-link">
          <span>←</span> Back to website
        </a>
      </nav>

      <section className="founder-container">
        <div className="founder-content">
          <div className="founder-label">
            <span className="label-line"></span>
            MEET THE FOUNDER
          </div>

          <h1>
            Building ideas.
            <br />
            Creating <span>impact.</span>
          </h1>

          <div className="founder-name">
            Yash Soni
          </div>

          <p className="founder-role">
            Founder <span>·</span> XPlatform Solutions
          </p>

          <p className="founder-description">
            Yash Soni is the Founder of XPlatform Solutions, a technology
            company focused on building meaningful digital experiences
            through web development, mobile applications, AI automation
            and intelligent software solutions.
          </p>

          <p className="founder-description secondary-description">
            With a vision to make technology more accessible and useful
            for businesses, XPlatform Solutions helps turn ideas into
            practical digital products.
          </p>

          <div className="founder-actions">
            <a href="/" className="founder-primary-btn">
              Explore XPlatform Solutions
              <span>↗</span>
            </a>

            <a href="mailto:hello@xplatformsolutions.com" className="founder-secondary-btn">
              Get in touch
            </a>
          </div>

          <div className="founder-bottom-note">
            <span className="status-dot"></span>
            Turning technology into opportunities.
          </div>
        </div>

        <div className="founder-visual">
          <div className="founder-image-glow"></div>

          <div className="founder-image-frame">
            <img
              src="/founder.webp"
              alt="Yash Soni, Founder of XPlatform Solutions"
              className="founder-image"
            />

            <div className="founder-image-overlay"></div>

            <div className="image-caption">
              <span className="caption-line"></span>
              <div>
                <strong>Yash Soni</strong>
                <small>FOUNDER · XPLATFORM SOLUTIONS</small>
              </div>
            </div>
          </div>

          <div className="floating-card">
            <span className="floating-icon">✳</span>
            <div>
              <strong>Innovation first.</strong>
              <small>Technology with purpose.</small>
            </div>
          </div>

          <div className="visual-decoration decoration-one"></div>
          <div className="visual-decoration decoration-two"></div>
        </div>
      </section>

      <footer className="founder-footer">
        <span>© {new Date().getFullYear()} XPlatform Solutions</span>
        <span>Ideas into digital reality.</span>
      </footer>
    </main>
  );
}
