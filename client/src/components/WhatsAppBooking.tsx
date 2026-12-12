import { MessageCircle } from "lucide-react";
import { business } from "@shared/business";

export default function WhatsAppBooking() {
  const message =
    "Hi Glam Nail Bar, I'd like to book an appointment. Please let me know your availability.";
  const whatsappUrl = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <section
      id="reservation"
      tabIndex={-1}
      className="py-16 md:py-24 bg-muted/5"
    >
      <div className="container">
        <div className="card-elegant mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
            Book Your Appointment
          </p>
          <h2 className="text-elegant mb-6 text-4xl font-bold md:text-5xl">
            Let’s Chat on WhatsApp
          </h2>
          <p className="mb-8 text-lg leading-relaxed text-foreground/75">
            Message us to book your visit, ask about treatments or share your
            nail design ideas. We’ll confirm prices and availability in our
            chat.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary min-h-12 w-full gap-2 px-6 py-3 font-semibold sm:w-auto"
          >
            <MessageCircle size={20} aria-hidden="true" className="shrink-0" />
            Message on WhatsApp
          </a>
          <p className="mt-4 text-sm text-foreground/75">{business.phone}</p>
        </div>
      </div>
    </section>
  );
}
