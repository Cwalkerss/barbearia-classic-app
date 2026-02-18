
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

interface Appointment {
  id: string;
  time: string;
  date: string; // Formato YYYY-MM-DD
  clientName: string;
  service: string;
  status: 'confirmed' | 'pending' | 'completed';
  isVip?: boolean;
}

interface AgendaViewProps {
  onLogout: () => void;
}

const AgendaView: React.FC<AgendaViewProps> = ({ onLogout }) => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  const [newName, setNewName] = useState('');
  const [selectedTime, setSelectedTimeForm] = useState('09:00');
  const [selectedService, setSelectedService] = useState('Cabelo');
  
  const dateInputRef = useRef<HTMLInputElement>(null);

  const serviceOptions = [
    { name: 'Cabelo', price: 60.00 },
    { name: 'Barba', price: 45.00 },
    { name: 'Combo', price: 95.00 },
  ];

  const timeSlots = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', 
    '12:00', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00',
    '16:30', '17:00', '17:30', '18:00', '18:30', '19:00'
  ];

  const handleBack = () => {
    navigate('/queue');
  };

  const formatDateISO = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  useEffect(() => {
    const loadAppointments = () => {
      const saved = localStorage.getItem('barber_appointments');
      const currentISO = formatDateISO(selectedDate);
      let list: Appointment[] = saved ? JSON.parse(saved) : [];
      const filtered = list.filter(a => a.date === currentISO);
      setAppointments(filtered);
    };

    loadAppointments();
    window.addEventListener('storage', loadAppointments);
    return () => window.removeEventListener('storage', loadAppointments);
  }, [selectedDate]);

  const getWeekDays = (baseDate: Date) => {
    const days = [];
    const startOfWeek = new Date(baseDate);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1); 
    startOfWeek.setDate(diff);
    for (let i = 0; i < 7; i++) {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      days.push({
        label: d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', ''),
        date: d.getDate(),
        fullDate: d
      });
    }
    return days;
  };

  const weekDays = getWeekDays(selectedDate);

  const handleAddAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const newApp: Appointment = {
      id: Math.random().toString(36).substr(2, 9),
      time: selectedTime,
      date: formatDateISO(selectedDate),
      clientName: newName,
      service: selectedService,
      status: 'confirmed'
    };
    const saved = localStorage.getItem('barber_appointments');
    const list = saved ? JSON.parse(saved) : [];
    list.push(newApp);
    localStorage.setItem('barber_appointments', JSON.stringify(list));
    setAppointments(prev => [...prev, newApp]);
    setIsAddModalOpen(false);
    setNewName('');
    window.dispatchEvent(new Event('storage'));
  };

  const monthYear = selectedDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

  return (
    <div className="flex flex-col min-h-screen pb-28">
      <header className="sticky top-0 z-30 bg-background-dark/95 backdrop-blur-md border-b border-[#39282b]">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={handleBack} className="h-10 w-10 rounded-full bg-surface-dark/50 flex items-center justify-center text-white border border-white/10">
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <div className="capitalize">
              <h1 className="text-xl font-bold text-white">Agenda</h1>
              <p className="text-[10px] text-gold font-bold uppercase tracking-[0.2em]">{monthYear}</p>
            </div>
          </div>
          <button onClick={() => dateInputRef.current?.showPicker()} className="h-10 w-10 rounded-full bg-surface-dark flex items-center justify-center text-white border border-[#39282b]">
            <span className="material-symbols-outlined">calendar_month</span>
            <input type="date" ref={dateInputRef} onChange={(e) => setSelectedDate(new Date(e.target.value + 'T00:00:00'))} className="absolute inset-0 opacity-0 pointer-events-none" />
          </button>
        </div>

        <div className="px-2 pb-4 flex justify-between gap-1 overflow-x-auto hide-scrollbar">
          {weekDays.map((day, idx) => {
            const isSelected = day.fullDate.toDateString() === selectedDate.toDateString();
            return (
              <button key={idx} onClick={() => setSelectedDate(day.fullDate)} className={`flex flex-col items-center justify-center min-w-[54px] py-3 rounded-xl transition-all ${isSelected ? 'bg-gold text-background-dark' : 'text-neutral-500'}`}>
                <span className="text-[10px] uppercase font-black mb-1">{day.label}</span>
                <span className="text-lg font-bold">{day.date}</span>
              </button>
            );
          })}
        </div>
      </header>

      <main className="flex-1 px-4 py-6">
        <div className="relative">
          <div className="absolute left-[45px] top-0 bottom-0 w-px bg-neutral-800"></div>
          <div className="space-y-8">
            {timeSlots.map((slot) => {
              const appointment = appointments.find(a => a.time === slot);
              return (
                <div key={slot} className="relative flex items-start gap-6">
                  <div className="w-12 text-right pt-1">
                    <span className={`text-[11px] font-bold ${appointment ? 'text-white' : 'text-neutral-600'}`}>{slot}</span>
                  </div>
                  <div className={`mt-2.5 h-2.5 w-2.5 rounded-full z-10 ring-4 ring-background-dark ${appointment ? 'bg-red-500' : 'bg-green-500'}`}></div>
                  <div className="flex-1">
                    {appointment ? (
                      <div className="bg-surface-dark border border-red-500/30 p-4 rounded-xl shadow-lg border-l-4 border-l-red-500">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-sm font-bold text-white">{appointment.clientName}</h3>
                            <p className="text-xs text-neutral-400">{appointment.service}</p>
                          </div>
                          <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded bg-red-500/10 text-red-500 border border-red-500/20">Ocupado</span>
                        </div>
                      </div>
                    ) : (
                      <button onClick={() => { setSelectedTimeForm(slot); setIsAddModalOpen(true); }} className="w-full flex items-center justify-between bg-surface-dark/20 border border-green-500/20 p-3 rounded-xl hover:bg-green-500/5 transition-all border-l-4 border-l-green-500">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-green-500/70">Horário Disponível</span>
                        <span className="material-symbols-outlined text-green-500 text-lg">add_circle</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <form onSubmit={handleAddAppointment} className="bg-surface-dark w-full max-w-[400px] rounded-2xl border border-gold/20 p-6">
            <h2 className="text-white text-xl font-bold mb-4">Agendar para {selectedTime}</h2>
            <input autoFocus required value={newName} onChange={e => setNewName(e.target.value)} placeholder="Nome do Cliente" className="w-full bg-background-dark border border-[#39282b] text-white p-4 rounded-xl mb-4 outline-none focus:border-gold" />
            <select value={selectedService} onChange={e => setSelectedService(e.target.value)} className="w-full bg-background-dark border border-[#39282b] text-white p-4 rounded-xl mb-6 outline-none focus:border-gold appearance-none">
              {serviceOptions.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
            </select>
            <div className="flex gap-3">
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 py-3 text-neutral-400 font-bold uppercase text-xs">Cancelar</button>
              <button type="submit" className="flex-1 py-3 bg-gold text-background-dark rounded-xl font-bold uppercase text-xs">Confirmar</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AgendaView;
