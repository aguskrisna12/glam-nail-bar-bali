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
    expect(schema["@type"]).toBe("BeautySalon");
    expect(schema.telephone).toBe("+6281239920697");
    for (const field of [
      "address",
      "email",
      "openingHours",
      "openingHoursSpecification",
    ])
      expect(schema).not.toHaveProperty(field);
    expect(schema.sameAs).toEqual(["https://www.instagram.com/glamnail.bar/"]);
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
