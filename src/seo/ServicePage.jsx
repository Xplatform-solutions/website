import React from "react";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Header } from "../components/Header.jsx";
import { Footer } from "../components/Footer.jsx";
import { ServiceSeo } from "./SeoHead.jsx";
import { servicePages, servicePath } from "./serviceContent.js";
import "./seo.css";

export function ServicePage({ slug }) {
  const service = servicePages[slug];
  if (!service) return <NotFoundPage />;

  return (
    <>
      <ServiceSeo slug={slug} service={service} />
      <Header />
      <main className="seo-service-page">
        <div className="seo-breadcrumb"><a href="/">Home</a><span>/</span><a href="/#services">Services</a><span>/</span><span>{service.name}</span></div>
        <section className="seo-service-hero">
          <a className="seo-back-link" href="/#services"><ArrowLeft size={16} /> All services</a>
          <p className="eyebrow">XPLATFORM SOLUTIONS · SERVICES</p>
          <h1>{service.heading}</h1>
          <p className="seo-lead">{service.intro}</p>
          <a className="button button-dark" href="/#contact">Discuss your project <ArrowUpRight size={17} /></a>
        </section>
        <section className="seo-service-section">
          <div><p className="eyebrow">WHAT WE CAN DELIVER</p><h2>Services shaped around your goals</h2></div>
          <ul className="seo-check-list">{service.deliverables.map((item) => <li key={item}><CheckCircle2 size={19} />{item}</li>)}</ul>
        </section>
        <section className="seo-service-section seo-service-alt">
          <p className="eyebrow">WHERE IT HELPS</p><h2>Common project use cases</h2>
          <div className="seo-use-cases">{service.useCases.map((item) => <article key={item}><p>{item}</p></article>)}</div>
        </section>
        <section className="seo-service-section">
          <p className="eyebrow">FREQUENTLY ASKED QUESTIONS</p><h2>Questions about {service.name.toLowerCase()}</h2>
          <div className="seo-faqs">{service.faqs.map(([question, answer]) => <article key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div>
        </section>
        <section className="seo-service-cta"><h2>Have a project in mind?</h2><p>Tell us what you are trying to achieve. We can help define a practical next step.</p><a className="button button-dark" href="/#contact">Start a conversation <ArrowUpRight size={17} /></a></section>
        <section className="seo-related"><h2>Explore related services</h2><div>{service.related.map((relatedSlug) => <a key={relatedSlug} href={servicePath(relatedSlug)}>{servicePages[relatedSlug].name} <ArrowUpRight size={15} /></a>)}</div></section>
      </main>
      <Footer />
    </>
  );
}

export function NotFoundPage() {
  return <><Header /><main className="seo-not-found"><h1>We couldn't find that page.</h1><p>The link may be outdated or the page may have moved.</p><a className="button button-dark" href="/">Return to homepage <ArrowUpRight size={17} /></a></main><Footer /></>;
}
