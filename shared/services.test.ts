import { describe, expect, it } from "vitest";
import { serviceGroups, services } from "./services";

describe("price menu", () => {
  it("matches the supplied treatment groups and prices", () => {
    expect(
      serviceGroups.map(group => [group.name, group.services.length])
    ).toEqual([
      ["Nail Treatments", 7],
      ["Refills", 2],
      ["Removal", 5],
    ]);
    expect(
      Object.fromEntries(services.map(service => [service.name, service.price]))
    ).toEqual({
      "Basic Nail Gel": "Rp 50.000",
      "Classic Spa Manicure": "Rp 80.000",
      "Classic Spa Pedicure": "Rp 80.000",
      "Nail Tip Extension": "Rp 85.000",
      "Gel X Extension": "Rp 110.000",
      "Builder Gel (BIAB)": "Rp 130.000",
      "Callus Removal": "Rp 130.000",
      "Refill Gel X": "Rp 75.000",
      "Refill Builder Gel": "Rp 80.000",
      "Remove Nail Gel": "Rp 3.000 / nail",
      "Remove Nail Tip": "Rp 5.000 / nail",
      "Remove Gel X": "Rp 7.000 / nail",
      "Remove Builder Gel": "Rp 8.000 / nail",
      "Remove Polish": "Rp 1.000 / nail",
    });
  });

  it("has a unique name for every bookable service", () => {
    expect(new Set(services.map(service => service.name)).size).toBe(
      services.length
    );
  });
});
