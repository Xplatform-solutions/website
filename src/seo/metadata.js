import { useEffect } from "react";

const SITE_URL = "https://xplatformsolutions.com";
const SITE_NAME = "XPlatform Solutions";
const DEFAULT_IMAGE = `${SITE_URL}/logo.webp`;

function setMeta(attribute, key, content) {
  if (!content) return;
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function setCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = url;
}

function setJsonLd(data) {
  let script = document.getElementById("xplatform-jsonld");
  if (!script) {
    script = document.createElement("script");
    script.id = "xplatform-jsonld";
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function useSeo({ title, description, path = "/", image = DEFAULT_IMAGE, noindex = false, schema = [] }) {
  useEffect(() => {
    const canonical = `${SITE_URL}${path}`;
    document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow, max-image-preview:large");
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:image", image);
    setMeta("property", "og:image:width", "512");
    setMeta("property", "og:image:height", "512");
    setMeta("property", "og:image:alt", "XPlatform Solutions logo");
    setMeta("name", "twitter:card", "summary");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", image);
    setCanonical(canonical);
    setJsonLd(schema.length === 1 ? schema[0] : { "@context": "https://schema.org", "@graph": schema });
  }, [title, description, path, image, noindex, schema]);
}

export { SITE_URL, SITE_NAME };
