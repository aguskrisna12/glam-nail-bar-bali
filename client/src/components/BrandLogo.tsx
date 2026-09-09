export default function BrandLogo({ footer = false }: { footer?: boolean }) {
  return (
    <a
      href="/"
      aria-label="Glam Nail Bar home"
      className="inline-flex shrink-0 rounded-sm"
    >
      <img
        src="/glam-wordmark.webp"
        alt="Glam Nail Bar"
        width={600}
        height={338}
        className={footer ? "w-36 h-auto" : "w-28 h-auto"}
      />
    </a>
  );
}
