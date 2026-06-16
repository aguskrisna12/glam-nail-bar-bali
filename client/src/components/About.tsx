export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Image */}
          <div className="relative h-96 md:h-full min-h-96 rounded-2xl overflow-hidden order-2 md:order-1 shadow-lg">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663765679768/ap5Z4LG47G8soDk7AtLRet/salon-interior-Jr4gi3Bn2Gzg5FsuUPKCZa.webp"
              alt="Glam Nail Bar luxury salon interior in Bali"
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
              Glam Nail Bar was founded with a singular vision: to elevate nail artistry to an art form. We believe that beauty is not merely about appearance—it's about the experience, the care, and the artistry that goes into every moment.
            </p>

            <p className="text-lg text-foreground/70 leading-relaxed">
              Our team of certified nail technicians combines technical mastery with genuine passion. We curate every detail—from premium gel formulations to the serene ambiance of our salon—to ensure that each visit becomes a cherished ritual of self-care and transformation.
            </p>

            {/* Values */}
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground text-lg">Quality</h3>
                <p className="text-sm text-foreground/60">Premium products and expert craftsmanship</p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground text-lg">Care</h3>
                <p className="text-sm text-foreground/60">Personalized attention for each client</p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground text-lg">Artistry</h3>
                <p className="text-sm text-foreground/60">Custom designs tailored to your vision</p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-foreground text-lg">Serenity</h3>
                <p className="text-sm text-foreground/60">Tranquil space for your wellness</p>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-6">
              <button
                onClick={() => document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary px-8 py-3 rounded-lg font-semibold"
              >
                Experience the Difference
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
