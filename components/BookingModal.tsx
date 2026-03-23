"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";

// ─── TYPES ────────────────────────────────────────────────────────────────────

interface Barber {
  id: string;
  name: string;
}

interface Service {
  id: string;
  name: string;
  duration: number;
  price: string;
}

interface TimeSlot {
  time: string; // "HH:MM" 24h format
  available: boolean;
}

interface BookingData {
  location: "lumiar" | null;
  services: Service[];   // Mudámos de 'service' para 'services' e acrescentámos []
  barber: Barber | "any" | null;
  date: string | null;   // ISO date string YYYY-MM-DD
  time: string | null;   // "HH:MM"
  name: string;
  phone: string;
  notes: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  barbers: Barber[];
  services: Service[];
}

// ─── CONSTANTS ────────────────────────────────────────────────────────────────

const TOTAL_STEPS = 6;

const STEP_LABELS = [
  "Localização",
  "Serviço",
  "Profissional",
  "Data & Hora",
  "Os seus dados",
  "Confirmação",
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("pt-PT", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function generateCalendarDays(year: number, month: number): (number | null)[] {
  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const startOffset = firstDay === 0 ? 6 : firstDay - 1; // Mon=0
  const cells: (number | null)[] = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  return cells;
}

function isoDate(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

// ─── CLOSE BUTTON ────────────────────────────────────────────────────────────

function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="absolute top-5 right-5 md:top-7 md:right-7 z-10 w-9 h-9 flex items-center justify-center border border-white/10 hover:border-white/40 text-white/30 hover:text-white transition-all duration-300"
      aria-label="Fechar"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    </button>
  );
}

// ─── PROGRESS BAR ─────────────────────────────────────────────────────────────

function ProgressBar({ step }: { step: number }) {
  return (
    <div className="w-full">
      {/* Step dots */}
      <div className="flex items-center gap-2 mb-3">
        {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
          <div
            key={i}
            className={`h-px flex-1 transition-all duration-500 ${
              i < step ? "bg-white" : i === step - 1 ? "bg-white/60" : "bg-white/15"
            }`}
          />
        ))}
      </div>
      {/* Step label */}
      <div className="flex items-center justify-between">
        <span className="text-white/30 text-[10px] tracking-[0.2em] uppercase">
          Passo {step} de {TOTAL_STEPS}
        </span>
        <span className="text-white/50 text-[10px] tracking-[0.15em] uppercase">
          {STEP_LABELS[step - 1]}
        </span>
      </div>
    </div>
  );
}

// ─── STEP 1: LOCATION ─────────────────────────────────────────────────────────

function StepLocation({ onSelect }: { onSelect: (loc: "lumiar") => void }) {
  return (
    <div>
      <h2 className="font-display text-3xl md:text-4xl font-light text-white mb-2">
        Qual a unidade?
      </h2>
      <p className="text-white/30 text-sm font-light mb-10">
        Escolha a loja mais conveniente para si.
      </p>

      <div className="grid grid-cols-2 gap-4">
        {/* Lumiar – active */}
        <button
          onClick={() => onSelect("lumiar")}
          className="group relative overflow-hidden border border-white/20 hover:border-white/60 p-8 text-left transition-all duration-500 hover:bg-white/5"
        >
          <div className="relative z-10">
            <div className="w-8 h-8 border border-white/20 flex items-center justify-center mb-6 group-hover:border-white/50 transition-colors duration-300">
              <div className="w-2 h-2 bg-white/60 group-hover:bg-white transition-colors duration-300" />
            </div>
            <p className="text-white text-lg font-light tracking-wide mb-1">Lumiar</p>
            <p className="text-white/30 text-xs font-light">Rua José Vilhena, 2B</p>
            <p className="text-white/30 text-xs font-light">Lisboa</p>
          </div>
          {/* Hover arrow */}
          <div className="absolute bottom-5 right-5 text-white/0 group-hover:text-white/50 transition-colors duration-300 text-lg">
            →
          </div>
        </button>

        {/* Laranjeiras – disabled */}
        <div className="relative border border-white/5 p-8 text-left opacity-40 cursor-not-allowed select-none">
          <div className="w-8 h-8 border border-white/10 flex items-center justify-center mb-6">
            <div className="w-2 h-2 bg-white/20" />
          </div>
          <p className="text-white/50 text-lg font-light tracking-wide mb-1">Laranjeiras</p>
          <p className="text-white/20 text-xs font-light">Lisboa</p>

          {/* Badge */}
          <div className="absolute top-4 right-4">
            <span className="text-[9px] tracking-[0.2em] uppercase bg-white/10 text-white/40 px-2.5 py-1 border border-white/10">
              A abrir em breve
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── STEP 3: BARBER ───────────────────────────────────────────────────────────

function StepBarber({
  barbers,
  selected,
  onSelect,
}: {
  barbers: Barber[];
  selected: Barber | null;
  onSelect: (b: Barber) => void;
}) {
  return (
    <div>
      <h2 className="font-display text-3xl md:text-4xl font-light text-white mb-2">
        Qual barbeiro?
      </h2>
      <p className="text-white/30 text-sm font-light mb-10">
        Selecione o barbeiro pretendido.
      </p>

      <ul className="space-y-2">
        {barbers.map((barber) => {
          const isSelected = selected?.id === barber.id;
          return (
            <li key={barber.id}>
              <button
                onClick={() => onSelect(barber)}
                className={`w-full flex items-center justify-between px-5 py-3 border transition-all duration-300 text-left group ${
                  isSelected
                    ? "border-white bg-white/5 text-white"
                    : "border-white/10 hover:border-white/30 text-white/60 hover:text-white/90"
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Quadrado de Seleção */}
                  <div
                    className={`w-3 h-3 border flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                      isSelected ? "border-white" : "border-white/20"
                    }`}
                  >
                    {isSelected && <div className="w-1.5 h-1.5 bg-white" />}
                  </div>

                  {/* FOTOGRAFIA BEM PEQUENINA */}
                  <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/10 bg-zinc-900">
                    <Image
                      src={`/team/${barber.id}.jpg`}
                      alt={barber.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Nome do Barbeiro */}
                  <div>
                    <p className="text-sm font-light tracking-wide">{barber.name}</p>
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// ─── STEP 2: SERVICE ──────────────────────────────────────────────────────────

function StepService({
  services,
  selectedServices,
  onToggle,
}: {
  services: Service[];
  selectedServices: Service[];
  onToggle: (s: Service) => void;
}) {
  return (
    <div className="flex flex-col h-full">
      <h2 className="font-display text-3xl md:text-4xl font-light text-white mb-2">Que serviços?</h2>
      <p className="text-white/30 text-sm font-light mb-8">Selecione um ou mais serviços.</p>

      <div className="flex-1 overflow-y-auto pr-2 space-y-2">
        {services.map((service) => {
          // Verifica se este serviço já está na lista de selecionados
          const isSelected = selectedServices.some(s => s.id === service.id);
          
          return (
            <button
              key={service.id}
              onClick={() => onToggle(service)} // Apenas liga/desliga, não muda de página
              className={`w-full flex items-center justify-between p-4 transition-all duration-300 text-left border ${
                isSelected ? "bg-white/10 border-white/40" : "bg-white/[0.02] border-white/5 hover:border-white/20"
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-black border border-white/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-[7px] text-white/40 font-bold">ALTA</span>
                </div>
                <div>
                  <p className={`text-sm font-light ${isSelected ? "text-white" : "text-white/70"}`}>{service.name}</p>
                  <p className="text-white/30 text-[10px] mt-1">{service.duration} min • {service.price}</p>
                </div>
              </div>
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${isSelected ? "bg-white border-white" : "border-white/20"}`}>
                {isSelected && <div className="w-2 h-2 bg-black rounded-full" />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── STEP 4: DATE & TIME ──────────────────────────────────────────────────────

function StepDateTime({
  selectedDate,
  selectedTime,
  onSelectDate,
  onSelectTime,
}: {
  selectedDate: Date | null;
  selectedTime: string | null;
  serviceDuration: number;
  barberId: string | null;
  onSelectDate: (d: Date) => void;
  onSelectTime: (t: string) => void;
}) {
  const [busySlots, setBusySlots] = useState<string[]>([]);

  // Sempre que mudar a data, pergunta à Google o que está ocupado
  useEffect(() => {
    if (selectedDate) {
      const dateStr = selectedDate.toISOString().split('T')[0];
      fetch(`/api/busy-slots?date=${dateStr}`)
        .then(res => res.json())
        .then(data => setBusySlots(data.busy || []))
        .catch(() => setBusySlots([]));
    }
  }, [selectedDate]);

  const timeSlots = useMemo(() => {
    if (!selectedDate) return [];
    const day = selectedDate.getDay(); 
    if (day === 0) return []; // Domingo fechado

    const slots = [];
    const endHour = day === 6 ? 19 : 20; 

    for (let hour = 9; hour < endHour; hour++) {
      slots.push(`${hour.toString().padStart(2, '0')}:00`);
      slots.push(`${hour.toString().padStart(2, '0')}:30`);
    }
    return slots;
  }, [selectedDate]);

  return (
    <div className="flex flex-col md:flex-row gap-10">
      <div className="flex-1 bg-white/[0.02] border border-white/5 p-4">
        <h3 className="text-white/40 text-[10px] uppercase tracking-widest mb-6 text-center">Selecionar Dia</h3>
        <input 
          type="date" 
          className="w-full bg-black border border-white/10 p-2 text-white"
          onChange={(e) => onSelectDate(new Date(e.target.value))}
        />
      </div>

      <div className="w-full md:w-48">
        <h3 className="text-white/40 text-[10px] uppercase tracking-widest mb-6">Horários Disponíveis</h3>
        <div className="grid grid-cols-3 md:grid-cols-1 gap-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
          {timeSlots.length > 0 ? (
            timeSlots
              .filter(time => !busySlots.includes(time)) // <--- FILTRO MÁGICO AQUI!
              .map((time) => (
                <button
                  key={time}
                  onClick={() => onSelectTime(time)}
                  className={`py-3 text-[11px] tracking-tighter border transition-all duration-300 ${
                    selectedTime === time 
                      ? "bg-white text-black border-white" 
                      : "bg-white/5 text-white/60 border-white/5 hover:border-white/20"
                  }`}
                >
                  {time}
                </button>
              ))
          ) : (
            <p className="text-white/20 text-xs italic text-center py-10">
              {selectedDate ? "Sem horários" : "Selecione um dia"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
// ─── STEP 5: CLIENT DATA ──────────────────────────────────────────────────────

function StepClientData({
  name,
  phone,
  notes,
  onChange,
}: {
  name: string;
  phone: string;
  notes: string;
  onChange: (field: "name" | "phone" | "notes", value: string) => void;
}) {
  return (
    <div>
      <h2 className="font-display text-3xl md:text-4xl font-light text-white mb-2">
        Os seus dados
      </h2>
      <p className="text-white/30 text-sm font-light mb-10">
        Precisamos apenas do essencial. Sem registos, sem passwords.
      </p>

      <div className="space-y-4">
        <div>
          <label className="text-white/30 text-[10px] tracking-[0.25em] uppercase block mb-2">
            Nome *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => onChange("name", e.target.value)}
            placeholder="O seu nome completo"
            className="w-full bg-transparent border border-white/15 focus:border-white/50 outline-none px-4 py-3.5 text-white text-sm font-light placeholder-white/15 transition-colors duration-300"
          />
        </div>

        <div>
          <label className="text-white/30 text-[10px] tracking-[0.25em] uppercase block mb-2">
            Telemóvel *
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => onChange("phone", e.target.value)}
            placeholder="+351 9XX XXX XXX"
            className="w-full bg-transparent border border-white/15 focus:border-white/50 outline-none px-4 py-3.5 text-white text-sm font-light placeholder-white/15 transition-colors duration-300"
          />
        </div>

        <div>
          <label className="text-white/30 text-[10px] tracking-[0.25em] uppercase block mb-2">
            Notas{" "}
            <span className="text-white/15">(opcional)</span>
          </label>
          <textarea
            value={notes}
            onChange={(e) => onChange("notes", e.target.value)}
            placeholder="Alguma preferência ou pedido especial..."
            rows={3}
            className="w-full bg-transparent border border-white/15 focus:border-white/50 outline-none px-4 py-3.5 text-white text-sm font-light placeholder-white/15 transition-colors duration-300 resize-none"
          />
        </div>
      </div>

      <p className="text-white/15 text-[11px] mt-6 leading-relaxed">
        Os seus dados são usados apenas para a gestão da marcação e não serão partilhados com terceiros.
      </p>
    </div>
  );
}

// ─── SUMMARY ROW ──────────────────────────────────────────────────────────────

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-5 py-3 bg-white/[0.02] flex justify-between items-center">
      <span className="text-white/30 text-[10px] tracking-[0.15em] uppercase">{label}</span>
      <span className="text-white/80 text-sm font-light">{value}</span>
    </div>
  );
}

// ─── STEP 6: CONFIRMATION ─────────────────────────────────────────────────────

function StepConfirmation({
  booking,
  onConfirm,
  confirmed,
  loading,
  error,
}: {
  booking: BookingData;
  barbers: Barber[];
  onConfirm: () => void;
  confirmed: boolean;
  loading: boolean;
  error: string | null;
}) {
  const barberName =
    booking.barber === "any"
      ? "Qualquer Barbeiro Disponível"
      : typeof booking.barber === "object" && booking.barber !== null
      ? booking.barber.name
      : "—";

  // Cálculo do Total
  const totalPrice = booking.services.reduce((acc, s) => acc + parseFloat(s.price.replace('€', '').trim()), 0);
  const totalDuration = booking.services.reduce((acc, s) => acc + (s.duration || 0), 0);

  if (confirmed) {
    return (
      <div className="text-center py-8">
        <div className="w-14 h-14 border border-white/30 flex items-center justify-center mx-auto mb-6">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M20 6L9 17l-5-5" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="font-display text-3xl font-light text-white mb-3">Marcação Confirmada</h2>
        <p className="text-white/40 text-sm font-light max-w-xs mx-auto leading-relaxed">
          O seu agendamento foi registado. Até breve, <span className="text-white/70">{booking.name}</span>.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="font-display text-3xl md:text-4xl font-light text-white mb-2">Confirmação</h2>
      <p className="text-white/30 text-sm font-light mb-8">Reveja os detalhes antes de confirmar.</p>

      <div className="border border-white/10 divide-y divide-white/5 mb-8">
        <SummaryRow label="Localização" value="Lumiar" />
        
        {/* Lista de todos os serviços */}
        <div className="px-5 py-3 bg-white/[0.02]">
           <span className="text-white/30 text-[10px] tracking-[0.15em] uppercase block mb-2">Serviços</span>
           {booking.services.map((s) => (
             <div key={s.id} className="flex justify-between items-center mb-1">
               <span className="text-white/80 text-xs font-light">{s.name}</span>
               <span className="text-white/50 text-xs font-light">{s.price}</span>
             </div>
           ))}
        </div>

        <SummaryRow label="Total" value={`${totalPrice}€ (${totalDuration} min)`} />
        <SummaryRow label="Profissional" value={barberName} />
        <SummaryRow label="Data" value={booking.date ? formatDate(booking.date) : "—"} />
        <SummaryRow label="Hora" value={booking.time ?? "—"} />
        <SummaryRow label="Cliente" value={`${booking.name} (${booking.phone})`} />
      </div>

      {error && (
        <div className="border border-red-500/30 bg-red-500/5 px-4 py-3 mb-4 text-center">
          <p className="text-red-400 text-xs">{error}</p>
        </div>
      )}

      <button
        onClick={onConfirm}
        disabled={loading}
        className="w-full py-4 bg-white text-black text-xs tracking-[0.3em] uppercase font-medium transition-opacity duration-300 disabled:opacity-50 hover:opacity-90"
      >
        {loading ? "A Confirmar..." : "Confirmar Marcação"}
      </button>
    </div>
  );
}
// ─── MAIN MODAL ───────────────────────────────────────────────────────────────

// ─── MAIN MODAL ───────────────────────────────────────────────────────────────

export default function BookingModal({ open, onClose, barbers, services }: Props) {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState<BookingData>({
    location: null,
    services: [], 
    barber: null,
    date: null,
    time: null,
    name: "",
    phone: "",
    notes: "",
  });
  const [confirmed, setConfirmed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Bloquear scroll do fundo quando modal está aberto
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const handleClose = useCallback(() => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setBooking({
        location: null,
        services: [],
        barber: null,
        date: null,
        time: null,
        name: "",
        phone: "",
        notes: "",
      });
      setConfirmed(false);
      setSubmitting(false);
      setSubmitError(null);
    }, 400);
  }, [onClose]);

  // Validação para ativar o botão "Próximo"
  const canProceed = () => {
    switch (step) {
      case 1: return booking.location !== null;
      case 2: return booking.services.length > 0;
      case 3: return booking.barber !== null;
      case 4: return booking.date !== null && booking.time !== null && booking.time !== "";
      case 5: return booking.name.trim().length > 1 && booking.phone.trim().length >= 9;
      case 6: return !confirmed;
      default: return false;
    }
  };

  const goNext = () => { if (step < 6 && canProceed()) setStep((s) => s + 1); };
  const goBack = () => { if (step > 1) setStep((s) => s - 1); };

  // ENVIO PARA O GOOGLE CALENDAR
  const handleConfirm = async () => {
    setSubmitting(true);
    setSubmitError(null);

    const barberName = booking.barber === "any" ? "Qualquer Barbeiro" : (booking.barber as Barber)?.name;

    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          location: booking.location,
          services: booking.services, 
          barberId: barberName,
          date: booking.date,
          time: booking.time,
          clientName: booking.name,
          clientPhone: booking.phone,
          notes: booking.notes,
        }),
      });

      if (!res.ok) throw new Error("Erro ao confirmar na Google.");
      setConfirmed(true);
    } catch (err: any) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm" onClick={handleClose} />
      <div className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none">
        <div className="relative w-full max-w-2xl max-h-[90vh] bg-[#0d0d0d] border border-white/10 overflow-hidden flex flex-col pointer-events-auto">
          <CloseButton onClick={handleClose} />

          <div className="px-6 md:px-10 pt-8 pb-6 border-b border-white/5">
            <div className="flex items-center gap-4 mb-6">
              <Image src="/logo/logo.jpg" alt="ALTA" width={90} height={36} className="h-8 w-auto object-contain opacity-80" />
              <div className="w-px h-5 bg-white/10" />
              <span className="text-white/20 text-[10px] tracking-[0.3em] uppercase">Agendamento</span>
            </div>
            <ProgressBar step={step} />
          </div>

          <div className="flex-1 overflow-y-auto px-6 md:px-10 py-8">
            {step === 1 && <StepLocation onSelect={(loc) => { setBooking(b => ({ ...b, location: loc })); setTimeout(() => setStep(2), 200); }} />}
            
            {step === 2 && (
              <StepService 
                services={services} 
                selectedServices={booking.services} 
                onToggle={(s) => {
                  const exists = booking.services.find(item => item.id === s.id);
                  if (exists) setBooking(b => ({ ...b, services: b.services.filter(i => i.id !== s.id) }));
                  else setBooking(b => ({ ...b, services: [...b.services, s] }));
                }} 
              />
            )}

 {step === 3 && (
  <StepBarber 
    barbers={barbers} 
    selected={typeof booking.barber === "object" ? (booking.barber as Barber) : null} 
    onSelect={(b) => { 
      // APENAS guarda o barbeiro, o cliente agora clica em "Próximo"
      setBooking(bk => ({ ...bk, barber: b })); 
    }} 
  />
)}

            {step === 4 && (
              <StepDateTime
                selectedDate={booking.date ? new Date(booking.date) : null}
                selectedTime={booking.time}
                serviceDuration={booking.services.reduce((acc, s) => acc + (s.duration || 30), 0)}
                barberId={typeof booking.barber === "object" && booking.barber !== null ? (booking.barber as Barber).id : "any"}
                onSelectDate={(d) => setBooking(b => ({ ...b, date: isoDate(d.getFullYear(), d.getMonth(), d.getDate()) }))}
                onSelectTime={(t) => setBooking(b => ({ ...b, time: t }))}
              />
            )}
            
            {step === 5 && <StepClientData name={booking.name} phone={booking.phone} notes={booking.notes} onChange={(field, value) => setBooking(b => ({ ...b, [field]: value }))} />}
            
            {step === 6 && <StepConfirmation booking={booking} barbers={barbers} onConfirm={handleConfirm} confirmed={confirmed} loading={submitting} error={submitError} />}
          </div>

          <div className="px-6 md:px-10 py-4 border-t border-white/5 flex items-center justify-between gap-3">
            <button 
              onClick={goBack} 
              disabled={step === 1 || confirmed} 
              className="px-6 py-2.5 border border-white/10 text-white/50 hover:text-white hover:border-white/30 text-xs tracking-[0.2em] uppercase disabled:opacity-30 transition-all duration-300"
            >
              Voltar
            </button>
            {step < 6 && !confirmed ? (
              <button 
                onClick={goNext} 
                disabled={!canProceed()} 
                className="px-6 py-2.5 bg-white text-black text-xs tracking-[0.2em] uppercase font-medium disabled:opacity-50 hover:opacity-90 transition-opacity duration-300"
              >
                Próximo
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </>
  );
}