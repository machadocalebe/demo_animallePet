import { MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer id="contato" className="bg-animalle-purple text-white pt-24 pb-12 rounded-t-[3rem] mt-10 border-t-8 border-animalle-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid md:grid-cols-3 gap-16 md:gap-8 mb-16 text-center md:text-left">
          
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex flex-col mb-6">
              <span className="font-serif text-4xl font-black text-animalle-gold leading-none tracking-tight">Animalle</span>
              <span className="font-sans text-[0.65rem] tracking-[0.3em] uppercase text-white/70 font-medium mt-1 ml-1">Pet Boutique</span>
            </div>
            <p className="text-white/60 font-sans text-sm font-light leading-relaxed max-w-xs">
              Muito mais que um banho. Um dia de spa e bem-estar para o seu melhor amigo, com a exclusividade que ele merece.
            </p>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-serif text-xl font-bold mb-6 text-animalle-gold">Fale Conosco</h4>
            <ul className="space-y-4 font-sans font-light text-sm text-white/70">
              <li className="flex items-center gap-3 justify-center md:justify-start">
                <Phone size={18} className="text-animalle-gold" />
                (21) 99999-9999
              </li>
              <li className="flex items-center gap-3 justify-center md:justify-start">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-animalle-gold"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                @animallepetboutique
              </li>
            </ul>
          </div>

          {/* Address */}
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-serif text-xl font-bold mb-6 text-animalle-gold">Onde Estamos</h4>
            <ul className="space-y-4 font-sans font-light text-sm text-white/70">
              <li className="flex items-start gap-3 justify-center md:justify-start max-w-xs">
                <MapPin size={22} className="text-animalle-gold flex-shrink-0" />
                <span>Rua da Boutique, 123 - Jardins, São Paulo - SP. CEP 01400-000</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center">
          <p className="text-white/40 text-xs font-sans tracking-wide">
            © {new Date().getFullYear()} Animalle Pet Boutique. Todos os direitos reservados.
          </p>
          <p className="text-animalle-gold font-serif italic text-lg tracking-wide">
            Clubinho Animalle
          </p>
        </div>

      </div>
    </footer>
  );
}
