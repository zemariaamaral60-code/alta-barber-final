"use client";

import { useState, useEffect, useCallback } from "react";

// ─── Types ──────────────────────────────────────────────────────────────────

type Location = "lumiar" | "laranjeiras";

interface Service {
  id: string;
  name: string;
  duration: number; // minutes
  price: string;
  description: string;
}

interface Barber {
  id: string;
  name: string;
  specialty: string;
}

interface TimeSlot {
  time: string;
  available: boolean;
}

interface ClientData {
  name: string;
  phone: string;
  notes: string;
}

// ─── Data ───────────────────────────────────────────────────────────────────

const SERVICES: Service[] = [
  {
    id: "corte",
    name: "Corte",
    duration: 30,
    price: "€15",
    description: "Corte clássico ou moderno, lavagem incluída",
  },
  {
    id: "barba",
    name: "Barba",
    duration: 30,
    price: "€12",
    description: "Aparar, modelar e finalizar com navalha",
  },
  {
    id: "corte-barba",
    name: "Corte + Barba",
    duration: 60,
    price: "€25",
    description: "O serviço completo — a experiência ALTA",
  },
  {
    id: "crianca",
    name: "Criança",
    duration: 30,
    price: "€10",
    description: "Para os pequenos clientes até 12 anos",
  },
];

const BARBERS: Barber[] = [
  { id: "joao-cabral", name: "João Cabral", specialty: "Cortes clássicos" },
  { id: "joao-cheira", name: "João Cheira", specialty: "Fade & Texturas" },
  { id: "vitor-santos", name: "Vitor Santos", specialty: "Barba & Navalha" },
  { id: "antonio-garcia", name: "António Garcia", specialty: "Cortes modernos" },
  { id: "david-matos", name: "David Matos", specialty: "Styling & Acabamento" },
  { id: "davi-martins", name: "Davi Martins", specialty: "Cortes & Barba" },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function StepIndicator({ current, total }: { current: number; total: number }) {
  const pct = Math.round(((current) / total) * 100);
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs tracking-[0.2em] text-[#6b6b6b] uppercase">
          Passo {current} de {total}
        </span>
        <span className="text-xs text-[#6b6b6b]">{pct}%</span>
      </div>
      <div className="w-full h-px bg-[#282828] relative overflow-hidden rounded-full">
        <div
          className="step-bar absolute top-0 left-0 h-full"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function StepTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-3xl md:text-4xl tracking-widest mb-1 text-white">
      {children}
    </h2>
  );
}

function StepSubtitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-sm text-[#6b6b6b] tracking-wide mb-8">{children}</p>
  );
}

// ─── Steps ──────────────────────────────────────────────────────────────────

function Step1Location({
  onSelect,
}: {
  onSelect: (loc: Location) => void;
}) {
  return (
    <div className="animate-fade-up">
      <StepTitle>LOCALIZAÇÃO</StepTitle>
      <StepSubtitle>Escolhe onde preferes ser atendido</StepSubtitle>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Lumiar — Active */}
        <button
          onClick={() => onSelect("lumiar")}
          className="group relative flex flex-col items-start p-6 border border-[#282828] rounded-2xl bg-[#111] hover:border-white hover:bg-[#181818] transition-all duration-300 text-left"
        >
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#000"
              strokeWidth="2"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <span className="font-display text-2xl tracking-widest text-white mb-1">
            LUMIAR
          </span>
          <span className="text-xs text-[#6b6b6b] tracking-wide">
            Rua José Vilhena, 2B
          </span>
          <span className="text-xs text-[#6b6b6b]">Lisboa</span>
          <div className="absolute top-4 right-4">
            <span className="text-xs bg-white text-black px-2 py-0.5 rounded-full font-medium tracking-wide">
              Aberto
            </span>
          </div>
        </button>

        {/* Laranjeiras — Disabled */}
        <div className="relative flex flex-col items-start p-6 border border-[#1e1e1e] rounded-2xl bg-[#0c0c0c] cursor-not-allowed opacity-50 text-left select-none">
          <div className="w-10 h-10 rounded-full bg-[#222] flex items-center justify-center mb-4">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#555"
              strokeWidth="2"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <span className="font-display text-2xl tracking-widest text-[#444] mb-1">
            LARANJEIRAS
          </span>
          <span className="text-xs text-[#333] tracking-wide">Lisboa</span>
          <div className="absolute top-4 right-4">
            <span className="text-xs border border-[#333] text-[#555] px-2 py-0.5 rounded-full font-medium tracking-wide">
              Brevemente
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Step2Service({
  onSelect,
  selected,
}: {
  onSelect: (s: Service) => void;
  selected: Service | null;
}) {
  return (
    <div className="animate-fade-up">
      <StepTitle>SERVIÇO</StepTitle>
      <StepSubtitle>Seleciona o que pretendes fazer</StepSubtitle>

      <div className="space-y-3">
        {SERVICES.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelect(s)}
            className={`group w-full flex items-center justify-between p-4 rounded-xl border transition-all duration-200 text-left ${
              selected?.id === s.id
                ? "border-white bg-white/5"
                : "border-[#282828] bg-[#111] hover:border-[#555]"
            }`}
          >
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <span
                  className={`font-display text-xl tracking-widest ${
                    selected?.id === s.id ? "text-white" : "text-[#d4d4d4]"
                  }`}
                >
                  {s.name.toUpperCase()}
                </span>
                <span className="text-xs text-[#555] bg-[#1a1a1a] px-2 py-0.5 rounded-full">
                  {s.duration} min
                </span>
              </div>
              <p className="text-xs text-[#6b6b6b] mt-1">{s.description}</p>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`font-display text-xl tracking-wide ${
                  selected?.id === s.id ? "text-white" : "text-[#a0a0a0]"
                }`}
              >
                {s.price}
              </span>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                  selected?.id === s.id
                    ? "border-white bg-white"
                    : "border-[#444]"
                }`}
              >
                {selected?.id === s.id && (
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 6l3 3 5-5"
                      stroke="#000"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function Step3Barber({
  onSelect,
  selected,
}: {
  onSelect: (b: Barber | "any") => void;
  selected: Barber | "any" | null;
}) {
  return (
    <div className="animate-fade-up">
      <StepTitle>PROFISSIONAL</StepTitle>
      <StepSubtitle>Com quem preferes ser atendido?</StepSubtitle>

      <div className="space-y-2">
        {/* Any barber option */}
        <button
          onClick={() => onSelect("any")}
          className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 text-left ${
            selected === "any"
              ? "border-white bg-white/5"
              : "border-[#282828] bg-[#111] hover:border-[#555]"
          }`}
        >
          <div className="w-10 h-10 rounded-full border border-[#444] flex items-center justify-center flex-shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
          <div>
            <p className={`font-medium tracking-wide text-sm ${selected === "any" ? "text-white" : "text-[#d4d4d4]"}`}>
              Qualquer Barbeiro Disponível
            </p>
            <p className="text-xs text-[#6b6b6b]">Mostrar a disponibilidade de toda a equipa</p>
          </div>
          <div className="ml-auto">
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selected === "any" ? "border-white bg-white" : "border-[#444]"}`}>
              {selected === "any" && (
                <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6l3 3 5-5" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </div>
          </div>
        </button>

        {BARBERS.map((b) => (
          <button
            key={b.id}
            onClick={() => onSelect(b)}
            className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 text-left ${
              selected !== "any" && (selected as Barber)?.id === b.id
                ? "border-white bg-white/5"
                : "border-[#282828] bg-[#111] hover:border-[#555]"
            }`}
          >
            <div className="w-10 h-10 rounded-full bg-[#1e1e1e] border border-[#333] overflow-hidden flex-shrink-0 flex items-center justify-center">
              <span className="font-display text-sm tracking-widest text-[#a0a0a0]">
                {b.name.charAt(0)}
              </span>
            </div>
            <div>
              <p className={`font-medium tracking-wide text-sm ${selected !== "any" && (selected as Barber)?.id === b.id ? "text-white" : "text-[#d4d4d4]"}`}>
                {b.name}
              </p>
              <p className="text-xs text-[#6b6b6b]">{b.specialty}</p>
            </div>
            <div className="ml-auto">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selected !== "any" && (selected as Barber)?.id === b.id ? "border-white bg-white" : "border-[#444]"}`}>
                {selected !== "any" && (selected as Barber)?.id === b.id && (
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function Step4DateTime({
  service,
  barber,
  selectedDate,
  selectedTime,
  onDateSelect,
  onTimeSelect,
}: {
  service: Service | null;
  barber: Barber | "any" | null;
  selectedDate: string | null;
  selectedTime: string | null;
  onDateSelect: (d: string) => void;
  onTimeSelect: (t: string) => void;
}) {
  const [availableSlots, setAvailableSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(false);

  // Generate next 14 days (Mon–Sat)
  const getDays = useCallback(() => {
    const days = [];
    const now = new Date();
    for (let i = 1; days.length < 14; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      if (d.getDay() !== 0) { // exclude Sunday
        days.push(d);
      }
    }
    return days;
  }, []);

  const days = getDays();

  const fetchSlots = useCallback(
    async (date: string) => {
      setLoading(true);
      setAvailableSlots([]);
      try {
        const barberId =
          barber === "any" ? "any" : (barber as Barber)?.id ?? "any";
        const res = await fetch(
          `/api/availability?date=${date}&barberId=${barberId}&duration=${service?.duration ?? 30}`
        );
        const data = await res.json();
        setAvailableSlots(data.slots ?? []);
      } catch {
        // Fallback mock slots for development
        const mock: TimeSlot[] = [];
        const start = 9 * 60; // 09:00
        const end = 19 * 60; // 19:00
        const dur = service?.duration ?? 30;
        for (let m = start; m + dur <= end; m += dur) {
          const h = String(Math.floor(m / 60)).padStart(2, "0");
          const min = String(m % 60).padStart(2, "0");
          mock.push({ time: `${h}:${min}`, available: Math.random() > 0.35 });
        }
        setAvailableSlots(mock);
      } finally {
        setLoading(false);
      }
    },
    [barber, service]
  );

  useEffect(() => {
    if (selectedDate) {
      fetchSlots(selectedDate);
    }
  }, [selectedDate, fetchSlots]);

  const formatDay = (d: Date) => {
    return d.toLocaleDateString("pt-PT", { weekday: "short" }).replace(".", "").toUpperCase();
  };

  const formatDate = (d: Date) => d.getDate();

  const formatDateStr = (d: Date) => d.toISOString().split("T")[0];

  return (
    <div className="animate-fade-up">
      <StepTitle>DATA E HORA</StepTitle>
      <StepSubtitle>Seleciona o dia e o horário disponível</StepSubtitle>

      {/* Date selector */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
        {days.map((d) => {
          const str = formatDateStr(d);
          const isSelected = selectedDate === str;
          return (
            <button
              key={str}
              onClick={() => onDateSelect(str)}
              className={`flex flex-col items-center justify-center min-w-[56px] h-16 rounded-xl border transition-all duration-200 flex-shrink-0 ${
                isSelected
                  ? "border-white bg-white text-black"
                  : "border-[#282828] bg-[#111] text-[#a0a0a0] hover:border-[#555]"
              }`}
            >
              <span className="text-[10px] tracking-widest font-medium">{formatDay(d)}</span>
              <span className={`font-display text-xl ${isSelected ? "text-black" : "text-white"}`}>
                {formatDate(d)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Time slots */}
      {!selectedDate && (
        <p className="text-center text-sm text-[#555] py-8">
          Seleciona um dia para ver a disponibilidade
        </p>
      )}

      {selectedDate && loading && (
        <div className="flex flex-col items-center justify-center py-10 gap-3">
          <div className="w-6 h-6 border border-[#333] border-t-white rounded-full animate-spin" />
          <span className="text-xs text-[#555] tracking-wide">A verificar disponibilidade...</span>
        </div>
      )}

      {selectedDate && !loading && availableSlots.length > 0 && (
        <div>
          <p className="text-xs text-[#6b6b6b] tracking-widest uppercase mb-3">
            Horários disponíveis · {service?.duration} min
          </p>
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
            {availableSlots.map((slot) => (
              <button
                key={slot.time}
                onClick={() => slot.available && onTimeSelect(slot.time)}
                disabled={!slot.available}
                className={`py-2.5 px-2 rounded-lg text-sm font-medium tracking-wide transition-all duration-200 ${
                  !slot.available
                    ? "border border-[#1a1a1a] text-[#333] cursor-not-allowed line-through"
                    : selectedTime === slot.time
                    ? "bg-white text-black border border-white"
                    : "border border-[#282828] text-[#d4d4d4] hover:border-[#555] bg-[#111]"
                }`}
              >
                {slot.time}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Step5ClientData({
  data,
  onChange,
}: {
  data: ClientData;
  onChange: (d: ClientData) => void;
}) {
  const inputClass =
    "w-full bg-[#111] border border-[#282828] rounded-xl px-4 py-3 text-white text-sm placeholder-[#444] focus:outline-none focus:border-[#555] transition-colors";

  return (
    <div className="animate-fade-up">
      <StepTitle>OS TEUS DADOS</StepTitle>
      <StepSubtitle>Precisamos apenas de alguns dados para a marcação</StepSubtitle>

      <div className="space-y-4">
        <div>
          <label className="block text-xs text-[#6b6b6b] tracking-widest uppercase mb-2">
            Nome *
          </label>
          <input
            type="text"
            placeholder="O teu nome completo"
            value={data.name}
            onChange={(e) => onChange({ ...data, name: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs text-[#6b6b6b] tracking-widest uppercase mb-2">
            Telemóvel *
          </label>
          <input
            type="tel"
            placeholder="+351 9XX XXX XXX"
            value={data.phone}
            onChange={(e) => onChange({ ...data, phone: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label className="block text-xs text-[#6b6b6b] tracking-widest uppercase mb-2">
            Notas <span className="text-[#444]">(opcional)</span>
          </label>
          <textarea
            rows={3}
            placeholder="Ex: Franja curta, preferência por produto matte..."
            value={data.notes}
            onChange={(e) => onChange({ ...data, notes: e.target.value })}
            className={`${inputClass} resize-none`}
          />
        </div>

        <p className="text-xs text-[#444] leading-relaxed">
          Os teus dados são utilizados exclusivamente para a marcação e não são partilhados com terceiros.
        </p>
      </div>
    </div>
  );
}

function Step6Confirm({
  location,
  service,
  barber,
  date,
  time,
  client,
}: {
  location: Location | null;
  service: Service | null;
  barber: Barber | "any" | null;
  date: string | null;
  time: string | null;
  client: ClientData;
}) {
  const barberName =
    barber === "any"
      ? "Barbeiro disponível"
      : (barber as Barber)?.name ?? "—";

  const formatDate = (d: string | null) => {
    if (!d) return "—";
    return new Date(d + "T00:00:00").toLocaleDateString("pt-PT", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
  };

  const Row = ({ label, value }: { label: string; value: string }) => (
    <div className="flex justify-between items-start py-3 border-b border-[#1e1e1e]">
      <span className="text-xs text-[#6b6b6b] tracking-widest uppercase">{label}</span>
      <span className="text-sm text-white text-right max-w-[60%]">{value}</span>
    </div>
  );

  return (
    <div className="animate-fade-up">
      <StepTitle>CONFIRMAÇÃO</StepTitle>
      <StepSubtitle>Revê os detalhes antes de confirmar</StepSubtitle>

      <div className="border border-[#282828] rounded-2xl overflow-hidden mb-6">
        <div className="bg-[#111] px-5 py-4">
          <Row label="Loja" value={location === "lumiar" ? "Lumiar — Rua José Vilhena, 2B" : "—"} />
          <Row label="Serviço" value={`${service?.name} (${service?.duration} min)`} />
          <Row label="Profissional" value={barberName} />
          <Row label="Data" value={formatDate(date)} />
          <Row label="Hora" value={time ?? "—"} />
          <div className="flex justify-between items-center pt-3">
            <span className="text-xs text-[#6b6b6b] tracking-widest uppercase">Preço</span>
            <span className="font-display text-2xl tracking-widest text-white">{service?.price}</span>
          </div>
        </div>
      </div>

      <div className="border border-[#282828] rounded-2xl bg-[#111] px-5 py-4 mb-2">
        <p className="text-xs text-[#6b6b6b] tracking-widest uppercase mb-2">Cliente</p>
        <p className="text-white text-sm font-medium">{client.name}</p>
        <p className="text-[#a0a0a0] text-sm">{client.phone}</p>
        {client.notes && <p className="text-[#6b6b6b] text-xs mt-2">{client.notes}</p>}
      </div>
    </div>
  );
}

function SuccessScreen({ client, service, time, date }: {
  client: ClientData;
  service: Service | null;
  time: string | null;
  date: string | null;
}) {
  const formatDate = (d: string | null) => {
    if (!d) return "";
    return new Date(d + "T00:00:00").toLocaleDateString("pt-PT", {
      weekday: "long", day: "numeric", month: "long",
    });
  };

  return (
    <div className="flex flex-col items-center justify-center py-10 text-center animate-scale-in">
      <div className="w-20 h-20 rounded-full border border-[#282828] flex items-center justify-center mb-6">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
          <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <h2 className="font-display text-4xl tracking-widest mb-2">MARCAÇÃO</h2>
      <h2 className="font-display text-4xl tracking-widest text-[#a0a0a0] mb-6">CONFIRMADA</h2>
      <p className="text-sm text-[#6b6b6b] max-w-xs leading-relaxed">
        Até já, <span className="text-white">{client.name.split(" ")[0]}</span>. A tua marcação de{" "}
        <span className="text-white">{service?.name}</span> às{" "}
        <span className="text-white">{time}</span> de{" "}
        <span className="text-white">{formatDate(date)}</span> está confirmada.
      </p>
      <div className="mt-8 px-4 py-3 border border-[#282828] rounded-xl text-xs text-[#555] tracking-wide">
        Rua José Vilhena, 2B · Lumiar · Lisboa
      </div>
    </div>
  );
}

// ─── Main Modal ──────────────────────────────────────────────────────────────

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const TOTAL_STEPS = 6;
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // State
  const [location, setLocation] = useState<Location | null>(null);
  const [service, setService] = useState<Service | null>(null);
  const [barber, setBarber] = useState<Barber | "any" | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [clientData, setClientData] = useState<ClientData>({ name: "", phone: "", notes: "" });

  // Reset on open
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSubmitted(false);
      setError(null);
      setLocation(null);
      setService(null);
      setBarber(null);
      setSelectedDate(null);
      setSelectedTime(null);
      setClientData({ name: "", phone: "", notes: "" });
    }
  }, [isOpen]);

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const canProceed = () => {
    switch (step) {
      case 1: return location !== null;
      case 2: return service !== null;
      case 3: return barber !== null;
      case 4: return selectedDate !== null && selectedTime !== null;
      case 5: return clientData.name.trim().length > 1 && clientData.phone.trim().length > 8;
      case 6: return true;
      default: return false;
    }
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS) setStep((s) => s + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep((s) => s - 1);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const barberId = barber === "any" ? "any" : (barber as Barber)?.id;
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          location,
          serviceId: service?.id,
          serviceName: service?.name,
          duration: service?.duration,
          barberId,
          barberName: barber === "any" ? "Qualquer" : (barber as Barber)?.name,
          date: selectedDate,
          time: selectedTime,
          clientName: clientData.name,
          clientPhone: clientData.phone,
          notes: clientData.notes,
        }),
      });
      if (!res.ok) {
        const body = await res.json();
        throw new Error(body.error ?? "Erro ao criar marcação");
      }
      setSubmitted(true);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Erro inesperado. Tenta novamente.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 modal-backdrop animate-fade-in"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative z-10 w-full sm:max-w-lg mx-auto animate-scale-in">
        <div className="bg-[#0e0e0e] border border-[#222] rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-6 pb-2">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="ALTA BARBERSTUDIO"
                className="h-7 w-auto object-contain opacity-90"
              />
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full border border-[#282828] flex items-center justify-center text-[#6b6b6b] hover:text-white hover:border-[#555] transition-all"
              aria-label="Fechar"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="px-6 py-4 max-h-[75vh] overflow-y-auto">
            {!submitted && <StepIndicator current={step} total={TOTAL_STEPS} />}

            {submitted ? (
              <SuccessScreen client={clientData} service={service} time={selectedTime} date={selectedDate} />
            ) : (
              <>
                {step === 1 && (
                  <Step1Location onSelect={(loc) => { setLocation(loc); handleNext(); }} />
                )}
                {step === 2 && (
                  <Step2Service selected={service} onSelect={(s) => { setService(s); handleNext(); }} />
                )}
                {step === 3 && (
                  <Step3Barber selected={barber} onSelect={(b) => { setBarber(b); handleNext(); }} />
                )}
                {step === 4 && (
                  <Step4DateTime
                    service={service}
                    barber={barber}
                    selectedDate={selectedDate}
                    selectedTime={selectedTime}
                    onDateSelect={(d) => { setSelectedDate(d); setSelectedTime(null); }}
                    onTimeSelect={setSelectedTime}
                  />
                )}
                {step === 5 && (
                  <Step5ClientData data={clientData} onChange={setClientData} />
                )}
                {step === 6 && (
                  <Step6Confirm
                    location={location}
                    service={service}
                    barber={barber}
                    date={selectedDate}
                    time={selectedTime}
                    client={clientData}
                  />
                )}
              </>
            )}

            {error && (
              <div className="mt-4 p-3 border border-red-900/40 bg-red-950/20 rounded-xl text-xs text-red-400">
                {error}
              </div>
            )}
          </div>

          {/* Footer buttons */}
          {!submitted && (
            <div className="px-6 pb-6 pt-3 flex gap-3 border-t border-[#1a1a1a]">
              {step > 1 && (
                <button
                  onClick={handleBack}
                  className="flex-1 py-3 rounded-xl border border-[#282828] text-[#a0a0a0] text-sm tracking-wide hover:border-[#555] hover:text-white transition-all"
                >
                  Voltar
                </button>
              )}

              {step < TOTAL_STEPS && step !== 1 && step !== 2 && step !== 3 && (
                <button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className={`flex-1 py-3 rounded-xl text-sm tracking-widest font-medium transition-all ${
                    canProceed()
                      ? "bg-white text-black hover:bg-[#e0e0e0]"
                      : "bg-[#1a1a1a] text-[#444] cursor-not-allowed"
                  }`}
                >
                  CONTINUAR
                </button>
              )}

              {/* Steps 4 and 5 need explicit continue (no auto-advance) */}
              {(step === 4 || step === 5) && (
                <button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className={`flex-1 py-3 rounded-xl text-sm tracking-widest font-medium transition-all ${
                    canProceed()
                      ? "bg-white text-black hover:bg-[#e0e0e0]"
                      : "bg-[#1a1a1a] text-[#444] cursor-not-allowed"
                  }`}
                >
                  CONTINUAR
                </button>
              )}

              {step === TOTAL_STEPS && (
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="flex-1 py-3 rounded-xl bg-white text-black text-sm tracking-widest font-medium hover:bg-[#e0e0e0] transition-all relative overflow-hidden"
                >
                  {submitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border border-black/30 border-t-black rounded-full animate-spin" />
                      A CONFIRMAR...
                    </span>
                  ) : (
                    "CONFIRMAR MARCAÇÃO"
                  )}
                </button>
              )}
            </div>
          )}

          {submitted && (
            <div className="px-6 pb-6 pt-3 border-t border-[#1a1a1a]">
              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl border border-[#282828] text-[#a0a0a0] text-sm tracking-widest hover:border-[#555] hover:text-white transition-all"
              >
                FECHAR
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
