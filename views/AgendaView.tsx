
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
  
  // Estados do formulário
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

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  // Formata data para YYYY-MM-DD para comparação no localStorage
  const formatDateISO = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  // Carrega agendamentos do localStorage toda vez que a data mudar
  useEffect(() => {
    const loadAppointments = () => {
      const saved = localStorage.getItem('barber_appointments');
      const currentISO = formatDateISO(selectedDate);
      
      let list: Appointment[] = [];
      if (saved) {
        list = JSON.parse(saved);
      }

      // Adiciona mocks se a lista estiver vazia para o exemplo, mas apenas para a data de hoje
      if (list.length === 0 && currentISO === formatDateISO(new Date())) {
        const mocks: Appointment[] = [
          { id: 'mock-1', time: '09:00', date: currentISO, clientName: 'Roberto Almeida', service: 'Corte Degradê', status: 'completed' },
          { id: 'mock-2', time: '10:30', date: currentISO, clientName: 'Lucas Mendes', service: 'Barba + Sobrancelha', status: 'confirmed', isVip: true },
        ];
        list = mocks;
      }

      // Filtra apenas agendamentos da data selecionada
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

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = new Date(e.target.value + 'T00:00:00');
    if (!isNaN(newDate.getTime())) {
      setSelectedDate(newDate);
    }
  };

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
  };

  const monthYear = selectedDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

  return (
    <div className="flex flex-col min-h-screen pb-28">
      {/* Header Fixo */}
      <header className="sticky top-0 z-30 bg-background-dark/95 backdrop-blur-md border-b border-[#39282b]">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={handleLogout}
              className="h-10 w-10 rounded-full bg-surface-dark/50 flex items-center justify-center text-primary border border-primary/20 hover:bg-primary hover:text-white transition-all"
              title="Sair do sistema"
            >
              <span className="material-symbols-outlined text-[20px]">logout</span>
            </button>
            <div className="capitalize">
              <h1 className="text-xl font-bold text-white tracking-tight">Agenda</h1>
              <p className="text-[10px] text-gold font-bold uppercase tracking-[0.2em]">{monthYear}</p>
            </div>
          </div>
          <div className="relative">
            <input 
              type="date" 
              ref={dateInputRef}
              onChange={handleDateChange}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
            <button 
              onClick={() => dateInputRef.current?.showPicker()}
              className="h-10 w-10 rounded-full bg-surface-dark flex items-center justify-center text-white border border-[#39282b] hover:bg-gold hover:text-background-dark transition-all"
            >
              <span className="material-symbols-outlined">calendar_month</span>
            </button>
          </div>
        </div>

        {/* Seletor de Dias da Semana */}
        <div className="px-2 pb-4 flex justify-between gap-1 overflow-x-auto hide-scrollbar">
          {weekDays.map((day, idx) => {
            const isSelected = day.fullDate.toDateString() === selectedDate.toDateString();
            return (
              <button
                key={idx}
                onClick={() => setSelectedDate(day.fullDate)}
                className={`flex flex-col items-center justify-center min-w-[54px] py-3 rounded-xl transition-all ${
                  isSelected 
                  ? 'bg-gold text-background-dark shadow-lg shadow-gold/20 scale-105' 
                  : 'bg-transparent text-neutral-500 hover:text-white'
                }`}
              >
                <span className={`text-[10px] uppercase font-black tracking-tighter mb-1 ${isSelected ? 'text-background-dark/70' : ''}`}>
                  {day.label}
                </span>
                <span className="text-lg font-bold">{day.date}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Timeline Content */}
      <main className="flex-1 px-4 py-6">
        <div className="relative">
          <div className="absolute left-[45px] top-0 bottom-0 w-px bg-neutral-800"></div>

          <div className="space-y-8">
            {timeSlots.map((slot) => {
              const appointment = appointments.find(a => a.time === slot);
              return (
                <div key={slot} className="relative flex items-start gap-6 group">
                  <div className="w-12 text-right pt-1">
                    <span className={`text-[11px] font-bold tabular-nums tracking-tighter ${appointment ? 'text-white' : 'text-neutral-600'}`}>
                      {slot}
                    </span>
                  </div>

                  <div className={`mt-2.5 h-2.5 w-2.5 rounded-full z-10 ring-4 ring-background-dark ${
                    appointment 
                      ? (appointment.status === 'completed' ? 'bg-green-500' : 'bg-gold') 
                      : 'bg-neutral-800'
                  }`}></div>

                  <div className="flex-1 min-h-[30px]">
                    {appointment ? (
                      <div className={`relative p-4 rounded-xl border transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
                        appointment.status === 'completed' 
                          ? 'bg-surface-dark/40 border-neutral-800 opacity-60' 
                          : 'bg-surface-dark border-[#39282b] shadow-xl'
                      }`}>
                        {appointment.isVip && (
                          <div className="absolute top-0 right-0 bg-gold px-2 py-0.5 rounded-bl-lg rounded-tr-lg">
                            <span className="text-[8px] font-black uppercase text-background-dark">VIP</span>
                          </div>
                        )}
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-sm font-bold text-white mb-1">{appointment.clientName}</h3>
                            <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                              <span className="material-symbols-outlined text-[14px] text-gold">content_cut</span>
                              {appointment.service}
                            </div>
                          </div>
                          <div className="flex flex-col items-end gap-2">
                             <StatusBadge status={appointment.status} />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="group-hover:translate-x-1 transition-transform pt-1">
                        <button 
                          onClick={() => {
                            setSelectedTimeForm(slot);
                            setIsAddModalOpen(true);
                          }}
                          className="text-[10px] font-bold uppercase tracking-widest text-neutral-700 hover:text-gold flex items-center gap-2"
                        >
                          <span className="material-symbols-outlined text-[16px]">add_circle</span>
                          Disponível
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Modal e Botão FAB omitidos para brevidade, mantidos do estado anterior */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <form onSubmit={handleAddAppointment} className="bg-surface-dark w-full max-w-[400px] rounded-2xl border border-gold/20 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-white/5 bg-gradient-to-r from-gold/10 to-transparent">
              <h2 className="text-gold text-xs font-bold uppercase tracking-widest mb-1">Agendar Horário</h2>
              <p className="text-white text-xl font-bold">Novo Agendamento</p>
            </div>
            <div className="p-6 space-y-5">
              <div className="space-y-2">
                <label className="text-neutral-400 text-xs font-bold uppercase tracking-wider">Nome do Cliente</label>
                <input 
                  autoFocus required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Ex: Roberto Carlos"
                  className="w-full bg-background-dark border border-[#39282b] text-white p-4 rounded-xl focus:border-gold outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-neutral-400 text-xs font-bold uppercase tracking-wider">Horário</label>
                  <select 
                    value={selectedTime}
                    onChange={(e) => setSelectedTimeForm(e.target.value)}
                    className="w-full bg-background-dark border border-[#39282b] text-white p-4 rounded-xl focus:border-gold outline-none appearance-none"
                  >
                    {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-neutral-400 text-xs font-bold uppercase tracking-wider">Serviço</label>
                  <select 
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full bg-background-dark border border-[#39282b] text-white p-4 rounded-xl focus:border-gold outline-none appearance-none"
                  >
                    {serviceOptions.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
                  </select>
                </div>
              </div>
            </div>
            <div className="p-6 pt-0 flex gap-3">
              <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 px-4 py-3 rounded-xl border border-[#39282b] text-neutral-400 font-bold uppercase text-xs">Cancelar</button>
              <button type="submit" className="flex-1 px-4 py-3 rounded-xl bg-gold text-background-dark font-bold uppercase text-xs">Salvar</button>
            </div>
          </form>
        </div>
      )}

      <button onClick={() => setIsAddModalOpen(true)} className="fixed bottom-28 right-6 h-14 w-14 rounded-full bg-gold text-background-dark shadow-2xl flex items-center justify-center z-40 border-4 border-background-dark">
        <span className="material-symbols-outlined text-3xl font-bold">add</span>
      </button>
    </div>
  );
};

const StatusBadge: React.FC<{ status: 'confirmed' | 'pending' | 'completed' }> = ({ status }) => {
  const configs = {
    confirmed: { label: 'Confirmado', class: 'bg-blue-500/10 text-blue-400 border-blue-500/30' },
    pending: { label: 'Pendente', class: 'bg-orange-500/10 text-orange-400 border-orange-500/30' },
    completed: { label: 'Concluído', class: 'bg-green-500/10 text-green-400 border-green-500/30' },
  };
  const config = configs[status];
  return <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded border ${config.class}`}>{config.label}</span>;
};

export default AgendaView;
