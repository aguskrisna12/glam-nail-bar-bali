import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";

const links = [
  ["services", "Price Menu"],
  ["gallery", "Gallery"],
  ["about", "About"],
  ["location", "Location"],
  ["reservation", "Book a Visit"],
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        menuButton.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setIsOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [isOpen]);

  return (
    <nav
      aria-label="Main navigation"
      className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm"
    >
      <div className="container flex h-20 items-center justify-between">
        <BrandLogo />
        <div className="hidden items-center gap-6 md:flex lg:gap-8">
          {links.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              className={
                id === "reservation"
                  ? "btn-primary px-5 py-3 text-sm font-semibold"
                  : "inline-flex min-h-11 items-center text-sm font-medium hover:text-primary"
              }
            >
              {label}
            </a>
          ))}
        </div>
        <button
          ref={menuButton}
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-muted/10 md:hidden"
        >
          {isOpen ? (
            <X size={24} aria-hidden="true" />
          ) : (
            <Menu size={24} aria-hidden="true" />
          )}
        </button>
      </div>
      <div
        id="mobile-navigation"
        hidden={!isOpen}
        className="border-t border-border bg-background md:hidden"
      >
        <div className="container flex flex-col gap-2 py-4">
          {links.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              onClick={() => {
                setIsOpen(false);
                document.getElementById(id)?.focus({ preventScroll: true });
              }}
              className={
                id === "reservation"
                  ? "btn-primary px-4 py-3 text-center font-semibold"
                  : "rounded-lg px-3 py-3 font-medium hover:bg-muted/10"
              }
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
