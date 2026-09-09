import { ArrowUpRight } from "lucide-react";
import { serviceGroups } from "@shared/services";

export default function Services() {
  return (
    <section
      id="services"
      tabIndex={-1}
      className="bg-[#f3ece5] py-16 md:py-24"
    >
      <div className="container">
        <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-primary">
            Price Menu
          </p>
          <h2 className="text-elegant mb-6 text-4xl font-bold text-foreground md:text-5xl">
            Nail Treatments &amp; Prices
          </h2>
          <p className="text-lg text-foreground/75">
            Choose a simple gel finish, a little extra care or added length. All
            prices are in Indonesian rupiah.
          </p>
        </div>

        <div className="mx-auto max-w-5xl space-y-6">
          {serviceGroups.map(group => (
            <section
              key={group.name}
              aria-labelledby={
                "price-group-" + group.name.toLowerCase().replaceAll(" ", "-")
              }
              className="rounded-2xl border border-primary/10 bg-background p-5 shadow-sm sm:p-7 md:p-8"
            >
              <h3
                id={
                  "price-group-" + group.name.toLowerCase().replaceAll(" ", "-")
                }
                className="text-elegant mb-2 text-2xl font-bold text-primary md:text-3xl"
              >
                {group.name}
              </h3>
              <div className="divide-y divide-border">
                {group.services.map(service => (
                  <div
                    key={service.name}
                    className="grid gap-2 py-5 first:pt-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-8"
                  >
                    <div>
                      <h4 className="font-sans text-sm font-semibold uppercase tracking-[0.12em] text-foreground sm:text-base">
                        {service.name}
                      </h4>
                      {service.description && (
                        <p className="mt-1 max-w-3xl text-sm italic leading-6 text-foreground/70">
                          {service.description}
                        </p>
                      )}
                    </div>
                    <p className="whitespace-nowrap text-base font-semibold tabular-nums text-primary sm:text-right">
                      {service.price}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mx-auto mt-8 flex max-w-5xl flex-col items-center justify-between gap-5 rounded-2xl bg-primary px-6 py-6 text-center text-primary-foreground sm:flex-row sm:text-left md:px-8">
          <div>
            <h3 className="font-sans text-lg font-semibold">
              Ready to plan your visit?
            </h3>
            <p className="mt-1 text-sm text-primary-foreground/85">
              Choose a treatment below and we will confirm availability on
              WhatsApp.
            </p>
          </div>
          <a
            href="#reservation"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-background px-5 py-3 text-sm font-semibold text-primary hover:bg-background/90"
          >
            Book an Appointment
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
