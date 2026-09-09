export interface Service {
  name: string;
  description?: string;
  price: string;
}

export interface ServiceGroup {
  name: string;
  services: Service[];
}

export const serviceGroups: ServiceGroup[] = [
  {
    name: "Nail Treatments",
    services: [
      {
        name: "Basic Nail Gel",
        description: "Cuticle care, gel polish, vitamin and lotion.",
        price: "Rp 50.000",
      },
      {
        name: "Classic Spa Manicure",
        description:
          "Hand soak, cuticle care, scrub, hand massage, vitamin and lotion.",
        price: "Rp 80.000",
      },
      {
        name: "Classic Spa Pedicure",
        description:
          "Foot soak, cuticle care, scrub, foot massage, vitamin and lotion.",
        price: "Rp 80.000",
      },
      {
        name: "Nail Tip Extension",
        description:
          "Cuticle care, tip extensions applied with nail glue, gel polish, vitamin and lotion.",
        price: "Rp 85.000",
      },
      {
        name: "Gel X Extension",
        description:
          "Cuticle care, premium soft tip extensions applied with builder gel, gel polish, vitamin and lotion.",
        price: "Rp 110.000",
      },
      {
        name: "Builder Gel (BIAB)",
        description:
          "Cuticle care, a refillable natural nail overlay for added strength and growth, gel polish, vitamin and lotion.",
        price: "Rp 130.000",
      },
      {
        name: "Callus Removal",
        description:
          "Cuticle care, foot soak, dead skin exfoliation, scrub, foot massage, vitamin and lotion.",
        price: "Rp 130.000",
      },
    ],
  },
  {
    name: "Refills",
    services: [
      { name: "Refill Gel X", price: "Rp 75.000" },
      { name: "Refill Builder Gel", price: "Rp 80.000" },
    ],
  },
  {
    name: "Removal",
    services: [
      { name: "Remove Nail Gel", price: "Rp 3.000 / nail" },
      { name: "Remove Nail Tip", price: "Rp 5.000 / nail" },
      { name: "Remove Gel X", price: "Rp 7.000 / nail" },
      { name: "Remove Builder Gel", price: "Rp 8.000 / nail" },
      { name: "Remove Polish", price: "Rp 1.000 / nail" },
    ],
  },
];

export const services = serviceGroups.flatMap(group => group.services);
