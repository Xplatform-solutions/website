import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { servicePages } from "../src/seo/serviceContent.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const siteUrl = "https://xplatformsolutions.com";
const organization = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "XPlatform Solutions",
  url: `${siteUrl}/`,
  logo: `${siteUrl}/logo.webp`,
  email: "hello@xplatformsolutions.com",
};
const assetFiles = await readdir(path.join(dist, "assets"));
const stylesheet = assetFiles.find((file) => file.endsWith(".css"));
const stylesheetTag = stylesheet
  ? `<link rel="stylesheet" href="/assets/${stylesheet}">`
  : "";

const esc = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

for (const [slug, service] of Object.entries(servicePages)) {
  const url = `${siteUrl}/services/${slug}/`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: service.title,
        description: service.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#organization` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
        inLanguage: "en",
      },
      {
        "@type": "Service",
        name: service.name,
        serviceType: service.name,
        description: service.intro,
        provider: { "@id": `${siteUrl}/#organization` },
        url,
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${siteUrl}/#services`,
          },
          { "@type": "ListItem", position: 3, name: service.name, item: url },
        ],
      },
    ],
  };
  const related = service.related
    .map(
      (relatedSlug) =>
        `<a href="/services/${relatedSlug}/">${esc(servicePages[relatedSlug].name)}</a>`,
    )
    .join("\n");
  const deliverables = service.deliverables
    .map((item) => `<li>${esc(item)}</li>`)
    .join("\n");
  const useCases = service.useCases
    .map((item) => `<article>${esc(item)}</article>`)
    .join("\n");
  const faqs = service.faqs
    .map(
      ([question, answer]) =>
        `<article><h3>${esc(question)}</h3><p>${esc(answer)}</p></article>`,
    )
    .join("\n");
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="index,follow,max-image-preview:large"><meta name="description" content="${esc(service.description)}">
<title>${esc(service.title)}</title><link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="XPlatform Solutions"><meta property="og:title" content="${esc(service.title)}"><meta property="og:description" content="${esc(service.description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${siteUrl}/logo.webp"><meta property="og:image:width" content="512"><meta property="og:image:height" content="512"><meta property="og:image:alt" content="XPlatform Solutions logo">
<meta name="twitter:card" content="summary"><meta name="twitter:title" content="${esc(service.title)}"><meta name="twitter:description" content="${esc(service.description)}"><meta name="twitter:image" content="${siteUrl}/logo.webp">
<link rel="icon" type="image/webp" href="/logo.webp"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">${stylesheetTag}
<script type="application/ld+json">${JSON.stringify(schema)}</script>
</head>
<body>
<header class="header seo-static-header"><div class="header-left"><a class="brand" href="/#home" aria-label="XPlatform Solutions home"><img src="/logo.webp" alt="XPlatform Solutions"><span>XPlatform <b>Solutions</b></span></a></div><nav class="nav seo-static-nav"><a href="/#services">Services</a><a href="/#work">Our Work</a><a href="/#achievements">Achievements</a><a href="/#faqs">FAQs</a></nav><div class="header-right"><a class="button button-dark" href="/#contact">Start a project</a></div></header>
<main class="seo-service-page"><div class="seo-breadcrumb"><a href="/">Home</a><span>/</span><a href="/#services">Services</a><span>/</span><span>${esc(service.name)}</span></div>
<section class="seo-service-hero"><a class="seo-back-link" href="/#services">← All services</a><p class="eyebrow">XPLATFORM SOLUTIONS · SERVICES</p><h1>${esc(service.heading)}</h1><p class="seo-lead">${esc(service.intro)}</p><a class="button button-dark" href="/#contact">Discuss your project ↗</a></section>
<section class="seo-service-section"><p class="eyebrow">WHAT WE CAN DELIVER</p><h2>Services shaped around your goals</h2><ul class="seo-check-list">${deliverables}</ul></section>
<section class="seo-service-section seo-service-alt"><p class="eyebrow">WHERE IT HELPS</p><h2>Common project use cases</h2><div class="seo-use-cases">${useCases}</div></section>
<section class="seo-service-section"><p class="eyebrow">FREQUENTLY ASKED QUESTIONS</p><h2>Questions about ${esc(service.name.toLowerCase())}</h2><div class="seo-faqs">${faqs}</div></section>
<section class="seo-service-cta"><h2>Have a project in mind?</h2><p>Tell us what you are trying to achieve. We can help define a practical next step.</p><a class="button button-dark" href="/#contact">Start a conversation ↗</a></section>
<section class="seo-related"><h2>Explore related services</h2><div>${related}</div></section></main>
<footer class="site-footer"><div class="footer-main"><div class="footer-brand"><a class="brand" href="/"><img src="/logo.webp" alt="XPlatform Solutions"><span>XPlatform <b>Solutions</b></span></a><p>Building digital solutions.<br>Empowering businesses.</p><a class="footer-email" href="mailto:hello@xplatformsolutions.com">hello@xplatformsolutions.com</a></div><div class="footer-links"><a href="/#services">All services</a><a href="/#work">Our work</a><a href="/#contact">Contact</a></div></div></footer>
</body></html>`;
  const outputDir = path.join(dist, "services", slug);
  await mkdir(outputDir, { recursive: true });
  await writeFile(path.join(outputDir, "index.html"), html);
}

// Ensure the copied 404 document remains in the production root.
try {
  await readFile(path.join(dist, "404.html"));
} catch {
  /* Vite public assets should include it. */
}
console.log(
  `Pre-rendered ${Object.keys(servicePages).length} SEO service pages.`,
);
