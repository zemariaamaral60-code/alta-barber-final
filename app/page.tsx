"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import BookingModal from "@/components/BookingModal";

// ─── DATA ────────────────────────────────────────────────────────────────────

const BARBERS = [
  { id: 'joao_cheira', name: 'João Cheira' },
  { id: 'davi_martins', name: 'Davi Martins' },
  { id: 'vitor_santos', name: 'Vítor Santos' },
  { id: 'joao_vitor', name: 'João Vítor' },
  { id: 'davi_garcia', name: 'Davi Garcia' },
  { id: 'david_matos', name: 'David Matos' },
];

const SERVICES = [
  // CABELO
  { id: "corte-premium", name: "Corte Premium | Premium Haircut", duration: 40, price: "€17.00" },
  { id: "corte-1-pente", name: "Corte 1 Pente | One Grade all Over", duration: 40, price: "€14.00" },
  { id: "corte-crianca", name: "Corte de Criança (até 12 anos)", duration: 30, price: "€15.00" },
  
  // BARBA
  { id: "barba-premium", name: "Barba Premium | Premium Beard", duration: 30, price: "€10.00" },
  
  // COMBINAÇÕES
  { id: "combo-premium", name: "Corte e Barba Premium", duration: 60, price: "€24.00" },
  { id: "combo-completo", name: "Corte + Barba + Sobrancelha", duration: 70, price: "€30.00" },
  { id: "corte-sobrancelha", name: "Corte Premium + Sobrancelha", duration: 60, price: "€22.00" },
  { id: "1pente-barba", name: "1 Pente + Barba Premium", duration: 60, price: "€22.00" },
  
  // EXTRAS
  { id: "extra-sobrancelha", name: "Sobrancelha | Eyebrow", duration: 15, price: "€6.00" },
  { id: "extra-pigmentacao", name: "Pigmentação | Pigmentation", duration: 50, price: "€20.00" },
  { id: "extra-madeixas", name: "Madeixas | Highlights", duration: 105, price: "€40.00 - €90.00" },
  { id: "extra-platinado", name: "Platinado | Platinium", duration: 120, price: "€50.00 - €100.00" },
];

const GALLERY_ITEMS = [
  { id: 1, label: "O Corte", image: "/espaco/corte_cabelo.jpg" },
  { id: 2, label: "A Fachada", image: "/espaco/fachada.jpg" },
  { id: 3, label: "A Cadeira", image: "/espaco/cadeira.jpg" },
  { id: 4, label: "O Sofá", image: "/espaco/sofa.jpg" },
  { id: 5, label: "Decoração", image: "/espaco/planta.jpg" },
  { id: 6, label: "Detalhes", image: "/espaco/cheira.jpg" },
];


// ─── GRAIN OVERLAY ────────────────────────────────────────────────────────────

function GrainOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[999] opacity-[0.025]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        backgroundSize: "128px 128px",
      }}
    />
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────

function Navbar({ onBook }: { onBook: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/90 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
       {/* Logo */}
        <a href="#" className="flex items-center group">
          <Image
            src="/logo/logo.jpg" // CAMINHO CORRIGIDO: pasta/ficheiro
            alt="ALTA BARBERSTUDIO"
            width={120}
            height={48}
            className="h-10 w-auto object-contain transition-opacity duration-300 group-hover:opacity-70"
            priority
            unoptimized // Adicionado para evitar erros de cache durante o desenvolvimento
          />
        </a>
        {/* Nav links – desktop */}
        <ul className="hidden md:flex items-center gap-10">
          {["Serviços", "Equipa", "Espaço", "Contactos"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="text-white/50 text-xs tracking-[0.2em] uppercase font-light hover:text-white transition-colors duration-300"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <button
          onClick={onBook}
          className="relative overflow-hidden group px-6 py-2.5 border border-white/30 text-white text-xs tracking-[0.2em] uppercase font-light transition-all duration-500 hover:border-white/80"
        >
          <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
            Agendar
          </span>
          <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
        </button>
      </nav>
    </header>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function HeroSection({ onBook }: { onBook: () => void }) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Linhas Geométricas Decorativas (Os riscos que faltavam) */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-0 right-0 h-px bg-white/20" />
        <div className="absolute top-3/4 left-0 right-0 h-px bg-white/20" />
        <div className="absolute left-1/4 top-0 bottom-0 w-px bg-white/20" />
        <div className="absolute left-3/4 top-0 bottom-0 w-px bg-white/20" />
      </div>

      {/* Brilho Radial (O efeito mais clarinho no centro) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.05)_0%,_transparent_70%)]" />

      {/* Conteúdo Central */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
        
        {/* Localização com linhas laterais */}
        <div className="flex items-center gap-4 mb-12 animate-fade-in">
          <div className="w-12 h-px bg-white/20" />
          <span className="text-white/40 text-[10px] tracking-[0.4em] uppercase font-light">
            Lumiar · Lisboa
          </span>
          <div className="w-12 h-px bg-white/20" />
        </div>

        {/* Título Principal (ALTA em cima, BARBERSTUDIO em baixo) */}
        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-light text-white leading-[0.85] tracking-tight mb-8 animate-fade-in-delay-1">
          ALTA
          <br />
          <span className="italic text-white/50 font-serif">BARBERSTUDIO.</span>
        </h1>

        <p className="text-white/30 text-sm md:text-base tracking-[0.1em] font-light max-w-md mb-14 animate-fade-in-delay-2">
          Uma experiência de barbearia premium, onde a precisão encontra o ritual.
        </p>

        {/* Botões */}
        <div className="flex flex-col sm:flex-row items-center gap-6 animate-fade-in-delay-3">
          <button
            onClick={onBook}
            className="group relative px-12 py-5 bg-white text-black text-[10px] tracking-[0.3em] uppercase font-bold overflow-hidden transition-all duration-500 hover:scale-[1.05]"
          >
            <span className="relative z-10 group-hover:text-white transition-colors duration-500">
              Agendar Marcação
            </span>
            <div className="absolute inset-0 bg-black translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
          </button>

          <a
            href="#servicos"
            className="text-white/30 text-[10px] tracking-[0.2em] uppercase font-light hover:text-white transition-colors duration-300 flex items-center gap-2"
          >
            Ver Serviços <span className="text-lg">↓</span>
          </a>
        </div>
      </div>

      {/* Indicador de Scroll no fundo */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-px h-12 bg-gradient-to-b from-white/20 to-transparent" />
    </section>
  );
}
// ─── GALLERY ──────────────────────────────────────────────────────────────────

function GallerySection() {
  return (
    <section id="espaço" className="py-28 px-6 lg:px-12 max-w-7xl mx-auto">
      {/* Header do Espaço */}
      <div className="flex items-end justify-between mb-16">
        <div>
          <span className="text-white/30 text-[10px] tracking-[0.4em] uppercase">
            02 / O Espaço
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-light text-white mt-3 uppercase tracking-tight">
            O Nosso Estúdio
          </h2>
        </div>
        <div className="hidden md:block w-32 h-px bg-white/10" />
      </div>

      {/* Grelha de Imagens Limpa */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {GALLERY_ITEMS.map((item: any) => (
          <div
            key={item.id}
            className="group relative overflow-hidden bg-zinc-900 border border-white/5 cursor-default aspect-square"
          >
            {/* A Foto Real com zoom no hover */}
            <Image
              src={item.image}
              alt="Galeria Alta Barberstudio"
              fill
              className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
            />
            
            {/* Overlay subtil que escurece apenas um pouco ao passar o rato */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
          </div>
        ))}
      </div>
    </section>
  );
}
// ─── TEAM ─────────────────────────────────────────────────────────────────────

function TeamSection({ onBook }: { onBook: () => void }) {
  return (
    <section id="equipa" className="py-28 border-t border-white/5">
      <div className="px-6 lg:px-12 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <span className="text-white/30 text-[10px] tracking-[0.4em] uppercase">
            03 / Equipa
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-light text-white mt-3">
            Os Nossos Profissionais
          </h2>
          <p className="text-white/30 text-sm font-light mt-3 max-w-md">
            Cada barbeiro é um artesão — mestres do seu ofício com anos de experiência.
          </p>
        </div>

     {/* Barber cards - Fotos Reais */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/5">
          {BARBERS.map((barber) => (
            <div
              key={barber.id}
              className="group relative bg-[#0a0a0a] overflow-hidden cursor-pointer aspect-[3/4]"
            >
              {/* Foto do Barbeiro */}
              <Image
                src={`/team/${barber.id}.jpg`}
                alt={barber.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay Escuro (para o nome ficar legível) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              
              {/* Este div abaixo é o que já tinhas para o nome, mantém-se igual */}

              {/* Info */}
              <div className="p-4 border-t border-white/5">
                <p className="text-white/80 text-xs tracking-[0.1em] font-light leading-tight">
                  {barber.name}
                </p>
                <p className="text-white/25 text-[10px] tracking-[0.15em] uppercase mt-0.5">
                  Barbeiro
                </p>
                {/* Info do Barbeiro */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
                <p className="text-white text-xs tracking-[0.1em] font-light leading-tight">
                  {barber.name}
                </p>
                <p className="text-white/40 text-[9px] tracking-[0.15em] uppercase mt-1">
                  Barbeiro
                </p>
              </div>

              {/* Botão de Agendar (Aparece no hover) */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-sm">
                <span className="text-white text-[10px] tracking-[0.3em] uppercase border border-white/40 px-4 py-2">
                  Agendar
                </span>
              </div>
              </div>

              {/* Hover CTA */}
              <button
                onClick={onBook}
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/60 backdrop-blur-sm"
              >
                <span className="text-white text-[10px] tracking-[0.3em] uppercase border border-white/40 px-4 py-2">
                  Agendar
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SERVICES ─────────────────────────────────────────────────────────────────

function ServicesSection({ onBook }: { onBook: () => void }) {
  return (
    <section id="servicos" className="py-28 border-t border-white/5">
      <div className="px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-20 items-start">
          {/* Left: header */}
          <div className="md:sticky md:top-32">
            <span className="text-white/30 text-[10px] tracking-[0.4em] uppercase">
              04 / Serviços
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-light text-white mt-3 mb-6">
              Serviços &<br />
              <span className="italic text-white/50">Preçário</span>
            </h2>
            <p className="text-white/30 text-sm font-light leading-relaxed mb-10">
              Da navalha ao acabamento perfeito — cada serviço é executado com rigor e atenção ao detalhe.
            </p>
            <button
              onClick={onBook}
              className="group relative inline-flex items-center gap-3 px-8 py-3.5 border border-white/20 text-white text-xs tracking-[0.2em] uppercase font-light overflow-hidden hover:border-white/60 transition-colors duration-300"
            >
              <span className="relative z-10">Agendar Agora</span>
              <span className="relative z-10 group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
          </div>

          {/* Right: service list */}
          <div>
            <ul className="divide-y divide-white/5">
              {SERVICES.map((service, i) => (
                <li
                  key={service.id}
                  className="group flex items-center justify-between py-6 hover:pl-2 transition-all duration-300"
                >
                  <div className="flex items-center gap-5">
                    <span className="text-white/15 text-[10px] font-mono">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-white/80 text-sm tracking-[0.05em] font-light group-hover:text-white transition-colors duration-300">
                        {service.name}
                      </p>
                      <p className="text-white/25 text-[11px] tracking-[0.1em] mt-0.5">
                        {service.duration} min
                      </p>
                    </div>
                  </div>
                  <span className="font-display text-2xl font-light text-white/50 group-hover:text-white/80 transition-colors duration-300">
                    {service.price}
                  </span>
                </li>
              ))}
            </ul>

            <p className="text-white/20 text-[11px] tracking-[0.1em] mt-8 border-t border-white/5 pt-6">
              * Preços sujeitos a alteração. Consulte a equipa para serviços personalizados.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer({ onBook }: { onBook: () => void }) {
  return (
    <footer id="contactos" className="border-t border-white/5 mt-0">
      {/* Large CTA strip */}
      <div className="bg-white/[0.02] py-20 text-center border-b border-white/5">
        <p className="text-white/30 text-[11px] tracking-[0.4em] uppercase mb-4">
          Pronto para a experiência?
        </p>
        <h2 className="font-display text-4xl md:text-6xl font-light text-white mb-8">
          Reserve o seu momento.
        </h2>
        <button
          onClick={onBook}
          className="group px-12 py-4 bg-white text-black text-xs tracking-[0.3em] uppercase font-medium overflow-hidden relative hover:scale-[1.02] transition-transform duration-300"
        >
          Agendar Marcação
        </button>
      </div>

      {/* Footer content */}
      <div className="px-6 lg:px-12 max-w-7xl mx-auto py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Logo & brand */}
          <div className="md:col-span-1">
            <Image
              src="/logo.jpg"
              alt="ALTA BARBERSTUDIO"
              width={120}
              height={48}
              className="h-10 w-auto object-contain mb-4 opacity-70"
            />
            
          </div>

          {/* Moradas */}
          <div>
            <p className="text-white/60 text-[10px] tracking-[0.3em] uppercase mb-4">
              Unidades
            </p>
            <div className="space-y-4">
              <div>
                <p className="text-white/80 text-xs font-light">Lumiar</p>
                <p className="text-white/30 text-xs font-light leading-relaxed mt-1">
                  Rua José Vilhena, 2B<br />
                  Lisboa
                </p>
              </div>
              <div>
                <p className="text-white/40 text-xs font-light flex items-center gap-2">
                  Laranjeiras
                  <span className="text-[9px] tracking-[0.15em] uppercase bg-white/10 text-white/30 px-2 py-0.5">
                    Em breve
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Horário */}
          <div>
            <p className="text-white/60 text-[10px] tracking-[0.3em] uppercase mb-4">
              Horário
            </p>
            <div className="space-y-2">
              {[
                { days: "Segunda – Sexta", hours: "09:00 – 20:00" },
                { days: "Sábado", hours: "09:00 – 19:00" },
                { days: "Domingo", hours: "Encerrado" },
              ].map((h) => (
                <div key={h.days} className="flex justify-between gap-4">
                  <span className="text-white/30 text-xs font-light">{h.days}</span>
                  <span className="text-white/50 text-xs font-light whitespace-nowrap">{h.hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="text-white/60 text-[10px] tracking-[0.3em] uppercase mb-4">
              Redes Sociais
            </p>
            <div className="space-y-2">
              {[
                { name: "Instagram", href: "https://www.instagram.com/alta.barberstudio/" },
                { name: "Google Maps", href: "https://www.google.com/maps/place/Alta+Barberstudio+Lumiar/@38.7757631,-9.1611448,921m/data=!3m2!1e3!4b1!4m6!3m5!1s0xd193392997d69b5:0xf126223f2bf4001c!8m2!3d38.7757631!4d-9.1585699!16s%2Fg%2F11m604v446?entry=ttu&g_ep=EgoyMDI2MDMxOC4xIKXMDSoASAFQAw%3D%3D" },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-white/30 text-xs font-light hover:text-white/70 transition-colors duration-300 hover:pl-1 transition-[padding,color]"
                >
                  {link.name} →
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-[11px] tracking-[0.1em]">
            © {new Date().getFullYear()} ALTA BARBERSTUDIO Todos os direitos reservados.
          </p>
          <p className="text-white/15 text-[11px] tracking-[0.1em]">
            Lumiar · Lisboa · Portugal
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── ROOT PAGE ────────────────────────────────────────────────────────────────

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main className="bg-[#0a0a0a] min-h-screen">
      <GrainOverlay />
      <Navbar onBook={() => setModalOpen(true)} />
      <HeroSection onBook={() => setModalOpen(true)} />
      <GallerySection />
      <TeamSection onBook={() => setModalOpen(true)} />
      <ServicesSection onBook={() => setModalOpen(true)} />
      <Footer onBook={() => setModalOpen(true)} />

      <BookingModal 
        open={modalOpen} // TEM de ser 'open', não 'isOpen'
        onClose={() => setModalOpen(false)}
        barbers={BARBERS}
        services={SERVICES} 
      />
    </main>
  );
}
