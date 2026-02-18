
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ClientBookingView: React.FC = () => {
  const navigate = useNavigate();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const loadAppointments = () => {
      const saved = localStorage.getItem('barber_appointments');
      if (saved) {
        const appointments = JSON.parse(saved);
        // Filtra os agendamentos salvos para o "amanhã" simulado (conforme mock original)
        // Em um app real, aqui buscaria pela data selecionada
        setBookedTimes(appointments.map((a: any) => a.time));
      }
    };

    loadAppointments();
    window.addEventListener('storage', loadAppointments);
    return () => window.removeEventListener('storage', loadAppointments);
  }, []);

  const timeSlots = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
    '17:00', '17:30', '18:00', '18:30', '19:00'
  ];

  const handleConfirm = () => {
    if (!selectedTime) return;
    const newAppointment = {
      id: Math.random().toString(36).substr(2, 9),
      time: selectedTime,
      date: new Date().toISOString().split('T')[0], // Hoje (para teste)
      clientName: 'Carlos Silva (Cliente)',
      service: 'Corte VIP',
      status: 'confirmed'
    };
    const current = localStorage.getItem('barber_appointments');
    const list = current ? JSON.parse(current) : [];
    list.push(newAppointment);
    localStorage.setItem('barber_appointments', JSON.stringify(list));
    window.dispatchEvent(new Event('storage'));
    setShowSuccess(true);
    setTimeout(() => { navigate('/client-home'); }, 2000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark pb-20">
      <header className="px-6 py-6 border-b border-[#39282b] bg-surface-dark/50 flex items-center gap-4">
        <button onClick={() => navigate('/queue')} className="text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div>
          <h1 className="text-white font-bold text-lg">Escolha o Horário</h1>
          <p className="text-gold text-[10px] font-bold uppercase tracking-widest">João Barbeiro • Status da Agenda</p>
        </div>
      </header>

      <main className="flex-1 p-6">
        <div className="grid grid-cols-3 gap-3">
          {timeSlots.map((time) => {
            const isBooked = bookedTimes.includes(time);
            const isSelected = selectedTime === time;

            return (
              <button
                key={time}
                disabled={isBooked}
                onClick={() => setSelectedTime(time)}
                className={`py-4 rounded-xl border text-[11px] font-black transition-all flex flex-col items-center gap-1 shadow-md ${
                  isBooked 
                    ? 'bg-red-600/20 border-red-600/40 text-red-500 opacity-60' 
                    : isSelected
                    ? 'bg-gold border-gold text-background-dark scale-105 shadow-gold/20'
                    : 'bg-green-600/10 border-green-600/30 text-green-500 hover:bg-green-600/20'
                }`}
              >
                {time}
                <span className="text-[8px] uppercase tracking-tighter font-bold">
                  {isBooked ? 'Ocupado' : 'Disponível'}
                </span>
              </button>
            );
          })}
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background-dark to-transparent">
        <button
          disabled={!selectedTime || showSuccess}
          onClick={handleConfirm}
          className={`w-full py-4 rounded-xl font-black uppercase tracking-widest text-sm shadow-xl transition-all ${
            selectedTime ? 'bg-gold text-background-dark' : 'bg-neutral-800 text-neutral-600'
          }`}
        >
          {showSuccess ? 'Agendado com Sucesso!' : `Agendar para ${selectedTime || '--:--'}`}
        </button>
      </div>
    </div>
  );
};

export default ClientBookingView;
