import { useEffect } from "react";
import BrandLogo from "@/components/BrandLogo";

export default function NotFound() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Page Not Found | Glam Nail Bar";
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    return () => {
      document.title = previousTitle;
      robots.remove();
    };
  }, []);

  return (
    <main className="container flex min-h-screen flex-col items-center justify-center py-16 text-center">
      <BrandLogo />
      <h1 className="mt-8 text-4xl">Page not found</h1>
      <p className="mt-4 mb-8 text-foreground/75">
        The page you are looking for may have moved.
      </p>
      <a href="/" className="btn-primary px-6 py-3 font-semibold">
        Return to Glam Nail Bar
      </a>
    </main>
  );
}
