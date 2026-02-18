
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ClientBookingView: React.FC = () => {
  const navigate = useNavigate();
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);

  // Simula buscar horários já agendados
  useEffect(() => {
    const saved = localStorage.getItem('barber_appointments');
    if (saved) {
      const appointments = JSON.parse(saved);
      setBookedTimes(appointments.map((a: any) => a.time));
    }
  }, []);

  const timeSlots = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
    '17:00', '17:30', '18:00', '18:30', '19:00'
  ];

  const handleConfirm = () => {
    if (!selectedTime) return;

    // Salva no "banco de dados" compartilhado (localStorage)
    const newAppointment = {
      id: Math.random().toString(36).substr(2, 9),
      time: selectedTime,
      clientName: 'Carlos Silva (Cliente)',
      service: 'Corte VIP',
      status: 'confirmed'
    };

    const current = localStorage.getItem('barber_appointments');
    const list = current ? JSON.parse(current) : [];
    list.push(newAppointment);
    localStorage.setItem('barber_appointments', JSON.stringify(list));

    setShowSuccess(true);
    setTimeout(() => {
      navigate('/client-home');
    }, 2000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark pb-20">
      <header className="px-6 py-6 border-b border-[#39282b] bg-surface-dark/50 flex items-center gap-4">
        <button onClick={() => navigate('/queue')} className="text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div>
          <h1 className="text-white font-bold text-lg">Escolha o Horário</h1>
          <p className="text-gold text-[10px] font-bold uppercase tracking-widest">João Barbeiro • Amanhã</p>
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
                className={`py-4 rounded-xl border text-sm font-bold transition-all flex flex-col items-center gap-1 ${
                  isBooked 
                    ? 'bg-neutral-900 border-neutral-800 text-neutral-700 opacity-50' 
                    : isSelected
                    ? 'bg-gold border-gold text-background-dark scale-105 shadow-lg shadow-gold/20'
                    : 'bg-surface-dark border-[#39282b] text-white hover:border-gold/50'
                }`}
              >
                {time}
                <span className="text-[8px] uppercase tracking-tighter">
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
          className={`w-full py-4 rounded-xl font-black uppercase tracking-widest text-sm shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2 ${
            selectedTime 
              ? 'bg-gold text-background-dark' 
              : 'bg-neutral-800 text-neutral-600 border border-neutral-700'
          }`}
        >
          {showSuccess ? (
            <>
              <span className="material-symbols-outlined">check_circle</span>
              Agendado!
            </>
          ) : (
            <>
              Confirmar para {selectedTime || '--:--'}
            </>
          )}
        </button>
      </div>

      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md">
           <div className="text-center animate-in zoom-in duration-300">
              <div className="h-24 w-24 bg-gold rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(197,160,89,0.4)]">
                <span className="material-symbols-outlined text-background-dark text-5xl font-bold">event_available</span>
              </div>
              <h2 className="text-2xl font-black text-white uppercase italic tracking-wider">Sucesso!</h2>
              <p className="text-neutral-400 mt-2">Seu horário foi reservado.</p>
           </div>
        </div>
      )}
    </div>
  );
};

export default ClientBookingView;
