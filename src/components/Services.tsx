"use client";

import { motion } from "framer-motion";
import { Bath, Scissors, Droplets, Smile, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Banho Completo",
    tagline: "Ritual de Limpeza",
    description: "Shampoos premium importados, secagem silenciosa e escovação relaxante. Cuidado especial para peles sensíveis e pelagem delicada.",
    icon: Bath,
    color: "from-[#4D297A] to-[#6B3DAA]",
    accent: "#E5A93B",
    image: "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Tosa Estética",
    tagline: "Arte em Pelagem",
    description: "Cortes em tesoura ou máquina, desenhados para realçar a beleza natural da raça com acabamento de boutique impecável.",
    icon: Scissors,
    color: "from-[#3a1d60] to-[#4D297A]",
    accent: "#D4AF37",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Hidratação Spa",
    tagline: "Tratamento Profundo",
    description: "Máscaras reconstrutoras importadas que devolvem o brilho, a maciez e o volume perfeito. O tratamento que a pelagem merece.",
    icon: Droplets,
    color: "from-[#2d1050] to-[#4D297A]",
    accent: "#E5A93B",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Higiene Premium",
    tagline: "Saúde & Bem-Estar",
    description: "Escovação profilática, limpeza de ouvidos, corte de unhas e hidratação das patinhas. Cuidado completo de ponta a ponta.",
    icon: Smile,
    color: "from-[#4D297A] to-[#3a1d60]",
    accent: "#D4AF37",
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=800&auto=format&fit=crop",
  },
];

export function Services() {
  return (
    <section id="servicos" className="relative bg-animalle-light overflow-hidden">
      {/* Top wave (hero bleeds into this) */}
      <div className="h-28" /> {/* Space for pet image overflow */}

      {/* Decorative blobs */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-animalle-purple/4 rounded-full blur-[120px] translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-animalle-gold/8 rounded-full blur-[80px] -translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-28 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="inline-block text-animalle-gold-dark font-sans text-xs font-bold uppercase tracking-[0.3em] mb-4 bg-animalle-gold/10 px-4 py-1.5 rounded-full border border-animalle-gold/20">
              Centro Estético
            </span>
            <h2 className="font-serif text-4xl md:text-5xl xl:text-6xl text-animalle-purple font-black mb-6 leading-tight">
              A Experiência do{" "}
              <em className="not-italic text-animalle-gold-dark">Clubinho</em>
            </h2>
            <p className="text-animalle-purple/60 font-sans text-lg font-light leading-relaxed">
              Nossos serviços foram desenhados como verdadeiros rituais de bem-estar. Cada detalhe pensado para o conforto e a tranquilidade do seu pet.
            </p>
          </motion.div>
        </div>

        {/* 3D Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 60, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="card-3d group relative rounded-[2rem] overflow-hidden cursor-pointer"
              style={{ perspective: "800px" }}
            >
              {/* Card image background */}
              <div className="absolute inset-0 z-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${service.color} opacity-80`} />
              </div>

              {/* Card content */}
              <div className="relative z-10 p-7 flex flex-col" style={{ minHeight: "340px" }}>
                {/* Icon */}
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-auto border border-white/20 backdrop-blur-md bg-white/10 group-hover:scale-110 transition-transform duration-500"
                >
                  <service.icon className="text-white" size={24} strokeWidth={1.5} />
                </div>

                <div className="mt-auto pt-6">
                  <span
                    className="text-[0.65rem] font-sans font-bold uppercase tracking-[0.25em] mb-2 block"
                    style={{ color: service.accent }}
                  >
                    {service.tagline}
                  </span>
                  <h3 className="font-serif text-2xl font-black text-white mb-3 leading-tight">
                    {service.title}
                  </h3>
                  <p className="font-sans text-white/70 text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <a
                    href="#agendamento"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/80 hover:text-white group/btn transition-colors"
                  >
                    Agendar
                    <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom wave divider */}
      <div className="wave-divider">
        <svg viewBox="0 0 1440 90" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0,0 C480,90 960,0 1440,60 L1440,90 L0,90 Z" fill="#4D297A" />
        </svg>
      </div>
    </section>
  );
}
