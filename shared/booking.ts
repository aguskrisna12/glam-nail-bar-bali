import { business } from "./business";

export function createBookingUrl(data: FormData): string {
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const message = [
    "Reservation request — Glam Nail Bar",
    "Name: " + value("fullName"),
    "WhatsApp: " + value("whatsappNumber"),
    "Service: " + value("service"),
    "Preferred date: " + value("date"),
    "Preferred time: " + value("time") + " WITA (Bali time)",
    value("notes") ? "Notes: " + value("notes") : "",
    "Please let me know your availability and confirm the price.",
  ]
    .filter(Boolean)
    .join("\n");
  return (
    "https://wa.me/" +
    business.whatsapp +
    "?text=" +
    encodeURIComponent(message)
  );
}
