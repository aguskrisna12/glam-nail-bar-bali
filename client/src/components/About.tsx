export default function About() {
  return (
    <section id="about" tabIndex={-1} className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Image */}
          <div className="relative aspect-square rounded-2xl overflow-hidden order-2 md:order-1 shadow-lg">
            <img
              src="/images/about-pink-manicure.webp"
              width={640}
              height={640}
              loading="lazy"
              decoding="async"
              alt="Soft pink manicure created by Glam Nail Bar"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
          </div>

          {/* Right Content */}
          <div className="space-y-6 order-1 md:order-2">
            <div className="space-y-4">
              <p className="text-primary font-semibold tracking-widest uppercase text-sm">
                About Us
              </p>
              <h2 className="text-elegant text-4xl md:text-5xl font-bold text-foreground">
                Your Beauty, Our Passion
              </h2>
            </div>

            <p className="text-lg text-foreground/70 leading-relaxed">
              At Glam Nail Bar, a manicure is a moment to slow down. Our Bali
              studio brings together thoughtful nail artistry and attentive
              care, with designs shaped around your personal style.
            </p>

            <p className="text-lg text-foreground/70 leading-relaxed">
              From soft, everyday gel nails to expressive hand-painted details,
              we take care with every finish. Visits are by appointment, so we
              can give your nails the time and attention they deserve.
            </p>

            {/* Values */}
            <div className="grid grid-cols-1 min-[375px]:grid-cols-2 gap-6 pt-6">
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground text-lg">
                  Quality
                </h3>
                <p className="text-sm text-foreground/75">
                  Carefully finished gel nails
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground text-lg">Care</h3>
                <p className="text-sm text-foreground/75">
                  Personalized attention for each client
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground text-lg">
                  Artistry
                </h3>
                <p className="text-sm text-foreground/75">
                  Custom designs tailored to your vision
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground text-lg">
                  Serenity
                </h3>
                <p className="text-sm text-foreground/75">
                  A moment to relax and unwind
                </p>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-6">
              <a
                href="#reservation"
                className="btn-primary px-8 py-3 rounded-lg font-semibold"
              >
                Plan Your Visit
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
