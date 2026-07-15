"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronRight } from "lucide-react";

const differentials = [
  {
    title: "Produtos 100% Naturais e Veganos",
    description: "Selecionamos os melhores shampoos, condicionadores e máscaras de origem natural, livres de parabenos e sulfatos — perfeitos para peles sensíveis.",
    image: "https://images.unsplash.com/photo-1535268647677-300dbf3d78d1?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Profissionais Certificadas em Estética Animal",
    description: "Nossa equipe possui certificação em grooming e bem-estar animal, com cursos de atualização constante para as técnicas mais modernas do mundo.",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Ambiente Anti-Stress, Sem Barulho",
    description: "Usamos secadores silenciosos, música ambiente relaxante e aromaterapia para garantir que o seu pet chegue em casa no mesmo estado de zen.",
    image: "https://images.unsplash.com/photo-1601979031925-424e53b6caaa?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Atendimento Individual e Personalizado",
    description: "Cada pet recebe atenção exclusiva. Nunca realizamos mais de um atendimento ao mesmo tempo, para garantir segurança e qualidade total.",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Relatório Pós-Atendimento",
    description: "Ao buscar o seu pet, você recebe um mini relatório com observações sobre a pelagem, pele e comportamento — cuidado que vai além do banho.",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=800&auto=format&fit=crop",
  },
];

export function Branding() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="branding" className="bg-animalle-light relative overflow-hidden py-20 sm:py-28">

      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-animalle-purple/4 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-animalle-gold/8 rounded-full blur-[100px] -translate-x-1/4 translate-y-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-animalle-gold-dark font-sans text-xs font-bold uppercase tracking-[0.3em] mb-4 bg-animalle-gold/10 px-4 py-1.5 rounded-full border border-animalle-gold/20">
              Por Que Nos Escolher
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl xl:text-6xl text-animalle-purple font-black mb-4 leading-tight">
              Diferenciais que{" "}
              <em className="not-italic text-animalle-gold-dark">você sente</em>
            </h2>
          </motion.div>
        </div>

        {/* ══ MOBILE LAYOUT ══
            Cada item mostra: ícone + título truncado (inativo) ou completo + imagem (ativo).
            O item ativo expande "in-place" inserindo imagem + descrição logo abaixo do título,
            criando o fluxo em "S" que o usuário pediu. */}
        <div className="lg:hidden flex flex-col gap-2">
          {differentials.map((item, i) => {
            const isActive = activeIndex === i;
            return (
              <div key={i}>
                {/* ── Botão / linha do diferencial ── */}
                <button
                  onClick={() => setActiveIndex(isActive ? -1 : i)}
                  className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-300 flex items-start gap-3 ${
                    isActive
                      ? "bg-animalle-purple/5 border-animalle-purple/25 shadow-md"
                      : "bg-white/60 border-transparent hover:border-animalle-purple/12"
                  }`}
                >
                  {/* Ícone */}
                  <div
                    className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5 transition-all duration-300 ${
                      isActive
                        ? "bg-animalle-gold text-animalle-purple"
                        : "bg-animalle-purple/10 text-animalle-purple/40"
                    }`}
                  >
                    {isActive ? <CheckCircle2 size={18} /> : <ChevronRight size={16} />}
                  </div>

                  {/* Título — ativo: completo; inativo: 1 linha truncada */}
                  <p
                    className={`font-serif font-bold transition-colors duration-300 leading-snug ${
                      isActive
                        ? "text-animalle-purple text-base"
                        : "text-animalle-purple/50 text-sm truncate"
                    }`}
                  >
                    {item.title}
                  </p>
                </button>

                {/* ── Expansão: imagem + descrição (só quando ativo) ── */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mx-2 mb-3 mt-1">
                        {/* Imagem */}
                        <div className="w-full rounded-2xl overflow-hidden mb-3" style={{ height: "200px" }}>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        {/* Descrição */}
                        <p className="text-animalle-purple/70 font-sans text-sm leading-relaxed px-1">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* ══ DESKTOP LAYOUT (original) ══ */}
        <div className="hidden lg:flex flex-row gap-16 items-start">

          {/* Left: Interactive List */}
          <motion.div
            initial={{ opacity: 0, x: -50, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="w-1/2 flex flex-col gap-3"
          >
            {differentials.map((item, i) => {
              const isActive = activeIndex === i;
              return (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`text-left p-5 rounded-2xl border-2 transition-all duration-400 flex items-start gap-4 group ${
                    isActive
                      ? "bg-animalle-purple/5 border-animalle-purple/30 shadow-lg translate-x-2"
                      : "bg-transparent border-transparent hover:bg-animalle-purple/3 hover:border-animalle-purple/15"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5 transition-all duration-400 ${
                      isActive ? "bg-animalle-gold text-animalle-purple" : "bg-animalle-purple/10 text-animalle-purple/30"
                    }`}
                  >
                    {isActive ? <CheckCircle2 size={20} /> : <ChevronRight size={18} />}
                  </div>
                  <div className="min-w-0">
                    <h3
                      className={`font-serif text-lg font-bold transition-colors duration-400 mb-1 ${
                        isActive ? "text-animalle-purple" : "text-animalle-purple/50"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <AnimatePresence>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35 }}
                          className="text-animalle-purple/60 font-sans text-sm leading-relaxed overflow-hidden"
                        >
                          {item.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </button>
              );
            })}
          </motion.div>

          {/* Right: Fading image */}
          <motion.div
            initial={{ opacity: 0, x: 50, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="w-1/2 sticky top-36 self-start"
          >
            <div className="relative rounded-[3rem] overflow-hidden shadow-[0_30px_80px_rgba(77,41,122,0.2)]" style={{ height: "520px" }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={differentials[activeIndex]?.image}
                    alt={differentials[activeIndex]?.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-animalle-purple/60 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute top-6 right-6 z-10 bg-animalle-gold text-animalle-purple w-14 h-14 rounded-2xl flex flex-col items-center justify-center shadow-xl">
                <span className="font-serif font-black text-xl leading-none">{activeIndex + 1}</span>
                <span className="font-sans text-[0.5rem] font-bold uppercase tracking-wider">/{differentials.length}</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  className="absolute bottom-0 left-0 right-0 p-8 z-10"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                >
                  <h3 className="font-serif text-2xl font-bold text-white leading-snug">
                    {differentials[activeIndex]?.title}
                  </h3>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
