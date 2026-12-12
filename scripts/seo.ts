import type { Plugin } from "vite";
import { business } from "../shared/business";
import { serviceGroups } from "../shared/services";

export function seoPlugin(env: Record<string, string>): Plugin {
  const configuredUrl = env.VITE_SITE_URL?.trim() || business.siteUrl;
  let siteUrl = "";
  if (configuredUrl) {
    const parsed = new URL(configuredUrl);
    if (
      parsed.protocol !== "https:" ||
      parsed.pathname !== "/" ||
      parsed.search ||
      parsed.hash ||
      parsed.username ||
      parsed.password ||
      ["localhost", "127.0.0.1", "[::1]"].includes(parsed.hostname)
    ) {
      throw new Error(
        "VITE_SITE_URL must be a public HTTPS origin without a path, query or credentials."
      );
    }
    siteUrl = parsed.origin + "/";
  }
  const image = siteUrl
    ? siteUrl + "images/hero-red-nail-art.jpg"
    : "/images/hero-red-nail-art.jpg";
  const schema = {
    "@context": "https://schema.org",
    "@type": "NailSalon",
    "@id": siteUrl + "#salon",
    name: business.name,
    alternateName: "Glam Nail Bar Dalung",
    description: business.description,
    telephone: "+" + business.whatsapp,
    sameAs: [business.instagram],
    hasMap: business.map,
    address: { "@type": "PostalAddress", ...business.address },
    geo: { "@type": "GeoCoordinates", ...business.geo },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Nail treatments and prices",
      url: siteUrl + "#services",
      itemListElement: serviceGroups.map(group => ({
        "@type": "OfferCatalog",
        name: group.name,
        itemListElement: group.services.map(service => ({
          "@type": "Offer",
          url: siteUrl + "#services",
          itemOffered: {
            "@type": "Service",
            name: service.name,
            ...(service.description
              ? { description: service.description }
              : {}),
            provider: { "@id": siteUrl + "#salon" },
          },
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            priceCurrency: "IDR",
            price: Number(
              service.price
                .replace(/^Rp\s*/, "")
                .split(" / ")[0]
                .replaceAll(".", "")
            ),
            unitText: service.price.includes("/ nail")
              ? "per nail"
              : "per treatment",
          },
        })),
      })),
    },
    ...(siteUrl
      ? { url: siteUrl, image, logo: siteUrl + "glam-wordmark.webp" }
      : {}),
  };
  const escape = (value: string) =>
    value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const sitemap = siteUrl
    ? '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
      escape(siteUrl) +
      "</loc></url></urlset>\n"
    : "";
  const robots =
    "User-agent: *\nAllow: /\n" +
    (siteUrl ? "Sitemap: " + siteUrl + "sitemap.xml\n" : "");
  const notFound =
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Page Not Found | Glam Nail Bar</title><style>body{margin:0;background:#FEFDFB;color:#5E2A11;font:1rem/1.7 system-ui;text-align:center}main{max-width:34rem;margin:15vh auto;padding:2rem}a{color:inherit}img{max-width:100%;height:auto}</style></head><body><main><a href="/"><img src="/glam-wordmark.webp" width="160" height="90" alt="Glam Nail Bar home"></a><h1>Page not found</h1><p>The page you are looking for may have moved.</p><a href="/">Return to Glam Nail Bar</a></main></body></html>';

  return {
    name: "glam-seo",
    transformIndexHtml() {
      return [
        { tag: "title", children: business.title, injectTo: "head" },
        {
          tag: "meta",
          attrs: { name: "description", content: business.description },
          injectTo: "head",
        },
        {
          tag: "meta",
          attrs: { property: "og:title", content: business.title },
          injectTo: "head",
        },
        {
          tag: "meta",
          attrs: { property: "og:description", content: business.description },
          injectTo: "head",
        },
        {
          tag: "meta",
          attrs: { property: "og:type", content: "website" },
          injectTo: "head",
        },
        {
          tag: "meta",
          attrs: { property: "og:site_name", content: business.name },
          injectTo: "head",
        },
        {
          tag: "meta",
          attrs: { property: "og:image", content: image },
          injectTo: "head",
        },
        {
          tag: "meta",
          attrs: { property: "og:image:width", content: "640" },
          injectTo: "head",
        },
        {
          tag: "meta",
          attrs: { property: "og:image:height", content: "640" },
          injectTo: "head",
        },
        {
          tag: "meta",
          attrs: {
            property: "og:image:alt",
            content: "Red nail art by Glam Nail Bar Bali",
          },
          injectTo: "head",
        },
        {
          tag: "meta",
          attrs: { name: "twitter:card", content: "summary_large_image" },
          injectTo: "head",
        },
        {
          tag: "meta",
          attrs: { name: "twitter:title", content: business.title },
          injectTo: "head",
        },
        {
          tag: "meta",
          attrs: { name: "twitter:description", content: business.description },
          injectTo: "head",
        },
        {
          tag: "meta",
          attrs: { name: "twitter:image", content: image },
          injectTo: "head",
        },
        {
          tag: "meta",
          attrs: {
            name: "twitter:image:alt",
            content: "Red nail art by Glam Nail Bar Bali",
          },
          injectTo: "head",
        },
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: JSON.stringify(schema).replace(/</g, "\\u003c"),
          injectTo: "head",
        },
        {
          tag: "script",
          attrs: { type: "application/ld+json" },
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": siteUrl + "#website",
            name: business.name,
            alternateName: "Glam Nail Bar Dalung",
            url: siteUrl,
            publisher: { "@id": siteUrl + "#salon" },
          }).replace(/</g, "\\u003c"),
          injectTo: "head",
        },
        ...(siteUrl
          ? [
              {
                tag: "link",
                attrs: { rel: "canonical", href: siteUrl },
                injectTo: "head" as const,
              },
              {
                tag: "meta",
                attrs: { property: "og:url", content: siteUrl },
                injectTo: "head" as const,
              },
            ]
          : []),
      ];
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === "/robots.txt") {
          res.setHeader("Content-Type", "text/plain");
          res.end(robots);
        } else if (req.url === "/sitemap.xml") {
          res.statusCode = sitemap ? 200 : 404;
          res.setHeader("Content-Type", "application/xml");
          res.end(sitemap);
        } else {
          next();
        }
      });
    },
    generateBundle() {
      this.emitFile({ type: "asset", fileName: "robots.txt", source: robots });
      this.emitFile({ type: "asset", fileName: "404.html", source: notFound });
      if (sitemap)
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: sitemap,
        });
      else
        this.warn(
          "Production domain is not set. Set VITE_SITE_URL after confirming your domain to generate the canonical URL and sitemap."
        );
    },
  };
}
