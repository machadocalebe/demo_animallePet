"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Diamond } from "lucide-react";
import { useState, useEffect, useCallback } from "react";

// Offset total do topo: promo ribbon (40px) + navbar (80px) = 120px
const HEADER_OFFSET = 120;

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Smooth scroll handler — evita o jump brusco do comportamento padrão
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      if (!href.startsWith("#")) return;
      e.preventDefault();

      const targetId = href.slice(1);

      const doScroll = () => {
        const el = document.getElementById(targetId);
        if (el) {
          const elTop = el.getBoundingClientRect().top + window.scrollY;
          window.scrollTo({ top: elTop - HEADER_OFFSET, behavior: "smooth" });
        }
      };

      if (isMenuOpen) {
        // Fecha o menu PRIMEIRO; após a animação de saída (350ms), faz o scroll
        setIsMenuOpen(false);
        setTimeout(doScroll, 380);
      } else {
        doScroll();
      }
    },
    [isMenuOpen]
  );

  const links = [
    { label: "O Clubinho", href: "#servicos" },
    { label: "Ambientes", href: "#galeria" },
    { label: "Por Que Nós", href: "#branding" },
    { label: "Agendamento", href: "#agendamento" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <>
      {/* Promo Ribbon */}
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-[60] bg-animalle-purple text-white text-center py-2.5 px-4"
      >
        <p className="text-xs sm:text-sm font-sans font-medium tracking-wider">
          <Diamond className="inline w-3.5 h-3.5 text-animalle-gold mr-1.5 mb-0.5" />
          <span className="text-animalle-gold font-bold">Terças e Quintas:</span>
          {" "}Agende um Banho e Ganhe Hidratação Spa Premium
          <Diamond className="inline w-3.5 h-3.5 text-animalle-gold ml-1.5 mb-0.5" />
        </p>
      </motion.div>

      {/* Main Header */}
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(77,41,122,0.12)] border-b border-animalle-purple/8"
            : "bg-white/70 backdrop-blur-md"
        }`}
        style={{ top: "40px" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

          {/* Logo */}
          <motion.a
            href="#"
            onClick={(e) => handleNavClick(e as any, "#")}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 group"
          >
            <div className="w-11 h-11 bg-animalle-purple rounded-xl flex items-center justify-center text-animalle-gold border border-animalle-gold/30 group-hover:scale-105 transition-transform duration-300">
              <span className="font-serif font-bold text-xl">A</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xl font-black text-animalle-purple tracking-tight">Animalle</span>
              <span className="font-sans text-[0.6rem] tracking-[0.22em] uppercase text-animalle-gold-dark font-semibold mt-0.5">Pet Boutique</span>
            </div>
          </motion.a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 + 0.1 }}
                className="relative text-xs font-semibold text-animalle-purple/70 hover:text-animalle-purple transition-colors tracking-widest uppercase group cursor-pointer"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-animalle-gold group-hover:w-full transition-all duration-300 rounded-full" />
              </motion.a>
            ))}
          </nav>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="hidden md:block"
          >
            <a
              href="#agendamento"
              onClick={(e) => handleNavClick(e, "#agendamento")}
              className="bg-animalle-gold text-animalle-purple px-7 py-3 rounded-full font-bold text-xs shadow-[0_4px_20px_rgba(229,169,59,0.35)] hover:shadow-[0_6px_28px_rgba(229,169,59,0.55)] hover:-translate-y-0.5 transition-all uppercase tracking-widest border border-animalle-gold-dark/20 cursor-pointer"
            >
              Reservar Horário
            </a>
          </motion.div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-animalle-purple p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden bg-white/98 border-b border-animalle-purple/10 px-6 py-8 flex flex-col gap-5 overflow-hidden"
            >
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-animalle-purple/80 font-sans text-sm font-semibold uppercase tracking-widest border-b border-gray-100 pb-4 hover:text-animalle-gold transition-colors cursor-pointer"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#agendamento"
                onClick={(e) => handleNavClick(e, "#agendamento")}
                className="bg-animalle-gold text-animalle-purple px-6 py-4 rounded-full font-bold text-center mt-2 uppercase tracking-widest text-sm shadow-lg cursor-pointer"
              >
                Reservar Horário
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
