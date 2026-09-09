import { describe, expect, it } from "vitest";
import { createBookingUrl } from "./booking";

describe("booking handoff", () => {
  it("addresses the official number and preserves user text without extra URL parameters", () => {
    const data = new FormData();
    Object.entries({
      fullName: "  Zoë & Maya  ",
      whatsappNumber: "+61 400 123 456",
      service: "Basic Nail Gel",
      date: "2026-10-09",
      time: "14:30",
      notes: "Pink & gold? #1 💅",
    }).forEach(([key, value]) => data.set(key, value));
    const url = new URL(createBookingUrl(data));
    expect(url.origin + url.pathname).toBe("https://wa.me/6281239920697");
    expect([...url.searchParams.keys()]).toEqual(["text"]);
    expect(url.searchParams.get("text")).toContain("Name: Zoë & Maya");
    expect(url.searchParams.get("text")).toContain("WhatsApp: +61 400 123 456");
    expect(url.searchParams.get("text")).toContain("Service: Basic Nail Gel");
    expect(url.searchParams.get("text")).toContain("14:30 WITA (Bali time)");
    expect(url.searchParams.get("text")).toContain("Pink & gold? #1 💅");
    expect(url.searchParams.get("text")).toContain("confirm the price");
  });

  it("omits empty optional notes", () => {
    const data = new FormData();
    data.set("notes", "   ");
    expect(
      new URL(createBookingUrl(data)).searchParams.get("text")
    ).not.toContain("Notes:");
  });
});
