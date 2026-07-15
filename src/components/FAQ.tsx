"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Quais são os horários de atendimento do spa?",
    answer:
      "Atendemos de segunda a sábado, das 8h às 19h. Nas terças e quintas temos a promoção especial: agende um banho e ganhe a hidratação spa premium inclusa. Recomendamos o agendamento prévio para garantir seu horário.",
  },
  {
    question: "O dono pode acompanhar o banho do pet?",
    answer:
      "Entendemos que a separação pode ser difícil! Para o bem-estar do seu pet, realizamos o atendimento em ambiente fechado. Porém, você pode acompanhar a recepção e a entrega, e nossa equipe envia atualizações via WhatsApp durante o processo.",
  },
  {
    question: "É necessário ter vacinas em dia para o atendimento?",
    answer:
      "Sim! Para a segurança de todos os pets que frequentam a Animalle, exigimos a carteirinha de vacinação atualizada. As vacinas obrigatórias são: V8 ou V10, Antirrábica e, para cães, a Bordetella (tosse dos canis). Peçimos que traga a carteirinha no dia.",
  },
  {
    question: "Como funciona o Banho + Hidratação Spa das terças e quintas?",
    answer:
      "É simples! Agende qualquer serviço de banho em uma terça ou quinta e a hidratação profunda com máscara reconstrutora importada é incluída sem custo adicional. A oferta é válida mediante agendamento prévio e sujeita à disponibilidade.",
  },
  {
    question: "Quais raças e portes vocês atendem?",
    answer:
      "Atendemos cães e gatos de todos os portes — de chihuahuas a São Bernardos! Para pets de porte gigante (acima de 40kg), entre em contato antes para verificarmos disponibilidade e detalhes do atendimento.",
  },
  {
    question: "O que inclui a Higiene Premium?",
    answer:
      "O pacote de Higiene Premium inclui: escovação profilática dos dentes, limpeza e checagem dos ouvidos, corte e lixamento das unhas, higienização da região anal, e hidratação das patinhas com pomada nutritiva. Um cuidado completo de ponta a ponta.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-animalle-light py-28 relative overflow-hidden">

      {/* Decorative background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-animalle-gold/3 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="w-16 h-16 bg-animalle-purple/8 text-animalle-purple rounded-2xl flex items-center justify-center mx-auto mb-6 border border-animalle-purple/12">
            <HelpCircle size={30} strokeWidth={1.5} />
          </div>
          <span className="inline-block text-animalle-gold-dark font-sans text-xs font-bold uppercase tracking-[0.3em] mb-4 bg-animalle-gold/10 px-4 py-1.5 rounded-full border border-animalle-gold/20">
            Dúvidas Frequentes
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-animalle-purple font-black mb-4 leading-tight">
            Tudo o que você precisa{" "}
            <em className="not-italic text-animalle-gold-dark">saber</em>
          </h2>
          <p className="text-animalle-purple/60 font-sans text-lg font-light">
            Respondemos as dúvidas mais comuns para que você chegue tranquilo no dia.
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-3"
        >
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={i}
                className={`rounded-2xl border-2 overflow-hidden transition-all duration-400 ${
                  isOpen
                    ? "border-animalle-purple/25 shadow-[0_8px_30px_rgba(77,41,122,0.10)] bg-white"
                    : "border-animalle-purple/8 bg-white/60 hover:border-animalle-purple/18 hover:bg-white/80"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left gap-4"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-serif font-bold text-sm flex-shrink-0 transition-all duration-300 ${
                        isOpen
                          ? "bg-animalle-purple text-animalle-gold"
                          : "bg-animalle-purple/8 text-animalle-purple/40"
                      }`}
                    >
                      {i + 1}
                    </div>
                    <span
                      className={`font-serif text-base md:text-lg font-bold transition-colors duration-300 ${
                        isOpen ? "text-animalle-purple" : "text-animalle-purple/65"
                      }`}
                    >
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`flex-shrink-0 transition-transform duration-400 ${
                      isOpen ? "rotate-180 text-animalle-gold" : "text-animalle-purple/30"
                    }`}
                    size={22}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 pb-6 pt-0 ml-12">
                        <div className="border-t border-animalle-purple/8 pt-4">
                          <p className="font-sans text-animalle-purple/70 leading-relaxed text-sm md:text-base">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>

        {/* CTA below FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-14"
        >
          <p className="text-animalle-purple/50 font-sans text-sm mb-4">
            Não encontrou sua dúvida?
          </p>
          <a
            href="https://wa.me/5521974371386?text=Olá! Tenho uma dúvida sobre os serviços da Animalle Pet Boutique."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-animalle-purple text-white px-7 py-3.5 rounded-full font-bold text-sm font-sans uppercase tracking-widest hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(77,41,122,0.3)] transition-all duration-300"
          >
            Perguntar no WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}
