"use client";

import { motion } from "framer-motion";
import { Bath, Scissors, Droplets, Smile } from "lucide-react";

const services = [
  {
    title: "Banho Completo",
    description: "Uso de shampoos premium, secagem silenciosa e escovação relaxante. Cuidado especial para peles sensíveis.",
    icon: Bath,
  },
  {
    title: "Tosa Estética",
    description: "Cortes em tesoura ou máquina, desenhados para realçar a beleza natural da raça com acabamento impecável.",
    icon: Scissors,
  },
  {
    title: "Hidratação Profunda",
    description: "Máscaras reconstrutoras importadas que devolvem o brilho, a maciez e o volume perfeito à pelagem.",
    icon: Droplets,
  },
  {
    title: "Higiene Dental",
    description: "Escovação profilática com pastas específicas, prevenindo o tártaro e mantendo o hálito sempre fresco.",
    icon: Smile,
  }
];

export function Clubinho() {
  return (
    <section id="clubinho" className="py-32 bg-animalle-light relative overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-animalle-purple/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-animalle-gold/10 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/3 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl md:text-5xl text-animalle-purple font-bold mb-6"
          >
            A Experiência do Clubinho
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-animalle-purple/70 font-sans text-lg font-light"
          >
            Nossos serviços estéticos foram desenhados como verdadeiros rituais de bem-estar. Cada detalhe é pensado para o conforto e a tranquilidade do seu pet.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: 0.1 * idx, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white/40 backdrop-blur-xl border border-animalle-gold/30 rounded-3xl p-8 hover:bg-white/60 hover:shadow-[0_8px_30px_rgba(77,41,122,0.1)] transition-all duration-500 group flex flex-col h-full"
            >
              <div className="w-14 h-14 rounded-2xl bg-animalle-purple/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 border border-animalle-purple/10">
                <service.icon className="text-animalle-gold-dark" size={26} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl font-bold text-animalle-purple mb-4">
                {service.title}
              </h3>
              <p className="font-sans text-animalle-purple/70 font-light text-sm leading-relaxed flex-grow">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
