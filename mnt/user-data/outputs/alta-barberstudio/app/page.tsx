"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import BookingModal from "@/components/BookingModal";

// ─── Data ────────────────────────────────────────────────────────────────────

const BARBERS = [
  { id: "joao-cabral",    name: "João Cabral",    role: "Master Barber",       initials: "JC" },
  { id: "joao-cheira",    name: "João Cheira",    role: "Fade Specialist",     initials: "JC" },
  { id: "vitor-santos",   name: "Vitor Santos",   role: "Navalha & Barba",     initials: "VS" },
  { id: "antonio-garcia", name: "António Garcia", role: "Cortes Modernos",     initials: "AG" },
  { id: "david-matos",    name: "David Matos",    role: "Styling & Finishing", initials: "DM" },
  { id: "davi-martins",   name: "Davi Martins",   role: "Cortes & Barba",      initials: "DM" },
];

const SERVICES = [
  { name: "Corte",           duration: 30, price: "€15", desc: "Corte clássico ou moderno, lavagem incluída" },
  { name: "Barba",           duration: 30, price: "€12", desc: "Aparar, modelar e finalizar com navalha" },
  { name: "Corte + Barba",   duration: 60, price: "€25", desc: "O serviço completo — a experiência ALTA" },
  { name: "Criança",         duration: 30, price: "€10", desc: "Para os pequenos clientes até 12 anos" },
];

const GALLERY_ITEMS = Array.from({ length: 6 }, (_, i) => ({
  id: i,
  aspect: i % 3 === 0 ? "tall" : "square",
}));

const TICKER_ITEMS = [
  "ALTA BARBERSTUDIO",
  "LUMIAR · LISBOA",
  "CORTES PREMIUM",
  "BARBA & NAVALHA",
  "SINCE 2024",
  "LARANJEIRAS · BREVEMENTE",
];

// ─── Hooks ───────────────────────────────────────────────────────────────────

function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

// ─── Section Components ──────────────────────────────────────────────────────

function RevealSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  );
}

// ─── Navbar ──────────────────────────────────────────────────────────────────

function Navbar({ onBook }: { onBook: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-black/90 backdrop-blur-md border-b border-[#1a1a1a]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center">
          <Image
            src="/logo.png"
            alt="ALTA BARBERSTUDIO"
            width={120}
            height={40}
            className="h-9 w-auto object-contain"
            priority
          />
        </a>

        {/* Nav Links (desktop) */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            ["O Espaço", "#espaco"],
            ["Equipa", "#equipa"],
            ["Serviços", "#servicos"],
            ["Contactos", "#contactos"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-xs tracking-[0.18em] text-[#6b6b6b] hover:text-white transition-colors uppercase"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <button
          onClick={onBook}
          className="group flex items-center gap-2 bg-white text-black text-xs tracking-[0.15em] px-5 py-2.5 rounded-full hover:bg-[#e0e0e0] transition-all font-medium"
        >
          <span>AGENDAR</span>
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            className="group-hover:translate-x-0.5 transition-transform"
          >
            <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero({ onBook }: { onBook: () => void }) {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex flex-col items-center justify-center overflow-hidden">
      {/* Background image placeholder */}
      <div className="absolute inset-0 img-placeholder" />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

      {/* Vertical lines decoration */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {[20, 50, 80].map((pct) => (
          <div
            key={pct}
            className="absolute top-0 bottom-0 w-px bg-white/[0.03]"
            style={{ left: `${pct}%` }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
        {/* Logo */}
        <div className="mb-8 opacity-0 animate-fade-in delay-200" style={{ animationFillMode: "forwards" }}>
          <Image
            src="/logo.png"
            alt="ALTA BARBERSTUDIO"
            width={200}
            height={80}
            className="h-16 md:h-20 w-auto object-contain mx-auto"
            priority
          />
        </div>

        {/* Eyebrow */}
        <p
          className="text-[10px] tracking-[0.4em] text-[#6b6b6b] mb-6 uppercase opacity-0 animate-fade-up delay-300"
          style={{ animationFillMode: "forwards" }}
        >
          Lumiar · Lisboa
        </p>

        {/* Main heading */}
        <h1
          className="font-display text-[clamp(3.5rem,12vw,9rem)] leading-none tracking-[0.04em] text-white mb-2 opacity-0 animate-fade-up delay-400"
          style={{ animationFillMode: "forwards" }}
        >
          ELEVAMOS
        </h1>
        <h1
          className="font-display text-[clamp(3.5rem,12vw,9rem)] leading-none tracking-[0.04em] text-[#a0a0a0] mb-10 opacity-0 animate-fade-up delay-500"
          style={{ animationFillMode: "forwards" }}
        >
          O TEU ESTILO
        </h1>

        {/* CTA */}
        <div
          className="flex flex-col sm:flex-row items-center gap-4 opacity-0 animate-fade-up delay-600"
          style={{ animationFillMode: "forwards" }}
        >
          <button
            onClick={onBook}
            className="group relative overflow-hidden bg-white text-black px-10 py-4 rounded-full text-sm tracking-[0.18em] font-semibold hover:bg-[#e8e8e8] transition-all btn-shimmer"
          >
            AGENDAR MARCAÇÃO
          </button>
          <a
            href="#espaco"
            className="text-xs tracking-[0.18em] text-[#6b6b6b] hover:text-white transition-colors flex items-center gap-2 uppercase"
          >
            Descobrir
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30 animate-fade-in delay-600" style={{ animationFillMode: "forwards" }}>
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-white" />
      </div>
    </section>
  );
}

// ─── Ticker ───────────────────────────────────────────────────────────────────

function Ticker() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="border-y border-[#1a1a1a] py-3.5 overflow-hidden bg-[#080808]">
      <div className="ticker-track flex gap-0 whitespace-nowrap">
        {repeated.map((item, i) => (
          <span key={i} className="inline-flex items-center">
            <span className="font-display text-sm tracking-[0.25em] text-[#3a3a3a] px-8">
              {item}
            </span>
            <span className="text-[#282828] text-xs">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Gallery ──────────────────────────────────────────────────────────────────

function Gallery() {
  return (
    <section id="espaco" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
      <RevealSection>
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="text-[10px] tracking-[0.35em] text-[#555] uppercase mb-3">02 — O Espaço</p>
            <h2 className="font-display text-5xl md:text-6xl tracking-[0.05em] text-white">
              O NOSSO<br />
              <span className="text-[#a0a0a0]">ESTÚDIO</span>
            </h2>
          </div>
          <p className="hidden md:block text-xs text-[#6b6b6b] max-w-xs text-right leading-relaxed">
            Um espaço pensado ao detalhe para que cada visita seja uma experiência, não apenas um corte.
          </p>
        </div>
      </RevealSection>

      <RevealSection>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              className={`relative img-placeholder rounded-xl overflow-hidden ${
                idx === 0 ? "row-span-2 col-span-1" : ""
              } ${idx === 0 ? "min-h-[400px]" : "min-h-[190px]"}`}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-3 left-3">
                <span className="text-[10px] tracking-[0.2em] text-[#555]">
                  {["CADEIRAS", "AMBIENTE", "DETALHES", "BARBEARIA", "ACABAMENTOS", "ESPAÇO"][idx]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </RevealSection>
    </section>
  );
}

// ─── Team ─────────────────────────────────────────────────────────────────────

function Team({ onBook }: { onBook: () => void }) {
  return (
    <section id="equipa" className="py-24 bg-[#0a0a0a] border-y border-[#141414]">
      <div className="px-6 lg:px-12 max-w-7xl mx-auto">
        <RevealSection>
          <div className="flex items-end justify-between mb-14">
            <div>
              <p className="text-[10px] tracking-[0.35em] text-[#555] uppercase mb-3">03 — A Nossa Equipa</p>
              <h2 className="font-display text-5xl md:text-6xl tracking-[0.05em] text-white">
                BARBEIROS<br />
                <span className="text-[#a0a0a0]">DO LUMIAR</span>
              </h2>
            </div>
          </div>
        </RevealSection>

        <RevealSection>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {BARBERS.map((b, i) => (
              <div
                key={b.id}
                className="group flex flex-col items-center text-center"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                {/* Photo placeholder */}
                <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden img-placeholder mb-4 border border-[#1a1a1a] group-hover:border-[#333] transition-colors">
                  {/* Initials fallback */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-4xl tracking-widest text-[#333]">
                      {b.initials}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-3 left-0 right-0 px-3">
                    <p className="font-display text-sm tracking-[0.12em] text-white leading-tight">
                      {b.name.split(" ")[0].toUpperCase()}
                    </p>
                    <p className="font-display text-sm tracking-[0.12em] text-[#a0a0a0]">
                      {b.name.split(" ").slice(1).join(" ").toUpperCase()}
                    </p>
                  </div>
                </div>
                <p className="text-[10px] text-[#555] tracking-[0.15em] uppercase">{b.role}</p>
              </div>
            ))}
          </div>
        </RevealSection>

        <RevealSection>
          <div className="mt-16 pt-12 border-t border-[#1a1a1a] flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-sm text-[#6b6b6b] max-w-sm leading-relaxed text-center sm:text-left">
              Cada profissional com a sua especialidade, todos comprometidos com a excelência.
            </p>
            <button
              onClick={onBook}
              className="group flex items-center gap-3 border border-[#282828] text-sm tracking-[0.15em] px-7 py-3.5 rounded-full text-[#a0a0a0] hover:border-white hover:text-white transition-all"
            >
              ESCOLHER PROFISSIONAL
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="group-hover:translate-x-0.5 transition-transform">
                <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────

function Services({ onBook }: { onBook: () => void }) {
  return (
    <section id="servicos" className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
      <RevealSection>
        <div className="flex items-end justify-between mb-14">
          <div>
            <p className="text-[10px] tracking-[0.35em] text-[#555] uppercase mb-3">04 — Serviços</p>
            <h2 className="font-display text-5xl md:text-6xl tracking-[0.05em] text-white">
              SERVIÇOS<br />
              <span className="text-[#a0a0a0]">& PREÇOS</span>
            </h2>
          </div>
        </div>
      </RevealSection>

      <RevealSection>
        <div className="space-y-0">
          {SERVICES.map((s, i) => (
            <div
              key={s.name}
              className="service-card relative group flex items-center justify-between py-7 border-b border-[#1a1a1a] hover:border-[#333] transition-colors cursor-default overflow-hidden"
            >
              {/* Number */}
              <span className="font-display text-sm text-[#2a2a2a] mr-8 flex-shrink-0 w-8">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Name & desc */}
              <div className="flex-1">
                <h3 className="font-display text-3xl md:text-4xl tracking-[0.06em] text-white group-hover:text-[#e0e0e0] transition-colors">
                  {s.name.toUpperCase()}
                </h3>
                <p className="text-xs text-[#555] mt-1 tracking-wide">{s.desc}</p>
              </div>

              {/* Duration */}
              <span className="hidden sm:block text-xs text-[#444] tracking-[0.15em] mx-8 flex-shrink-0">
                {s.duration} MIN
              </span>

              {/* Price */}
              <div className="flex items-center gap-6">
                <span className="font-display text-2xl md:text-3xl tracking-wide text-white">
                  {s.price}
                </span>
                <button
                  onClick={onBook}
                  className="w-9 h-9 rounded-full border border-[#2a2a2a] flex items-center justify-center text-[#555] hover:border-white hover:text-white transition-all opacity-0 group-hover:opacity-100 flex-shrink-0"
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </RevealSection>

      <RevealSection>
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 p-8 border border-[#1a1a1a] rounded-2xl bg-[#0a0a0a]">
          <div>
            <p className="font-display text-2xl tracking-widest text-white mb-1">
              EXPERIÊNCIA COMPLETA
            </p>
            <p className="text-xs text-[#6b6b6b] tracking-wide">
              Corte + Barba · 60 minutos de atenção exclusiva
            </p>
          </div>
          <button
            onClick={onBook}
            className="group flex items-center gap-3 bg-white text-black px-8 py-3.5 rounded-full text-xs tracking-[0.18em] font-semibold hover:bg-[#e0e0e0] transition-all whitespace-nowrap"
          >
            AGENDAR AGORA
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="group-hover:translate-x-0.5 transition-transform">
              <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </RevealSection>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer({ onBook }: { onBook: () => void }) {
  const SCHEDULE = [
    { day: "Segunda — Sexta", hours: "09:00 — 19:30" },
    { day: "Sábado",          hours: "09:00 — 18:00" },
    { day: "Domingo",         hours: "Encerrado" },
  ];

  return (
    <footer id="contactos" className="bg-[#080808] border-t border-[#141414]">
      {/* Pre-footer CTA strip */}
      <div className="border-b border-[#141414] px-6 lg:px-12 py-16 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <p className="text-[10px] tracking-[0.35em] text-[#555] uppercase mb-3">
            Pronto para elevar o teu estilo?
          </p>
          <h3 className="font-display text-4xl md:text-5xl tracking-[0.05em] text-white">
            MARCA A TUA<br />
            <span className="text-[#a0a0a0]">VISITA</span>
          </h3>
        </div>
        <button
          onClick={onBook}
          className="group flex items-center gap-3 border border-white text-white px-10 py-4 rounded-full text-sm tracking-[0.18em] hover:bg-white hover:text-black transition-all font-medium"
        >
          AGENDAR MARCAÇÃO
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="group-hover:translate-x-0.5 transition-transform">
            <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Main footer grid */}
      <div className="px-6 lg:px-12 py-16 max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Logo & tagline */}
        <div className="lg:col-span-1">
          <Image
            src="/logo.png"
            alt="ALTA BARBERSTUDIO"
            width={140}
            height={50}
            className="h-10 w-auto object-contain mb-4 opacity-80"
          />
          <p className="text-xs text-[#555] leading-relaxed max-w-[180px]">
            Barbearia premium no coração do Lumiar, Lisboa.
          </p>
        </div>

        {/* Morada */}
        <div>
          <p className="text-[10px] tracking-[0.25em] text-[#444] uppercase mb-5">Lumiar</p>
          <address className="not-italic space-y-1">
            <p className="text-sm text-[#a0a0a0]">Rua José Vilhena, 2B</p>
            <p className="text-sm text-[#a0a0a0]">Lisboa, Portugal</p>
          </address>
          <div className="mt-4 inline-flex items-center gap-2 text-[10px] text-[#555] border border-[#1e1e1e] rounded-full px-3 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            Aberto hoje
          </div>

          {/* Laranjeiras */}
          <div className="mt-6">
            <p className="text-[10px] tracking-[0.25em] text-[#333] uppercase mb-3">Laranjeiras</p>
            <p className="text-sm text-[#3a3a3a]">Lisboa, Portugal</p>
            <div className="mt-2 inline-flex items-center gap-2 text-[10px] text-[#444] border border-[#1e1e1e] rounded-full px-3 py-1.5">
              Brevemente
            </div>
          </div>
        </div>

        {/* Horários */}
        <div>
          <p className="text-[10px] tracking-[0.25em] text-[#444] uppercase mb-5">Horário</p>
          <div className="space-y-3">
            {SCHEDULE.map((s) => (
              <div key={s.day} className="flex flex-col gap-0.5">
                <span className="text-xs text-[#555]">{s.day}</span>
                <span className={`text-sm ${s.hours === "Encerrado" ? "text-[#3a3a3a]" : "text-[#a0a0a0]"}`}>
                  {s.hours}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Redes sociais */}
        <div>
          <p className="text-[10px] tracking-[0.25em] text-[#444] uppercase mb-5">Redes Sociais</p>
          <div className="space-y-3">
            {[
              { label: "Instagram", href: "#", icon: "IG" },
              { label: "Facebook",  href: "#", icon: "FB" },
              { label: "TikTok",    href: "#", icon: "TK" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="group flex items-center gap-3 text-sm text-[#555] hover:text-white transition-colors"
              >
                <span className="font-display text-[10px] tracking-widest text-[#333] group-hover:text-white transition-colors w-6">
                  {s.icon}
                </span>
                {s.label}
                <svg width="8" height="8" viewBox="0 0 10 10" fill="none" className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                  <path d="M1 9L9 1M9 1H3M9 1V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#0f0f0f] px-6 lg:px-12 py-6 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-[10px] text-[#333] tracking-[0.2em]">
          © {new Date().getFullYear()} ALTA BARBERSTUDIO — TODOS OS DIREITOS RESERVADOS
        </p>
        <p className="text-[10px] text-[#2a2a2a] tracking-[0.15em]">
          LUMIAR · LARANJEIRAS
        </p>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <>
      <Navbar onBook={openModal} />

      <main>
        <Hero onBook={openModal} />
        <Ticker />
        <Gallery />
        <Team onBook={openModal} />
        <Services onBook={openModal} />
      </main>

      <Footer onBook={openModal} />

      <BookingModal isOpen={modalOpen} onClose={closeModal} />
    </>
  );
}
