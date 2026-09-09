import { useState } from "react";

const galleryItems = [
  {
    id: 1,
    title: "Pastel Blue",
    category: "Classic",
    image: "/images/gallery-pastel-blue.webp",
    aspect: "square",
  },
  {
    id: 2,
    title: "French Tips",
    category: "French",
    image: "/images/gallery-french-manicure.webp",
    aspect: "square",
  },
  {
    id: 3,
    title: "Blue Botanical",
    category: "Art",
    image: "/images/gallery-blue-botanical.webp",
    aspect: "square",
  },
  {
    id: 4,
    title: "Powder Blue",
    category: "Classic",
    image: "/images/instagram/glam-instagram-01.webp",
  },
  {
    id: 5,
    title: "Pink Pearl",
    category: "Classic",
    image: "/images/instagram/glam-instagram-02.webp",
  },
  {
    id: 6,
    title: "Soft French",
    category: "French",
    image: "/images/instagram/glam-instagram-03.webp",
  },
  {
    id: 7,
    title: "Blue Porcelain",
    category: "Art",
    image: "/images/instagram/glam-instagram-04.webp",
  },
  {
    id: 8,
    title: "Festive Crimson",
    category: "Art",
    image: "/images/instagram/glam-instagram-05.webp",
  },
  {
    id: 9,
    title: "Ruby Bloom",
    category: "Art",
    image: "/images/instagram/glam-instagram-06.webp",
  },
  {
    id: 10,
    title: "Pink Star",
    category: "Art",
    image: "/images/instagram/glam-instagram-07.webp",
  },
  {
    id: 11,
    title: "Nude Blossom",
    category: "Art",
    image: "/images/instagram/glam-instagram-08.webp",
  },
  {
    id: 12,
    title: "Blush Petals",
    category: "Art",
    image: "/images/instagram/glam-instagram-09.webp",
  },
  {
    id: 13,
    title: "Red French Hearts",
    category: "French",
    image: "/images/instagram/glam-instagram-10.webp",
  },
  {
    id: 14,
    title: "Playful Pastels",
    category: "Art",
    image: "/images/instagram/glam-instagram-11.webp",
  },
  {
    id: 15,
    title: "Blue Gel Detail",
    category: "Classic",
    image: "/images/instagram/glam-instagram-12.webp",
  },
  {
    id: 16,
    title: "Rose Chrome Detail",
    category: "Classic",
    image: "/images/instagram/glam-instagram-13.webp",
  },
  {
    id: 17,
    title: "French Line Detail",
    category: "French",
    image: "/images/instagram/glam-instagram-14.webp",
  },
  {
    id: 18,
    title: "Porcelain Detail",
    category: "Art",
    image: "/images/instagram/glam-instagram-15.webp",
  },
  {
    id: 19,
    title: "Crimson Detail",
    category: "Art",
    image: "/images/instagram/glam-instagram-16.webp",
  },
  {
    id: 20,
    title: "Ruby Flower Detail",
    category: "Art",
    image: "/images/instagram/glam-instagram-17.webp",
  },
  {
    id: 21,
    title: "Pink Star Detail",
    category: "Art",
    image: "/images/instagram/glam-instagram-18.webp",
  },
  {
    id: 22,
    title: "Nude Floral Detail",
    category: "Art",
    image: "/images/instagram/glam-instagram-19.webp",
  },
  {
    id: 23,
    title: "Blush Bloom Detail",
    category: "Art",
    image: "/images/instagram/glam-instagram-20.webp",
  },
];

const categories = ["All", "Classic", "French", "Art"];
const ITEMS_PER_PAGE = 6;

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const filteredItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter(item => item.category === activeCategory);
  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMoreItems = visibleCount < filteredItems.length;

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setVisibleCount(ITEMS_PER_PAGE);
  };

  return (
    <section id="gallery" tabIndex={-1} className="py-16 md:py-24 bg-muted/5">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 md:mb-16">
          <p className="text-primary font-semibold tracking-widest uppercase text-sm mb-4">
            Our Work
          </p>
          <h2 className="text-elegant text-4xl md:text-5xl font-bold text-foreground mb-6">
            A Little Nail Inspiration
          </h2>
          <p className="text-lg text-foreground/70">
            Explore real manicures from our Bali studio, from understated French
            tips to hand-painted details.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              aria-pressed={activeCategory === category}
              type="button"
              className={`min-h-11 px-5 py-2 rounded-full font-semibold transition-all ${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-background border border-border text-foreground hover:border-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {visibleItems.map((item, index) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-2xl bg-card shadow-sm"
              style={{
                animation: `fadeIn 0.5s ease-out ${(index % ITEMS_PER_PAGE) * 0.08}s both`,
              }}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title + " manicure by Glam Nail Bar"}
                width={640}
                height={640}
                loading="lazy"
                decoding="async"
                className="w-full aspect-square object-cover"
              />

              {/* Overlay */}
              <div className="border-t border-border p-5">
                <h3 className="text-foreground font-semibold text-lg mb-1">
                  {item.title}
                </h3>
                <p className="text-foreground/75 text-sm">{item.category}</p>
              </div>
            </div>
          ))}
        </div>

        {hasMoreItems && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount(count => count + ITEMS_PER_PAGE)}
              className="min-h-11 rounded-full border border-primary px-8 py-3 font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              View More
            </button>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-12 md:mt-16 text-center">
          <p className="text-foreground/70 mb-6">
            Inspired by our designs? Let's create your perfect nail art.
          </p>
          <a
            href="#reservation"
            className="btn-primary px-8 py-3 rounded-lg font-semibold"
          >
            Book Your Appointment
          </a>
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
