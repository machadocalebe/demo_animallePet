"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Expand } from "lucide-react";

const galleryItems = [
  {
    src: "https://images.unsplash.com/photo-1600077106724-946750eeaf3c?q=80&w=1200&auto=format&fit=crop",
    alt: "Recepção elegante do spa",
    label: "Recepção",
  },
  {
    src: "https://images.unsplash.com/photo-1625244724120-1fd1d34d00f6?q=80&w=1200&auto=format&fit=crop",
    alt: "Banheira premium de hidromassagem",
    label: "Banheira Spa",
  },
  {
    src: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=1200&auto=format&fit=crop",
    alt: "Mesa de tosa profissional",
    label: "Área de Tosa",
  },
  {
    src: "https://images.unsplash.com/photo-1601979031925-424e53b6caaa?q=80&w=1200&auto=format&fit=crop",
    alt: "Golden Retriever sendo cuidado",
    label: "Atendimento",
  },
  {
    src: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=1200&auto=format&fit=crop",
    alt: "Pet relaxando no espaço de espera",
    label: "Lounge Pet",
  },
];

// ─── MOBILE GRID CARD ────────────────────────────────────────────────────────
// Grid 2×2 + 1 card embaixo centralizado.
// Quando clicado, o card ocupa 2 colunas (span 2) e aumenta a altura.
function MobileGalleryCard({
  item,
  isActive,
  onClick,
  spanFull,
}: {
  item: (typeof galleryItems)[0];
  isActive: boolean;
  onClick: () => void;
  spanFull?: boolean;
}) {
  return (
    <div
      onClick={onClick}
      style={{
        gridColumn: spanFull ? "1 / -1" : undefined,
        height: isActive ? 280 : 160,
        position: "relative",
        borderRadius: "1.25rem",
        overflow: "hidden",
        cursor: "pointer",
        transition: "height 0.5s cubic-bezier(0.23,1,0.32,1)",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.src}
        alt={item.alt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: isActive ? "scale(1.04)" : "scale(1)",
          transition: "transform 0.5s cubic-bezier(0.23,1,0.32,1)",
        }}
      />
      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: isActive
            ? "linear-gradient(to top, rgba(77,41,122,0.75), rgba(77,41,122,0.1) 50%, transparent)"
            : "linear-gradient(to top, rgba(45,16,80,0.85), rgba(45,16,80,0.55))",
          transition: "background 0.4s ease",
        }}
      />
      {/* Label quando inativo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: isActive ? 0 : 1,
          transition: "opacity 0.3s ease",
        }}
      >
        <p style={{
          color: "white",
          fontFamily: "var(--font-playfair)",
          fontWeight: 700,
          fontSize: "0.9rem",
          textShadow: "0 1px 4px rgba(0,0,0,0.6)",
        }}>
          {item.label}
        </p>
      </div>
      {/* Content quando ativo */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "1.25rem",
          opacity: isActive ? 1 : 0,
          transform: isActive ? "translateY(0)" : "translateY(12px)",
          transition: "opacity 0.35s ease 0.1s, transform 0.35s ease 0.1s",
        }}
      >
        <p style={{ color: "#E5A93B", fontSize: "0.6rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 4 }}>
          Ambiente
        </p>
        <h3 style={{ color: "white", fontFamily: "var(--font-playfair)", fontSize: "1.1rem", fontWeight: 900 }}>
          {item.label}
        </h3>
      </div>
    </div>
  );
}

// ─── DESKTOP FLEX CARD ───────────────────────────────────────────────────────
function DesktopGalleryCard({
  item,
  isActive,
  onHover,
  onClick,
}: {
  item: (typeof galleryItems)[0];
  isActive: boolean;
  onHover: () => void;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      onMouseEnter={onHover}
      style={{
        flex: isActive ? "4 0 0" : "1 0 80px",
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
        borderRadius: "1.5rem",
        minWidth: "80px",
        transition: "flex 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.src}
        alt={item.alt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: isActive ? "scale(1.04)" : "scale(1)",
          transition: "transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)",
        }}
      />
      <div
        style={{
          position: "absolute", inset: 0,
          background: isActive
            ? "linear-gradient(to top, rgba(77,41,122,0.75) 0%, rgba(77,41,122,0.1) 50%, transparent 100%)"
            : "linear-gradient(to top, rgba(45,16,80,0.85) 0%, rgba(45,16,80,0.6) 100%)",
          transition: "background 0.5s ease",
        }}
      />
      {/* Collapsed label */}
      <div style={{
        position: "absolute", inset: 0,
        display: "flex", alignItems: "center", justifyContent: "center",
        opacity: isActive ? 0 : 1,
        transition: "opacity 0.4s ease",
        pointerEvents: "none",
      }}>
        <p style={{
          color: "white",
          fontFamily: "var(--font-playfair)",
          fontWeight: 700,
          fontSize: "0.875rem",
          whiteSpace: "nowrap",
          writingMode: "vertical-rl",
          textOrientation: "mixed",
          transform: "rotate(180deg)",
          textShadow: "0 1px 4px rgba(0,0,0,0.5)",
        }}>
          {item.label}
        </p>
      </div>
      {/* Expanded content */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, padding: "2rem",
        opacity: isActive ? 1 : 0,
        transform: isActive ? "translateY(0)" : "translateY(16px)",
        transition: "opacity 0.4s ease 0.1s, transform 0.4s ease 0.1s",
        pointerEvents: "none",
      }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div>
            <p style={{ color: "#E5A93B", fontFamily: "var(--font-montserrat)", fontSize: "0.65rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: 4 }}>
              Ambiente
            </p>
            <h3 style={{ color: "white", fontFamily: "var(--font-playfair)", fontSize: "1.5rem", fontWeight: 900 }}>
              {item.label}
            </h3>
          </div>
          <div style={{ width: 40, height: 40, borderRadius: "50%", background: "rgba(229,169,59,0.2)", border: "1px solid rgba(229,169,59,0.4)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Expand size={16} color="#E5A93B" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Grid layout para mobile: itens 0-3 em grid 2×2, item 4 em linha completa
  const gridItems  = galleryItems.slice(0, 4);
  const lastItem   = galleryItems[4];

  return (
    <section id="galeria" className="bg-animalle-purple relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-28">

        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-animalle-gold font-sans text-xs font-bold uppercase tracking-[0.3em] mb-4 bg-animalle-gold/15 px-4 py-1.5 rounded-full border border-animalle-gold/30">
              Nossos Ambientes
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl xl:text-6xl text-white font-black mb-4 leading-tight">
              Feito para o{" "}
              <span className="text-animalle-gold">seu melhor amigo</span>
            </h2>
            <p className="text-white/60 font-sans text-base sm:text-lg font-light max-w-2xl mx-auto">
              Cada ambiente foi projetado com carinho — espaços serenos, seguros e esteticamente impecáveis.
            </p>
          </motion.div>
        </div>

        {/* ══ MOBILE: Grid 2×2 + 1 full-width ══ */}
        <motion.div
          className="md:hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Grid 2×2 */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            {gridItems.map((item, i) => (
              <MobileGalleryCard
                key={i}
                item={item}
                isActive={activeIndex === i}
                onClick={() => setActiveIndex(activeIndex === i ? -1 : i)}
              />
            ))}
          </div>
          {/* 5º item em linha completa */}
          <div style={{ marginTop: "10px" }}>
            <MobileGalleryCard
              item={lastItem}
              isActive={activeIndex === 4}
              onClick={() => setActiveIndex(activeIndex === 4 ? -1 : 4)}
              spanFull
            />
          </div>
        </motion.div>

        {/* ══ DESKTOP: Flex expansível ══ */}
        <motion.div
          className="hidden md:flex gap-3 rounded-[2.5rem] overflow-hidden"
          style={{ height: 480 }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {galleryItems.map((item, i) => (
            <DesktopGalleryCard
              key={i}
              item={item}
              isActive={activeIndex === i}
              onHover={() => setActiveIndex(i)}
              onClick={() => setActiveIndex(i)}
            />
          ))}
        </motion.div>

        {/* Dots */}
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "1.5rem" }}>
          {galleryItems.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              style={{
                height: "10px",
                width: activeIndex === i ? "32px" : "10px",
                borderRadius: "9999px",
                background: activeIndex === i ? "#E5A93B" : "rgba(255,255,255,0.25)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.35s ease",
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>

      {/* Wave */}
      <div className="wave-divider">
        <svg viewBox="0 0 1440 90" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,30 C360,90 1080,0 1440,50 L1440,90 L0,90 Z" fill="#FAFAFA" />
        </svg>
      </div>
    </section>
  );
}
