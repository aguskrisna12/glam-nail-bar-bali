import { MapPin, Phone, Mail, Clock, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12 md:py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary-foreground rounded-lg flex items-center justify-center">
                <span className="text-primary font-bold text-lg">✨</span>
              </div>
              <div className="flex flex-col">
                <span className="text-elegant text-sm font-bold leading-none">Glam</span>
                <span className="text-elegant text-xs leading-none">Nail Bar</span>
              </div>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Premium nail gel services in the heart of Bali. Where artistry meets serenity.
            </p>
            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-lg bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Navigate</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#reservation" className="hover:text-white transition-colors">
                  Book Now
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <Clock size={20} />
              Hours
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <p className="font-semibold">Mon - Fri</p>
                <p className="text-primary-foreground/80">09:00 AM - 06:00 PM</p>
              </li>
              <li>
                <p className="font-semibold">Saturday</p>
                <p className="text-primary-foreground/80">10:00 AM - 07:00 PM</p>
              </li>
              <li>
                <p className="font-semibold">Sunday</p>
                <p className="text-primary-foreground/80">11:00 AM - 05:00 PM</p>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <MapPin size={20} className="flex-shrink-0 mt-0.5" />
                <span>Jl. Sunset Road, Bali 80361, Indonesia</span>
              </li>
              <li className="flex gap-3">
                <Phone size={20} className="flex-shrink-0 mt-0.5" />
                <a href="tel:+62812000000" className="hover:text-white transition-colors">
                  +62 812 0000 0000
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={20} className="flex-shrink-0 mt-0.5" />
                <a href="mailto:hello@glamnailbar.com" className="hover:text-white transition-colors">
                  hello@glamnailbar.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-primary-foreground/20 my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/80">
          <p>&copy; {currentYear} Glam Nail Bar. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
