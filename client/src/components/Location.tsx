import { ArrowUpRight, MapPin } from "lucide-react";
import { business } from "@shared/business";

export default function Location() {
  return (
    <section
      id="location"
      lang="id"
      tabIndex={-1}
      aria-labelledby="location-heading"
      className="border-t border-border bg-background py-16 md:py-24"
    >
      <div className="container grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Dalung, Bali
          </p>
          <h2
            id="location-heading"
            className="text-elegant text-4xl font-bold md:text-5xl"
          >
            Nail art dan perawatan kuku di Dalung
          </h2>
          <p className="text-lg leading-relaxed text-foreground/75">
            Glam Nail Bar melayani nail gel, nail art, manicure, pedicure dan
            nail extension. Pilih warna atau bawa referensi desain kuku yang
            kamu suka, lalu diskusikan perawatannya bersama kami lewat WhatsApp.
          </p>
          <p className="leading-relaxed text-foreground/75">
            Kunjungan dilakukan dengan janji terlebih dahulu. Sebelum datang,
            hubungi kami untuk memastikan jadwal dan buka titik lokasi Glam Nail
            Bar Dalung di Google Maps untuk petunjuk arah.
          </p>
          <a
            href={business.map}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4"
          >
            <MapPin size={20} aria-hidden="true" /> Petunjuk arah di Google Maps
          </a>
        </div>
        <div className="space-y-7">
          <div>
            <h3 className="mb-2 text-lg font-semibold">
              Perawatan apa saja yang tersedia?
            </h3>
            <p className="leading-relaxed text-foreground/75">
              Selain gel polish dan nail art, tersedia spa manicure, spa
              pedicure, Gel X extension, builder gel (BIAB), refill dan removal.
              Pilih perawatan sesuai kebutuhan kukumu.
            </p>
            <a
              href="#services"
              className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4"
            >
              Lihat layanan dan daftar harga{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div>
            <h3 className="mb-2 text-lg font-semibold">
              Bagaimana cara booking?
            </h3>
            <p className="leading-relaxed text-foreground/75">
              Klik tombol WhatsApp, lalu kirim pilihan perawatan dan waktu
              kunjungan yang kamu inginkan. Kami akan mengonfirmasi harga serta
              ketersediaan jadwal melalui chat.
            </p>
            <a
              href="#reservation"
              className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4"
            >
              Booking melalui WhatsApp{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
