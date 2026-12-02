import React from "react";
import { useSeo, SITE_URL, SITE_NAME } from "./metadata.js";

const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.webp`,
  email: "hello@xplatformsolutions.com",
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en",
};

const faqs = [
  ["What services does XPlatform Solutions offer?", "We work across web and app development, UI/UX design, AI and automation, data-driven products, cloud infrastructure and system integrations."],
  ["Can you work with an existing product or codebase?", "Yes. We can review an existing application, improve its user experience, fix issues, modernise the architecture or help take it to the next stage."],
  ["How do projects typically begin?", "We start with a conversation about your goals, users, constraints and desired outcomes. From there, we define a practical scope, milestones and a delivery plan."],
  ["Do you provide ongoing support?", "We can agree on post-launch support, maintenance and iterative improvements based on the needs of your product."],
  ["How much does a project cost?", "Pricing depends on scope, complexity, integrations and delivery timelines. We provide a clear proposal after understanding your requirements."],
];

export function HomeSeo() {
  const title = "Web Development, AI & Software Solutions | XPlatform Solutions";
  const description = "XPlatform Solutions designs and develops business websites, mobile apps, AI automation, data-driven products and cloud integrations. Tell us what you want to build.";
  const schema = [
    { "@context": "https://schema.org", ...organization },
    { "@context": "https://schema.org", ...website },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: title,
      description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ];
  useSeo({ title, description, path: "/", schema });
  return null;
}

export function ServiceSeo({ slug, service }) {
  const path = `/services/${slug}/`;
  const title = service.title;
  const description = service.description;
  const schema = [
    { "@context": "https://schema.org", ...organization },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE_URL}${path}#webpage`,
      url: `${SITE_URL}${path}`,
      name: title,
      description,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      breadcrumb: { "@id": `${SITE_URL}${path}#breadcrumb` },
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      serviceType: service.name,
      description: service.intro,
      provider: { "@id": `${SITE_URL}/#organization` },
      url: `${SITE_URL}${path}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}${path}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/#services` },
        { "@type": "ListItem", position: 3, name: service.name, item: `${SITE_URL}${path}` },
      ],
    },
  ];
  useSeo({ title, description, path, schema });
  return null;
}

export function NotFoundSeo() {
  useSeo({ title: "Page Not Found | XPlatform Solutions", description: "The page you requested could not be found.", path: window.location.pathname, noindex: true, schema: [] });
  return null;
}
