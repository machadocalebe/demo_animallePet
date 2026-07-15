"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Juliana Figueiredo",
    text: "Minha schnauzer saiu completamente transformada! O cheiro é maravilhoso e a pelagem ficou super macia. Definitivamente o melhor banho que ela já tomou.",
    initial: "J", rating: 5, time: "2 semanas atrás", service: "Banho + Hidratação Spa",
    colorFrom: "#4D297A", colorTo: "#6B3DAA",
  },
  {
    name: "Carlos Mendes",
    text: "Ambiente incrível, equipe super carinhosa. Meu labrador que tem pavor de banho saiu feliz e relaxado. Não troco por nada!",
    initial: "C", rating: 5, time: "1 mês atrás", service: "Banho Completo",
    colorFrom: "#3a1d60", colorTo: "#4D297A",
  },
  {
    name: "Marina Souza",
    text: "A tosa ficou perfeita! Elas respeitam o padrão da raça e ainda capricham nos detalhes. Meu poodle saiu de lá parecendo um show dog. 😍",
    initial: "M", rating: 5, time: "3 semanas atrás", service: "Tosa Estética",
    colorFrom: "#2d1050", colorTo: "#4D297A",
  },
  {
    name: "Renata Lima",
    text: "Chegou tremendo de medo e saiu abanando o rabo! A hidratação profunda deixou a pelagem dela com um brilho que eu nunca vi antes. Amei demais!",
    initial: "R", rating: 5, time: "5 dias atrás", service: "Hidratação Profunda",
    colorFrom: "#4D297A", colorTo: "#3a1d60",
  },
  {
    name: "André Costa",
    text: "Pontualidade, carinho e resultado impecável. O preço é justo pelo nível do serviço. Meu golden retriever ama vir aqui todo mês.",
    initial: "A", rating: 5, time: "2 meses atrás", service: "Banho + Tosa",
    colorFrom: "#1a0835", colorTo: "#4D297A",
  },
  {
    name: "Beatriz Alves",
    text: "O relatório pós-atendimento é um diferencial incrível! Elas apontaram que minha gata tinha início de dermatite — salvaram a vida dela. Gratidão!",
    initial: "B", rating: 5, time: "3 meses atrás", service: "Higiene Premium",
    colorFrom: "#3a1d60", colorTo: "#5a2d8a",
  },
];

const CARD_WIDTH  = 340; // px — largura do card
const CARD_GAP    = 24;  // px — gap entre cards
const CARD_STEP   = CARD_WIDTH + CARD_GAP;

function GoogleLogo() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

function ReviewCard({ review }: { review: typeof reviews[0] }) {
  return (
    <div
      className="flex-shrink-0 bg-white rounded-[2rem] p-7 border border-animalle-purple/8 shadow-[0_8px_40px_rgba(77,41,122,0.08)] flex flex-col gap-4 relative"
      style={{ width: CARD_WIDTH }}
    >
      <Quote className="absolute top-6 right-7 text-animalle-purple/8" size={40} fill="currentColor" />
      <div className="flex gap-1">
        {[...Array(review.rating)].map((_, i) => (
          <Star key={i} size={14} className="text-animalle-gold" fill="currentColor" />
        ))}
      </div>
      <span className="inline-block bg-animalle-gold/10 text-animalle-gold-dark text-[0.65rem] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-animalle-gold/20 w-fit">
        {review.service}
      </span>
      <p className="text-animalle-purple/75 font-sans text-sm leading-relaxed font-light italic flex-grow">
        &ldquo;{review.text}&rdquo;
      </p>
      <div className="flex items-center gap-3 pt-2 border-t border-animalle-purple/6">
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center font-black text-white text-lg flex-shrink-0"
          style={{ background: `linear-gradient(135deg, ${review.colorFrom}, ${review.colorTo})` }}
        >
          {review.initial}
        </div>
        <div>
          <p className="font-serif font-bold text-animalle-purple text-sm">{review.name}</p>
          <p className="font-sans text-animalle-purple/40 text-xs">{review.time}</p>
        </div>
        <div className="ml-auto"><GoogleLogo /></div>
      </div>
    </div>
  );
}

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const trackRef  = useRef<HTMLDivElement>(null);
  const x         = useMotionValue(0);
  const dragStartX = useRef(0);

  const maxIndex = reviews.length - 1;

  // Calcular quantos cards cabem na viewport
  const [visibleCount, setVisibleCount] = useState(1);
  useEffect(() => {
    const update = () => {
      const vw = window.innerWidth;
      if      (vw >= 1280) setVisibleCount(3);
      else if (vw >= 768)  setVisibleCount(2);
      else                 setVisibleCount(1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const clampedMax = Math.max(0, reviews.length - visibleCount);

  // Animação de slide para o índice
  const slideTo = (index: number) => {
    const clamped = Math.max(0, Math.min(index, clampedMax));
    setCurrentIndex(clamped);
    animate(x, -(clamped * CARD_STEP), { type: "spring", stiffness: 300, damping: 30 });
  };

  const prev = () => slideTo(currentIndex - 1);
  const next = () => slideTo(currentIndex + 1);

  // Drag handlers
  const onDragEnd = () => {
    const current   = x.get();
    const startSnap = -(currentIndex * CARD_STEP);
    const delta     = current - startSnap;
    if (delta < -60)       slideTo(currentIndex + 1);
    else if (delta > 60)   slideTo(currentIndex - 1);
    else                   slideTo(currentIndex); // snap back
  };

  const canPrev = currentIndex > 0;
  const canNext = currentIndex < clampedMax;

  return (
    <section id="depoimentos" className="bg-animalle-light overflow-hidden py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-animalle-gold-dark font-sans text-xs font-bold uppercase tracking-[0.3em] mb-4 bg-animalle-gold/10 px-4 py-1.5 rounded-full border border-animalle-gold/20">
              Prova Social
            </span>
            <div className="flex items-center justify-center gap-3 mb-5">
              <GoogleLogo />
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={22} className="text-animalle-gold" fill="currentColor" />
                ))}
              </div>
              <span className="font-black text-animalle-purple text-2xl font-serif">5.0</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl xl:text-6xl text-animalle-purple font-black mb-4 leading-tight">
              Clientes que{" "}
              <em className="not-italic text-animalle-gold-dark">amam a Animalle</em>
            </h2>
            <p className="text-animalle-purple/60 font-sans text-base sm:text-lg font-light">
              Mais de 500 tutores confiam em nós para cuidar do seu maior tesouro.
            </p>
          </motion.div>
        </div>
      </div>

      {/* ── CAROUSEL CONTAINER ── */}
      <div className="relative">
        {/* Overflow wrapper — clip lateral */}
        <div
          className="overflow-hidden px-4 sm:px-6 lg:px-8"
          style={{ cursor: "grab" }}
        >
          {/* Draggable track */}
          <motion.div
            ref={trackRef}
            style={{ x, display: "flex", gap: CARD_GAP }}
            drag="x"
            dragConstraints={{
              left:  -(clampedMax * CARD_STEP + 60),
              right: 60,
            }}
            dragElastic={0.12}
            onDragStart={() => { dragStartX.current = x.get(); }}
            onDragEnd={onDragEnd}
            whileTap={{ cursor: "grabbing" }}
          >
            {reviews.map((review, i) => (
              <ReviewCard key={i} review={review} />
            ))}
          </motion.div>
        </div>

        {/* Seta esquerda */}
        <button
          onClick={prev}
          disabled={!canPrev}
          className={`absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
            canPrev
              ? "bg-animalle-purple text-white hover:bg-animalle-gold hover:text-animalle-purple hover:scale-110"
              : "bg-white/50 text-animalle-purple/20 cursor-not-allowed"
          }`}
        >
          <ChevronLeft size={22} />
        </button>

        {/* Seta direita */}
        <button
          onClick={next}
          disabled={!canNext}
          className={`absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg ${
            canNext
              ? "bg-animalle-purple text-white hover:bg-animalle-gold hover:text-animalle-purple hover:scale-110"
              : "bg-white/50 text-animalle-purple/20 cursor-not-allowed"
          }`}
        >
          <ChevronRight size={22} />
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2.5 mt-8">
        {reviews.map((_, i) => (
          <button
            key={i}
            onClick={() => slideTo(i)}
            className={`rounded-full transition-all duration-350 ${
              i === currentIndex
                ? "w-8 h-2.5 bg-animalle-gold"
                : "w-2.5 h-2.5 bg-animalle-purple/20 hover:bg-animalle-purple/40"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
