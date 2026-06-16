import { ArrowDown } from 'lucide-react';

export default function Hero() {
  const scrollToReservation = () => {
    const element = document.getElementById('reservation');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-background">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content - Asymmetric positioning */}
          <div className="space-y-6 md:space-y-8 order-2 md:order-1">
            <div className="space-y-4">
              <p className="text-primary font-semibold tracking-widest uppercase text-sm">
                Welcome to Glam Nail Bar
              </p>
              <h1 className="text-elegant text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Elevate Your <span className="text-primary">Elegance</span>
              </h1>
              <p className="text-lg text-foreground/70 leading-relaxed max-w-lg">
                Experience premium nail gel services in the heart of Bali. Our expert technicians craft stunning designs with meticulous attention to detail and an unwavering commitment to your comfort.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={scrollToReservation}
                className="btn-primary px-8 py-3 rounded-lg font-semibold text-center"
              >
                Reserve Your Moment
              </button>
              <button
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-3 rounded-lg font-semibold border-2 border-primary text-primary hover:bg-primary/5 transition-colors text-center"
              >
                Explore Services
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div>
                <p className="text-2xl font-bold text-primary">500+</p>
                <p className="text-sm text-foreground/60">Happy Clients</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">8+</p>
                <p className="text-sm text-foreground/60">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">100%</p>
                <p className="text-sm text-foreground/60">Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Right Image Area */}
          <div className="relative h-96 md:h-full min-h-96 rounded-2xl overflow-hidden order-1 md:order-2 shadow-lg">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663765679768/ap5Z4LG47G8soDk7AtLRet/hero-nail-art-R3P7rJnwo4EKf9iqur3gvM.webp"
              alt="Luxury nail art with ombre gradient and gold accents"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-12 md:mt-16 animate-bounce">
          <ArrowDown className="text-primary/60" size={24} />
        </div>
      </div>
    </section>
  );
}
