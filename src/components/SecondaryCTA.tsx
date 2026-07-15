"use client";

import { motion } from "framer-motion";
import { MessageCircle, Star } from "lucide-react";

const WHATSAPP_NUMBER = "5521974371386";

export function SecondaryCTA() {
  const message = encodeURIComponent(
    "Olá! Fiquei com uma dúvida sobre os tratamentos da Animalle Pet Boutique. Poderiam me ajudar? 🐾"
  );

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-animalle-purple/3 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-animalle-gold/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="bg-gradient-to-br from-animalle-purple via-[#3a1d60] to-[#2d1050] rounded-[3rem] p-12 md:p-16 shadow-[0_30px_80px_rgba(77,41,122,0.25)] border border-animalle-gold/15 relative overflow-hidden"
        >
          {/* Gold orb top right */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-animalle-gold/8 rounded-full blur-[80px] translate-x-1/2 -translate-y-1/2" />

          {/* Stars */}
          <div className="flex justify-center gap-1.5 mb-6">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="text-animalle-gold"
                size={20}
                fill="currentColor"
              />
            ))}
          </div>

          <h2 className="font-serif text-3xl md:text-4xl xl:text-5xl font-black text-white leading-tight mb-6 max-w-2xl mx-auto">
            Ficou com alguma dúvida sobre nossos tratamentos?
          </h2>

          <p className="font-sans text-white/65 text-lg font-light mb-10 max-w-xl mx-auto leading-relaxed">
            Fale diretamente com nossas <strong className="text-animalle-gold font-semibold">especialistas em estética animal</strong> — tiramos todas as suas dúvidas e, se precisar, encaixamos um horário de emergência para o seu pet.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white px-10 py-4.5 rounded-full font-black font-sans uppercase tracking-widest text-sm shadow-[0_8px_30px_rgba(37,211,102,0.4)] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(37,211,102,0.55)] transition-all duration-300"
            >
              <MessageCircle size={22} />
              Falar com Especialista
            </a>
            <a
              href="#agendamento"
              className="inline-flex items-center justify-center gap-3 bg-animalle-gold text-animalle-purple px-10 py-4.5 rounded-full font-black font-sans uppercase tracking-widest text-sm shadow-[0_8px_30px_rgba(229,169,59,0.35)] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(229,169,59,0.55)] transition-all duration-300"
            >
              Agendar Agora
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
