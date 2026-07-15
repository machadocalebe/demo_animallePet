"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Calendar, MessageCircle, PawPrint, Check, Sparkles } from "lucide-react";

const WHATSAPP_NUMBER = "5521974371386";

const petTypes = ["🐕 Cachorro", "🐈 Gato"];
const petSizes = [
  { label: "P", desc: "Até 10kg" },
  { label: "M", desc: "10 a 25kg" },
  { label: "G", desc: "Acima de 25kg" },
];
const services = [
  { label: "Banho Completo", icon: "🛁" },
  { label: "Tosa Estética", icon: "✂️" },
  { label: "Hidratação Spa", icon: "💧" },
  { label: "Banho + Tosa", icon: "✨" },
  { label: "Higiene Premium", icon: "💎" },
];

export function BookingSimulation() {
  const [petType, setPetType] = useState<string | null>(null);
  const [petSize, setPetSize] = useState<string | null>(null);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [sent, setSent] = useState(false);
  const [minDate, setMinDate] = useState<string>("");

  const isReady = petType && petSize && selectedService && selectedDate;

  // Set today on client side only to avoid SSR hydration mismatch
  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  // Format date to BR format
  const formatDateBR = (dateStr: string) => {
    if (!dateStr) return "";
    const [y, m, d] = dateStr.split("-");
    return `${d}/${m}/${y}`;
  };

  const handleWhatsApp = () => {
    if (!isReady) return;
    const cleanPetType = petType.replace(/^[^ ]+ /, ""); // remove emoji
    const message = encodeURIComponent(
      `Olá! Gostaria de agendar um *${selectedService}* para o meu *${cleanPetType}* de porte *${petSize}* no dia *${formatDateBR(selectedDate)}*. Podem me confirmar a disponibilidade? 🐾`
    );
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const stepVariants = {
    hidden: { opacity: 0.35, pointerEvents: "none" as const },
    visible: { opacity: 1, pointerEvents: "auto" as const },
  };

  return (
    <section
      id="agendamento"
      className="py-24 bg-white relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-animalle-gold/4 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-animalle-purple/4 rounded-full blur-[100px] -translate-x-1/4 translate-y-1/4" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="bg-animalle-purple rounded-[3rem] p-8 md:p-14 shadow-[0_30px_80px_rgba(77,41,122,0.25)] relative overflow-hidden"
        >
          {/* Decorative paw */}
          <div className="absolute top-0 right-0 opacity-5 pointer-events-none translate-x-1/4 -translate-y-1/4">
            <PawPrint size={280} />
          </div>
          <div className="absolute bottom-0 left-0 opacity-5 pointer-events-none -translate-x-1/4 translate-y-1/4">
            <PawPrint size={200} />
          </div>

          {/* Header */}
          <div className="text-center mb-12 relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-animalle-gold/40 bg-animalle-gold/10 mb-6">
              <Sparkles className="text-animalle-gold" size={14} />
              <span className="text-animalle-gold text-xs font-bold uppercase tracking-[0.2em]">Simulador Smart</span>
            </div>
            <h2 className="font-serif text-3xl md:text-5xl font-black mb-4 text-animalle-gold">
              Simule seu Agendamento
            </h2>
            <p className="font-sans text-white/70 font-light max-w-xl mx-auto">
              Personalize o atendimento em poucos cliques — ao finalizar, abriremos o WhatsApp com a mensagem já pronta para você.
            </p>
          </div>

          {/* Form */}
          <div className="relative z-10 space-y-10">

            {/* Step 1: Pet Type */}
            <div>
              <h3 className="font-serif text-lg mb-4 text-white/90 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-animalle-gold/20 border border-animalle-gold/30 flex items-center justify-center text-animalle-gold font-bold text-sm">1</span>
                Quem é o nosso convidado?
              </h3>
              <div className="flex gap-3">
                {petTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setPetType(type)}
                    className={`flex-1 py-4 rounded-2xl border-2 transition-all duration-300 font-sans font-bold text-sm ${
                      petType === type
                        ? "bg-animalle-gold border-animalle-gold text-animalle-purple shadow-[0_0_20px_rgba(229,169,59,0.5)]"
                        : "bg-white/5 border-white/15 text-white/70 hover:bg-white/10 hover:border-white/35"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Size */}
            <motion.div
              initial={false}
              animate={petType ? "visible" : "hidden"}
              variants={stepVariants}
              transition={{ duration: 0.3 }}
            >
              <h3 className="font-serif text-lg mb-4 text-white/90 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-animalle-gold/20 border border-animalle-gold/30 flex items-center justify-center text-animalle-gold font-bold text-sm">2</span>
                Qual o porte?
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {petSizes.map((size) => (
                  <button
                    key={size.label}
                    type="button"
                    onClick={() => setPetSize(size.label)}
                    className={`py-4 rounded-2xl border-2 transition-all duration-300 text-center ${
                      petSize === size.label
                        ? "bg-animalle-gold border-animalle-gold text-animalle-purple shadow-[0_0_20px_rgba(229,169,59,0.5)]"
                        : "bg-white/5 border-white/15 text-white/70 hover:bg-white/10 hover:border-white/35"
                    }`}
                  >
                    <p className="font-serif font-black text-2xl leading-none">{size.label}</p>
                    <p className="font-sans text-[0.65rem] mt-1 opacity-70">{size.desc}</p>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Step 3: Service */}
            <motion.div
              initial={false}
              animate={petSize ? "visible" : "hidden"}
              variants={stepVariants}
              transition={{ duration: 0.3 }}
            >
              <h3 className="font-serif text-lg mb-4 text-white/90 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-animalle-gold/20 border border-animalle-gold/30 flex items-center justify-center text-animalle-gold font-bold text-sm">3</span>
                Qual serviço deseja?
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                {services.map((svc) => (
                  <button
                    key={svc.label}
                    type="button"
                    onClick={() => setSelectedService(svc.label)}
                    className={`py-4 px-2 rounded-2xl border-2 transition-all duration-300 font-sans text-center ${
                      selectedService === svc.label
                        ? "bg-animalle-gold border-animalle-gold text-animalle-purple shadow-[0_0_20px_rgba(229,169,59,0.5)]"
                        : "bg-white/5 border-white/15 text-white/70 hover:bg-white/10 hover:border-white/35"
                    }`}
                  >
                    <p className="text-2xl mb-1">{svc.icon}</p>
                    <p className="text-xs font-bold uppercase tracking-wide leading-tight">{svc.label}</p>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Step 4: Date */}
            <motion.div
              initial={false}
              animate={selectedService ? "visible" : "hidden"}
              variants={stepVariants}
              transition={{ duration: 0.3 }}
            >
              <h3 className="font-serif text-lg mb-4 text-white/90 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-animalle-gold/20 border border-animalle-gold/30 flex items-center justify-center text-animalle-gold font-bold text-sm">4</span>
                Qual o dia preferido?
              </h3>
              <div className="relative">
                <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" size={20} />
                <input
                  type="date"
                  value={selectedDate}
                  min={minDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-white/8 border-2 border-white/15 rounded-2xl py-4 pl-14 pr-5 text-white font-sans font-medium text-sm focus:outline-none focus:border-animalle-gold/60 focus:bg-white/12 transition-all duration-300 [color-scheme:dark]"
                />
              </div>
            </motion.div>

            {/* Message preview */}
            <AnimatePresence>
              {isReady && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -10 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.4 }}
                  className="bg-white/8 border border-white/15 rounded-2xl p-5 overflow-hidden"
                >
                  <p className="text-white/50 text-xs font-bold uppercase tracking-widest mb-2 font-sans">
                    Preview da mensagem
                  </p>
                  <p className="text-white/85 font-sans text-sm leading-relaxed">
                    Olá! Gostaria de agendar um{" "}
                    <strong className="text-animalle-gold">{selectedService}</strong> para o meu{" "}
                    <strong className="text-animalle-gold">
                      {petType?.replace(/^[^ ]+ /, "")} porte {petSize}
                    </strong>{" "}
                    no dia{" "}
                    <strong className="text-animalle-gold">{formatDateBR(selectedDate)}</strong>. 🐾
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* WhatsApp CTA */}
            <motion.div
              initial={false}
              animate={{ opacity: isReady ? 1 : 0.45 }}
              transition={{ duration: 0.3 }}
            >
              <button
                type="button"
                disabled={!isReady}
                onClick={handleWhatsApp}
                className="w-full py-5 rounded-2xl font-black font-sans uppercase tracking-widest text-sm transition-all duration-300 flex items-center justify-center gap-3 disabled:cursor-not-allowed relative overflow-hidden group"
                style={{
                  background: isReady ? "#25D366" : "rgba(255,255,255,0.1)",
                  color: isReady ? "white" : "rgba(255,255,255,0.4)",
                  boxShadow: isReady ? "0 0 30px rgba(37,211,102,0.4)" : "none",
                }}
              >
                <AnimatePresence mode="wait">
                  {sent ? (
                    <motion.span
                      key="sent"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="flex items-center gap-2"
                    >
                      <Check size={22} /> Abrindo WhatsApp...
                    </motion.span>
                  ) : (
                    <motion.span
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      <MessageCircle size={22} />
                      Agendar via WhatsApp
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
