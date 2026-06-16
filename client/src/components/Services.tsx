import { Sparkles, Palette, Heart, Zap } from 'lucide-react';

const services = [
  {
    id: 1,
    name: 'Classic Gel Manicure',
    description: 'Timeless elegance with our curated collection of premium gel polishes. Perfect for those seeking understated sophistication and lasting beauty.',
    price: 'Rp 150,000',
    duration: '45 mins',
    icon: Sparkles,
  },
  {
    id: 2,
    name: 'Nail Art Design',
    description: 'Custom artistic creations tailored to your vision. From minimalist geometry to intricate hand-painted designs, we bring your imagination to life.',
    price: 'Rp 200,000+',
    duration: '60-90 mins',
    icon: Palette,
  },
  {
    id: 3,
    name: 'Gel Extensions',
    description: 'Build beautiful, resilient nails with our advanced gel extension technique. Achieve the length and strength you desire with stunning results.',
    price: 'Rp 250,000+',
    duration: '90 mins',
    icon: Heart,
  },
  {
    id: 4,
    name: 'Express Refresh',
    description: 'Quick maintenance service for your existing gel nails. Keep your manicure pristine between appointments with our efficient touch-up service.',
    price: 'Rp 100,000',
    duration: '30 mins',
    icon: Zap,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24 bg-background">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
          <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-4">
            Our Services
          </p>
          <h2 className="text-elegant text-4xl md:text-5xl font-bold text-foreground mb-6">
            Crafted for Your Beauty
          </h2>
          <p className="text-lg text-foreground/70">
            Each service is designed with intention, executed with precision, and delivered with care. Discover the perfect treatment for your unique style.
          </p>
        </div>

        {/* Services Grid - Staggered Layout */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="card-elegant group"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Icon className="text-primary" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-1">
                      {service.name}
                    </h3>
                    <p className="text-sm text-foreground/60">{service.duration}</p>
                  </div>
                </div>

                <p className="text-foreground/70 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <span className="text-lg font-semibold text-primary">
                    {service.price}
                  </span>
                  <button
                    onClick={() => {
                      const element = document.getElementById('reservation');
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="text-primary hover:text-primary/80 font-semibold transition-colors cursor-pointer"
                  >
                    Learn More →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Why Choose Section */}
        <div className="mt-12 md:mt-16 p-6 md:p-8 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl border border-border/50">
          <h3 className="text-elegant text-2xl font-bold text-foreground mb-6">
            Why Glam Nail Bar?
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex gap-3">
              <span className="text-primary font-bold text-lg flex-shrink-0">✓</span>
              <div>
                <p className="font-semibold text-foreground">Premium Selection</p>
                <p className="text-sm text-foreground/60">Curated gel polishes and materials from trusted brands</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-primary font-bold text-lg flex-shrink-0">✓</span>
              <div>
                <p className="font-semibold text-foreground">Expert Technicians</p>
                <p className="text-sm text-foreground/60">Certified professionals with extensive experience</p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-primary font-bold text-lg flex-shrink-0">✓</span>
              <div>
                <p className="font-semibold text-foreground">Serene Sanctuary</p>
                <p className="text-sm text-foreground/60">Thoughtfully designed space for relaxation</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
