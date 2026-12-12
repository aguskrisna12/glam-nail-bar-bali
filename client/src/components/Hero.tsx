import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="pt-10 pb-16 md:pt-16 md:pb-20 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content - Asymmetric positioning */}
          <div className="space-y-6 md:space-y-8 order-1">
            <div className="space-y-4">
              <p className="text-primary font-semibold tracking-widest uppercase text-sm">
                Welcome to Glam Nail Bar
              </p>
              <h1 className="text-elegant text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                <span lang="id">Nail Bar di Dalung</span>{" "}
                <span className="text-primary">Nail Gel &amp; Nail Art</span>
              </h1>
              <p className="text-lg text-foreground/70 leading-relaxed max-w-lg">
                Thoughtfully crafted nails, meticulous care and time to unwind.
                Discover a look that feels like you at our appointment-only nail
                studio in Dalung, Bali.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 pt-2">
              <a
                href="#reservation"
                className="btn-primary px-8 py-3 rounded-lg font-semibold text-center"
              >
                Book Your Appointment
              </a>
              <a
                href="#services"
                className="px-8 py-3 rounded-lg font-semibold border-2 border-primary text-primary hover:bg-primary/5 transition-colors text-center"
              >
                View Price Menu
              </a>
            </div>

            <p className="border-t border-border pt-6 text-sm leading-7 text-foreground/75">
              By appointment · Dalung, Bali, Indonesia
              <br />
              Gel nails, personal touches and a moment for you.
            </p>
          </div>

          {/* Right Image Area */}
          <div className="relative aspect-square w-full max-w-xl mx-auto rounded-2xl overflow-hidden order-2 shadow-lg">
            <img
              src="/images/hero-red-nail-art.webp"
              width={640}
              height={640}
              fetchPriority="high"
              alt="Red ombre nail art with gold and crystal details by Glam Nail Bar"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-12 md:mt-16 animate-bounce">
          <ArrowDown className="text-primary/60" size={24} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
