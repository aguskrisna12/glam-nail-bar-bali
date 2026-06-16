import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-primary-foreground font-bold text-lg">✨</span>
          </div>
          <div className="flex flex-col">
            <span className="text-elegant text-sm font-bold text-primary leading-none">Glam</span>
            <span className="text-elegant text-xs text-foreground/60 leading-none">Nail Bar</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection('services')}
            className="text-foreground hover:text-primary transition-colors font-medium"
          >
            Services
          </button>
          <button
            onClick={() => scrollToSection('gallery')}
            className="text-foreground hover:text-primary transition-colors font-medium"
          >
            Gallery
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="text-foreground hover:text-primary transition-colors font-medium"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('reservation')}
            className="btn-primary px-6 py-2 rounded-lg font-semibold"
          >
            Reserve
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-muted rounded-lg transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container py-4 flex flex-col gap-4">
            <button
              onClick={() => scrollToSection('services')}
              className="text-left text-foreground hover:text-primary transition-colors py-2 font-medium"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="text-left text-foreground hover:text-primary transition-colors py-2 font-medium"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-left text-foreground hover:text-primary transition-colors py-2 font-medium"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('reservation')}
              className="btn-primary px-6 py-2 rounded-lg font-semibold w-full"
            >
              Reserve
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
