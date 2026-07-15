"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Sparkles, ChevronDown } from "lucide-react";
import { useRef } from "react";

function Bubble({ size, x, y, delay }: { size: number; x: string; y: string; delay: number }) {
  return (
    <motion.div
      className="bubble absolute pointer-events-none"
      style={{ width: size, height: size, left: x, top: y }}
      initial={{ opacity: 0, y: 0, scale: 0.5 }}
      animate={{ opacity: [0, 0.18, 0.1, 0], y: [-10, -80, -160, -240], scale: [0.5, 1, 0.9, 0.6], x: [0, 12, -8, 5] }}
      transition={{ duration: 9 + delay, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

function PawSVG({ size = 24, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className}>
      <circle cx="6" cy="8" r="2"/><circle cx="10" cy="5.5" r="2"/>
      <circle cx="14" cy="5.5" r="2"/><circle cx="18" cy="8" r="2"/>
      <path d="M12 10c-3.5 0-6.5 2.5-6.5 6.5C5.5 19 7.5 21 12 21s6.5-2 6.5-4.5C18.5 12.5 15.5 10 12 10z"/>
    </svg>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY  = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  const bubbles = [
    { size: 60, x: "8%",  y: "70%", delay: 0   },
    { size: 40, x: "15%", y: "55%", delay: 2.5 },
    { size: 80, x: "5%",  y: "40%", delay: 4.5 },
    { size: 35, x: "22%", y: "80%", delay: 1.5 },
    { size: 55, x: "78%", y: "75%", delay: 3   },
    { size: 45, x: "88%", y: "60%", delay: 0.8 },
    { size: 70, x: "92%", y: "40%", delay: 5   },
  ];

  return (
    <section
      ref={ref}
      className="relative overflow-hidden flex items-center bg-animalle-purple"
      // Responsivo: xs=90vh, sm=95vh, lg=100vh — mais espaço para o conteúdo em telas pequenas
      style={{ minHeight: "clamp(640px, 100svh, 100vh)", paddingTop: "clamp(100px, 14vw, 140px)" }}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-animalle-purple" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, transparent 45%, rgba(250,250,250,0.06) 45%)" }} />
        <div className="absolute top-0 left-0 w-[70%] h-full bg-gradient-to-br from-animalle-purple via-[#3a1d60] to-transparent" />
        <div className="absolute top-1/4 right-0 w-[55%] h-[140%] bg-gradient-to-l from-[#2d1050] to-transparent opacity-60" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-animalle-gold/8 rounded-full blur-[120px] -translate-x-1/2 translate-y-1/3" />
        <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-animalle-gold/5 rounded-full blur-[80px]" />
      </div>

      {/* Bubbles & paws */}
      {bubbles.map((b, i) => <Bubble key={i} {...b} />)}
      {[
        { x: "12%", y: "20%", size: 28, delay: 0,  rotation: 15  },
        { x: "85%", y: "30%", size: 22, delay: 2,  rotation: 0   },
        { x: "30%", y: "85%", size: 18, delay: 4,  rotation: -20 },
      ].map((p, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none text-animalle-gold/10 hidden sm:block"
          style={{ left: p.x, top: p.y, rotate: p.rotation }}
          animate={{ y: [0, -30, 0], opacity: [0.04, 0.10, 0.04] }}
          transition={{ duration: 8 + i * 2, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <PawSVG size={p.size} />
        </motion.div>
      ))}

      {/* ===== CONTENT ===== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full pb-16 lg:pb-24">
        <div className="flex flex-col lg:flex-row items-center gap-8 sm:gap-12 lg:gap-0">

          {/* ── Left: Typography ── */}
          <motion.div style={{ y: textY }} className="w-full lg:w-[54%] text-center lg:text-left flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-animalle-gold/50 bg-animalle-gold/10 backdrop-blur-md mb-6 sm:mb-8 mx-auto lg:mx-0">
                <Sparkles className="text-animalle-gold" size={13} />
                <span className="text-animalle-gold uppercase tracking-[0.2em] text-[0.6rem] sm:text-[0.65rem] font-bold">
                  Boutique &amp; Spa Exclusivo
                </span>
              </div>

              {/* Headline — escalas responsivas finas */}
              <h1 className="font-serif font-black text-white leading-[1.05] mb-5 sm:mb-6 drop-shadow-2xl"
                  style={{ fontSize: "clamp(2.2rem, 7vw, 4.5rem)" }}>
                Muito mais que{" "}
                <span className="block shimmer-text">um banho.</span>
              </h1>

              {/* Body — oculta em xs para economizar espaço */}
              <p className="text-white/75 font-sans font-light mb-8 sm:mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed"
                 style={{ fontSize: "clamp(0.95rem, 2.5vw, 1.2rem)" }}>
                Proporcione ao seu melhor amigo uma experiência revigorante de bem-estar.
                Um ambiente sereno, profissionais dedicados e produtos de altíssimo padrão.
              </p>

              {/* CTAs — stack em xs, row em sm+ */}
              <div className="flex flex-col xs:flex-row sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
                <a
                  href="#servicos"
                  className="bg-animalle-gold text-animalle-purple rounded-full font-black uppercase tracking-widest hover:shadow-[0_8px_30px_rgba(229,169,59,0.6)] hover:-translate-y-1 transition-all duration-300 text-center shadow-2xl"
                  style={{ padding: "clamp(0.75rem,2vw,1rem) clamp(1.5rem,5vw,2.5rem)", fontSize: "clamp(0.7rem,1.8vw,0.875rem)" }}
                >
                  Explorar Serviços
                </a>
                <a
                  href="#agendamento"
                  className="border-2 border-white/30 text-white rounded-full font-bold uppercase tracking-widest hover:bg-white/10 hover:border-white/60 transition-all duration-300 text-center backdrop-blur-sm"
                  style={{ padding: "clamp(0.75rem,2vw,1rem) clamp(1.5rem,5vw,2.5rem)", fontSize: "clamp(0.7rem,1.8vw,0.875rem)" }}
                >
                  Reservar Horário
                </a>
              </div>

              {/* Trust badges — só sm+ */}
              <div className="hidden sm:flex items-center gap-4 lg:gap-6 mt-8 justify-center lg:justify-start flex-wrap">
                {["⭐ 5 Estrelas Google", "🐾 +500 Pets Atendidos", "💎 Produtos Premium"].map((badge) => (
                  <span key={badge} className="text-white/50 text-xs font-sans tracking-wide">{badge}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right: Pet image ── */}
          {/* Em mobile: imagem menor e sem overflow para não quebrar layout */}
          <motion.div style={{ y: imageY }} className="w-full lg:w-[46%] relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, x: 60, filter: "blur(20px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Gold rings */}
              <div className="absolute -inset-4 border-2 border-animalle-gold/20 animate-pulse"
                   style={{ borderRadius: "60% 40% 55% 45% / 45% 55% 45% 55%" }} />
              <div className="absolute -inset-8 border border-animalle-gold/10"
                   style={{ borderRadius: "45% 55% 50% 50% / 55% 45% 55% 45%" }} />

              {/* Pet image — responsivo com clamp */}
              <div
                className="overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.5)] relative"
                style={{
                  width:  "clamp(220px, 45vw, 380px)",
                  height: "clamp(280px, 55vw, 520px)",
                  borderRadius: "50% 50% 45% 45% / 45% 45% 50% 50%",
                  // em mobile não extravasa; em desktop extravasa -8rem para baixo
                  marginBottom: "clamp(0px, 5vw, -8rem)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1601979031925-424e53b6caaa?q=80&w=987&auto=format&fit=crop"
                  alt="Pet Grooming Spa Luxo"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-animalle-purple/30 via-transparent to-transparent" />
              </div>

              {/* Floating cards — só md+ */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="absolute -left-10 top-1/3 bg-white/95 backdrop-blur-xl rounded-2xl px-4 py-3 shadow-2xl border border-animalle-gold/20 hidden md:block"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-animalle-gold/15 flex items-center justify-center">
                    <PawSVG size={16} className="text-animalle-gold-dark" />
                  </div>
                  <div>
                    <p className="text-animalle-purple font-black text-sm font-serif">100% Natural</p>
                    <p className="text-animalle-purple/50 text-xs font-sans">Produtos certificados</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="absolute -right-5 top-12 bg-animalle-gold rounded-2xl px-4 py-3 shadow-2xl hidden md:block"
              >
                <div className="text-animalle-purple">
                  <p className="font-black text-2xl font-serif leading-none">5★</p>
                  <p className="text-[0.6rem] font-sans font-bold uppercase tracking-wider mt-0.5">No Google</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-[0.6rem] font-sans tracking-[0.2em] uppercase">Rolar</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
          <ChevronDown className="text-white/30" size={20} />
        </motion.div>
      </motion.div>

      {/* Wave */}
      <div className="wave-divider absolute bottom-0 left-0 right-0 z-10">
        <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#FAFAFA" />
        </svg>
      </div>
    </section>
  );
}
