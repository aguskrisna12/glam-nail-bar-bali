import { useState } from 'react';

const galleryItems = [
  {
    id: 1,
    title: 'Classic Red',
    category: 'Classic',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663765679768/ap5Z4LG47G8soDk7AtLRet/gallery-classic-red-GnnFjEBVgVWKMEUX7e3xbs.webp',
    aspect: 'square',
  },
  {
    id: 2,
    title: 'Floral Art',
    category: 'Art',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663765679768/ap5Z4LG47G8soDk7AtLRet/gallery-floral-iyJhnefUWPvZiwRvoMFTtm.webp',
    aspect: 'square',
  },
  {
    id: 3,
    title: 'Ombre Gradient',
    category: 'Gradient',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663765679768/ap5Z4LG47G8soDk7AtLRet/gallery-ombre-lhJj4i3r5wmxW39opJmZQ4.webp',
    aspect: 'square',
  },
];

const categories = ['All', 'Classic', 'Art', 'Gradient'];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-16 md:py-24 bg-muted/5">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
          <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-4">
            Our Work
          </p>
          <h2 className="text-elegant text-4xl md:text-5xl font-bold text-foreground mb-6">
            Gallery of Elegance
          </h2>
          <p className="text-lg text-foreground/70">
            Explore our collection of stunning nail designs. Each piece reflects our commitment to artistry and excellence.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-background border border-border text-foreground hover:border-primary'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-2xl aspect-square cursor-pointer transform transition-all duration-300 hover:scale-105 shadow-md hover:shadow-xl"
              style={{
                animation: `fadeIn 0.5s ease-out ${index * 0.1}s both`,
              }}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-white font-semibold text-lg mb-1">
                  {item.title}
                </h3>
                <p className="text-white/80 text-sm">
                  {item.category}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-12 md:mt-16 text-center">
          <p className="text-foreground/70 mb-6">
            Inspired by our designs? Let's create your perfect nail art.
          </p>
          <button
            onClick={() => document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary px-8 py-3 rounded-lg font-semibold"
          >
            Book Your Appointment
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
}
