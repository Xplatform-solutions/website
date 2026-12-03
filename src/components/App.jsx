
import React, { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Cursor } from "./Cursor.jsx";
import { Header } from "./Header.jsx";
import { Hero } from "./Hero.jsx";
import { Marquee } from "./Marquee.jsx";
import { ChallengesSection } from "./ChallengesSection.jsx";
import { WhyChooseUs } from "./WhyChooseUs.jsx";
import { Services } from "./Services.jsx";
import { Work } from "./Work.jsx";
import { Comparison } from "./Comparison.jsx";
import { Achievements } from "./Achievements.jsx";
import { FAQ } from "./FAQ.jsx";
import { Contact } from "./Contact.jsx";
import { Footer } from "./Footer.jsx";

import { HomeSeo, NotFoundSeo } from "../seo/SeoHead.jsx";
import { ServicePage, NotFoundPage } from "../seo/ServicePage.jsx";
import { servicePages } from "../seo/serviceContent.js";
import Founder from "../pages/Founder.jsx";

function HomePage() {
  return (
    <>
      <HomeSeo />
      <Cursor />
      <Header />

      <main>
        <Hero />
        <Marquee />
        <ChallengesSection />
        <WhyChooseUs />
        <Services />
        <Work />
        <Comparison />
        <Achievements />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export function App() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const timer = window.setTimeout(refresh, 500);

    return () => window.clearTimeout(timer);
  }, []);

  const pathname =
    window.location.pathname.replace(/\/+$/, "") || "/";

  // Homepage
  if (pathname === "/") {
    return <HomePage />;
  }

  // Founder page
  if (pathname === "/founder") {
    return <Founder />;
  }

  // Dynamic service pages
  const serviceMatch = pathname.match(/^\/services\/([^/]+)$/);

  if (serviceMatch && servicePages[serviceMatch[1]]) {
    return <ServicePage slug={serviceMatch[1]} />;
  }

  // 404 page
  return (
    <>
      <NotFoundSeo />
      <NotFoundPage />
    </>
  );
}
