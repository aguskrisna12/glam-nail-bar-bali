import { ArrowUpRight, MapPin, Instagram, Phone } from "lucide-react";
import { business } from "@shared/business";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-[#f3ece5]">
      <div className="container py-10 md:py-12">
        <div className="grid gap-8 md:grid-cols-[1.5fr_1fr_1fr] md:gap-10">
          <div>
            <BrandLogo footer />
            <p className="mt-3 max-w-sm text-sm leading-7 text-foreground/80">
              Premium nail gel and nail art in Bali.
              <br />
              Thoughtful artistry, meticulous care and a relaxing experience.
            </p>
          </div>
          <div className="space-y-3 md:pt-4">
            <h2 className="font-sans text-base font-semibold">Hours</h2>
            <p className="text-sm font-semibold text-primary">By Appointment</p>
            <p className="text-sm leading-7 text-foreground/80">
              Please book your appointment in advance.
            </p>
            <a
              href="#reservation"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              Book an appointment <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="space-y-3 md:pt-4">
            <h2 className="font-sans text-base font-semibold">Location</h2>
            <p className="text-sm text-foreground/80">
              Dalung, Bali, Indonesia
            </p>
            <address className="text-sm not-italic leading-7 text-foreground/80">
              {business.addressText}
            </address>
            <a
              href={"tel:+" + business.whatsapp}
              className="flex min-h-11 items-center gap-2 text-sm text-primary hover:underline underline-offset-4"
            >
              <Phone size={18} aria-hidden="true" /> {business.phone}
            </a>
            <a
              href={business.map}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-2 text-sm text-primary hover:underline underline-offset-4"
            >
              <MapPin size={18} className="shrink-0" aria-hidden="true" /> View
              on Google Maps
            </a>
            <a
              href={business.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Glam Nail Bar on Instagram"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-primary hover:underline underline-offset-4"
            >
              <Instagram size={18} aria-hidden="true" /> Instagram
            </a>
          </div>
        </div>
        <p className="mt-8 border-t border-primary/15 pt-6 text-xs leading-6 text-foreground/75">
          &copy;{" "}
          <span suppressHydrationWarning>{new Date().getFullYear()}</span> Glam
          Nail Bar. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
