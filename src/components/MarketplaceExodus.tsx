import { motion } from "framer-motion";

/* --- Design tokens --- */
const C = {
  orange:  "#FF8C2E",
  orangeD: "#E85410",
  blue:    "#0080FF",
  blueD:   "#0060DD",
  gold:    "#F5C542",
  red:     "#FF4455",
  green:   "#22C55E",
  bg:      "#080808",
  card:    "#101010",
  border:  "#1e1e1e",
  border2: "#242424",
  muted:   "#8a8a8a",
  subtle:  "#a0a0a0",
};

/* --- Image bento card --- */
function ImgCard({
  src,
  alt,
  spanClass = "",
  contain = false,
  radiusClass = "rounded-2xl md:rounded-[22px]",
}: {
  src: string;
  alt: string;
  spanClass?: string;
  contain?: boolean;
  radiusClass?: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className={`group relative overflow-hidden ${radiusClass} ring-1 ring-white/5 transition-[box-shadow,ring-color] duration-300 hover:shadow-[0_10px_24px_-14px_rgba(255,140,46,0.18)] hover:ring-white/10 ${spanClass}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={contain ? "h-auto w-full object-contain" : "h-full w-full object-cover"}
      />
      {/* interactive sheen overlay on hover */}
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════ */
export default function MarketplaceExodus() {
  return (
    <section id="marketplace-vs-website" className="relative overflow-hidden py-10 md:py-14 lg:py-16" style={{ background: C.bg }}>
      <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        {/* -- Header -- */}
        <div className="mx-auto mb-8 max-w-2xl text-center md:mb-10">
          <h2 className="font-climate text-[22px] leading-[1.2] text-white sm:text-[30px] lg:text-[38px]">
            Kamu Harus Punya Identitas
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed md:text-base" style={{ color: C.subtle }}>
            Jualan cuma di marketplace itu seperti buka toko di mal orang lain. Inilah yang kamu dapat saat punya rumah sendiri.
          </p>
        </div>

        {/* -- Bento grid -- */}
        <div className="grid grid-cols-2 gap-3.5 md:grid-cols-2 md:gap-4 lg:grid-cols-4 lg:auto-rows-[minmax(200px,auto)]">

          {/* HERO - erti Digital Milikmu (2×2) */}
          <ImgCard src="/Assets/PDM.webp" alt="Properti Digital Milikmu - website adalah aset yang kamu miliki" spanClass="col-span-2 md:col-span-2 lg:row-span-2" contain />

          {/* STAT - 7 Detik untuk menilai kredibilitas (wide) */}
          <ImgCard src="/Assets/7D.webp" alt="7 Detik - hanya butuh 7 detik untuk menilai kredibilitas brand" spanClass="col-span-2 md:col-span-2" contain />

          {/* SHOWCASE - Beda Brand Beda Gaya (wide) */}
          <ImgCard src="/Assets/BBBG.webp" alt="Beda brand beda gaya - color palette, logo, typography" spanClass="order-1 lg:order-none col-span-2 md:col-span-2" contain />

        </div>
      </div>
    </section>
  );
}
