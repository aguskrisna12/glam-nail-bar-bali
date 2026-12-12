import { describe, expect, it } from "vitest";
import { seoPlugin } from "./seo";

function output(siteUrl = "") {
  const plugin = seoPlugin({ VITE_SITE_URL: siteUrl });
  const transform = plugin.transformIndexHtml as () => Array<{
    tag: string;
    attrs?: Record<string, string>;
    children?: string;
  }>;
  const tags = transform();
  const assets: Array<{ fileName: string; source: string }> = [];
  const generate = plugin.generateBundle as Function;
  generate.call({
    emitFile: (asset: { fileName: string; source: string }) =>
      assets.push(asset),
    warn: () => {},
  });
  return {
    tags,
    assets,
    schema: JSON.parse(
      tags.find(tag => tag.attrs?.type === "application/ld+json")!.children!
    ),
  };
}

describe("SEO output", () => {
  it("defaults to the confirmed production domain without inventing business details", () => {
    const { tags, assets, schema } = output();
    expect(tags.find(tag => tag.attrs?.rel === "canonical")?.attrs?.href).toBe(
      "https://glamnailbar.web.id/"
    );
    expect(
      assets.find(asset => asset.fileName === "sitemap.xml")?.source
    ).toContain("<loc>https://glamnailbar.web.id/</loc>");
    expect(
      assets.find(asset => asset.fileName === "robots.txt")?.source
    ).toContain("Sitemap: https://glamnailbar.web.id/sitemap.xml");
    expect(schema.url).toBe("https://glamnailbar.web.id/");
    expect(schema.image).toBe(
      "https://glamnailbar.web.id/images/hero-red-nail-art.jpg"
    );
    expect(schema["@type"]).toBe("NailSalon");
    expect(schema.telephone).toBe("+6281239920697");
    for (const field of ["email", "openingHours", "openingHoursSpecification"])
      expect(schema).not.toHaveProperty(field);
    expect(schema.sameAs).toEqual(["https://www.instagram.com/glamnail.bar/"]);
  });

  it("links the public salon location, website identity and correctly priced services", () => {
    const { tags, schema } = output();
    expect(schema.address).toMatchObject({
      "@type": "PostalAddress",
      streetAddress: "Jl. Tibung Sari No.51 B, Kwanji",
      addressCountry: "ID",
    });
    expect(schema.geo).toMatchObject({
      latitude: -8.6215116,
      longitude: 115.1804996,
    });
    const website = tags
      .filter(tag => tag.attrs?.type === "application/ld+json")
      .map(tag => JSON.parse(tag.children!))
      .find(item => item["@type"] === "WebSite");
    expect(website.publisher["@id"]).toBe(schema["@id"]);
    const offers = schema.hasOfferCatalog.itemListElement.flatMap(
      (group: any) => group.itemListElement
    );
    expect(offers).toHaveLength(14);
    expect(
      offers.find((offer: any) => offer.itemOffered.name === "Basic Nail Gel")
        .priceSpecification
    ).toMatchObject({
      price: 50000,
      priceCurrency: "IDR",
      unitText: "per treatment",
    });
    expect(
      offers.find((offer: any) => offer.itemOffered.name === "Remove Nail Gel")
        .priceSpecification
    ).toMatchObject({
      price: 3000,
      priceCurrency: "IDR",
      unitText: "per nail",
    });
    for (const offer of offers)
      expect(offer.itemOffered.provider["@id"]).toBe(schema["@id"]);
    expect(schema).not.toHaveProperty("aggregateRating");
  });

  it("generates consistent absolute URLs when a domain is configured", () => {
    const { tags, assets, schema } = output("https://salon.example");
    expect(tags.find(tag => tag.attrs?.rel === "canonical")?.attrs?.href).toBe(
      "https://salon.example/"
    );
    expect(
      tags.find(tag => tag.attrs?.property === "og:url")?.attrs?.content
    ).toBe(schema.url);
    expect(
      tags.find(tag => tag.attrs?.property === "og:image")?.attrs?.content
    ).toMatch(/^https:\/\/salon\.example\//);
    expect(
      assets.find(asset => asset.fileName === "robots.txt")?.source
    ).toContain("Sitemap: https://salon.example/sitemap.xml");
    expect(
      assets.find(asset => asset.fileName === "sitemap.xml")?.source
    ).toContain("<loc>https://salon.example/</loc>");
    expect(tags.filter(tag => tag.tag === "title")).toHaveLength(1);
    expect(tags.filter(tag => tag.attrs?.name === "description")).toHaveLength(
      1
    );
    expect(
      assets.find(asset => asset.fileName === "404.html")?.source
    ).toContain('content="noindex"');
    expect(tags.some(tag => tag.attrs?.content === "noindex")).toBe(false);
  });

  it.each([
    "http://salon.example",
    "https://localhost",
    "https://salon.example/path",
    "https://salon.example/?x=1",
    "https://user:password@salon.example",
  ])("rejects an unsuitable canonical origin: %s", url => {
    expect(() => seoPlugin({ VITE_SITE_URL: url })).toThrow();
  });
});
