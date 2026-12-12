import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import Location from "@/components/Location";
import WhatsAppBooking from "@/components/WhatsAppBooking";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 pt-20">
        <Hero />
        <Services />
        <Gallery />
        <About />
        <Location />
        <WhatsAppBooking />
      </main>
      <Footer />
    </div>
  );
}
