import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { business } from "@shared/business";
import { createBookingUrl } from "@shared/booking";
import { serviceGroups } from "@shared/services";
const inputClass =
  "w-full min-w-0 rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder:text-foreground/60 focus:border-primary focus:outline-2 focus:outline-primary focus:outline-offset-2";

export default function ReservationForm() {
  const [messageUrl, setMessageUrl] = useState("");
  const [minDate, setMinDate] = useState("");
  useEffect(() => {
    // Derive this on the visitor's device, rather than freezing the build date.
    setMinDate(
      new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Makassar",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date())
    );
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const date = String(data.get("date"));
    if (date < minDate) {
      const input = event.currentTarget.elements.namedItem(
        "date"
      ) as HTMLInputElement;
      input.setCustomValidity("Please choose today or a future date.");
      input.reportValidity();
      return;
    }
    const url = createBookingUrl(data);
    setMessageUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="reservation"
      tabIndex={-1}
      className="py-16 md:py-24 bg-muted/5"
    >
      <div className="container">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-4">
              Book Your Appointment
            </p>
            <h2 className="text-elegant text-4xl md:text-5xl font-bold mb-6">
              A Moment Just for You
            </h2>
            <p className="text-lg text-foreground/75">
              Tell us what you have in mind. We will confirm your treatment,
              price and preferred appointment time on WhatsApp.
            </p>
          </div>
          <div className="card-elegant">
            <form
              onSubmit={handleSubmit}
              onChange={() => setMessageUrl("")}
              className="space-y-5"
            >
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-sm font-semibold"
                >
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  autoComplete="name"
                  required
                  maxLength={100}
                  pattern=".*\S.*"
                  placeholder="Your full name"
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor="whatsappNumber"
                  className="mb-2 block text-sm font-semibold"
                >
                  WhatsApp Number
                </label>
                <input
                  id="whatsappNumber"
                  name="whatsappNumber"
                  type="tel"
                  autoComplete="tel"
                  required
                  maxLength={25}
                  pattern="[\+0-9\(\)\s\-]{7,25}"
                  title="Enter your number including country code."
                  placeholder="Include your country code"
                  className={inputClass}
                />
              </div>
              <div>
                <label
                  htmlFor="service"
                  className="mb-2 block text-sm font-semibold"
                >
                  Select Service
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  defaultValue=""
                  className={inputClass}
                >
                  <option value="" disabled>
                    Choose a service...
                  </option>
                  {serviceGroups.map(group => (
                    <optgroup key={group.name} label={group.name}>
                      {group.services.map(service => (
                        <option key={service.name} value={service.name}>
                          {service.name} — {service.price}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="min-w-0">
                  <label
                    htmlFor="date"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    min={minDate}
                    required
                    onChange={event =>
                      event.currentTarget.setCustomValidity("")
                    }
                    className={inputClass}
                  />
                </div>
                <div className="min-w-0">
                  <label
                    htmlFor="time"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Preferred Time
                  </label>
                  <input
                    id="time"
                    name="time"
                    type="time"
                    required
                    aria-describedby="time-note"
                    className={inputClass}
                  />
                </div>
              </div>
              <p
                id="time-note"
                className="text-xs leading-6 text-foreground/75"
              >
                Times are in Bali time (WITA). Your preferred time is subject to
                availability.
              </p>
              <div>
                <label
                  htmlFor="notes"
                  className="mb-2 block text-sm font-semibold"
                >
                  Additional Notes (Optional)
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  maxLength={1000}
                  placeholder="Any design ideas or special requests?"
                  className={inputClass + " resize-y"}
                />
              </div>
              <p className="text-xs leading-6 text-foreground/75">
                Your details are used to prepare a WhatsApp message. Review and
                send it there to request your appointment.
              </p>
              <button
                type="submit"
                className="btn-primary w-full gap-2 px-4 py-3 font-semibold"
              >
                <MessageCircle
                  size={20}
                  className="shrink-0"
                  aria-hidden="true"
                />{" "}
                Continue to WhatsApp
              </button>
              {messageUrl && (
                <div
                  role="status"
                  className="rounded-lg border border-border bg-background p-4 text-sm leading-7"
                >
                  Your message is ready. Send it in WhatsApp, then wait for our
                  confirmation.
                  <a
                    href={messageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block font-semibold text-primary underline underline-offset-4"
                  >
                    Open your WhatsApp message
                  </a>
                </div>
              )}
              <div className="border-t border-border pt-5 text-center text-sm">
                <p className="mb-1 text-foreground/75">
                  Prefer to chat with us directly?
                </p>
                <a
                  href={"https://wa.me/" + business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center font-semibold text-primary hover:underline underline-offset-4"
                >
                  {business.phone}
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
