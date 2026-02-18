
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QueueItem } from '../types';

interface QueueViewProps {
  onLogout: () => void;
}

const QueueView: React.FC<QueueViewProps> = ({ onLogout }) => {
  const navigate = useNavigate();
  
  const [activeService, setActiveService] = useState<QueueItem | null>({
    id: '1',
    name: 'Carlos Silva',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCiUUE6euHZmfp8AA-6FYx7hj6I5ia84AEJmZKxMDuyYNck0fV9k9jzE3STwylaowD7DVAC_3y8a2IbnAuoqPs6MpKDeyObEqqzhN-It5iMD32JKx0T6eztM0nbnuxF8vgiZ02SKxdndhK4N-nuvsjVFIxo8UArNzOjBD5iHStRManxrJNqJqbvnSnDUE1BsCgwjiDC9nFnqANRJSuJOhAjSRCU_RmUNm8q7yyKxfFjXE64-TOUHibW92QEiv5bzfHp6hJsw0dYds4',
    service: 'Corte + Barba VIP',
    price: 85.00,
    arrivalTime: '14:45',
    status: 'active',
    chair: 'Cadeira 1',
    barber: 'João Barbeiro',
    delayMinutes: 5
  });

  const [waitingList, setWaitingList] = useState<QueueItem[]>([
    {
      id: '2',
      name: 'Roberto Almeida',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfBR-eAXB_CuI7mglOTAqvJCLFRBfjMqXBBZY8fe6ZxLSotHwALTjkcvX2q1cwP7G9jMt1qol7QKVGSzwpzjVctFlFSBRfE5JfvkB41kszfXaSvekUQyqC1v7OwOhP9PxyUX6cFeLDYwhTlKP81hJTZrURr00mAy7RbGgqNiA2f1pxp4Aa_HpdERAKUAuuyzC9FCdcjo9xy6FC6JOu9B6ARxlifdF-zt5uRrarj1RQeiEhP_gwYswkZJuNvzNHUZkfhitmJ7rs8e8',
      service: 'Corte Simples',
      price: 60.00,
      arrivalTime: '15:15',
      status: 'waiting',
      waitMinutes: 15
    },
    {
      id: '3',
      name: 'Lucas Mendes',
      avatar: 'https://ui-avatars.com/api/?name=Lucas+Mendes&background=39282b&color=fff',
      service: 'Barba',
      price: 45.00,
      arrivalTime: '15:30',
      status: 'waiting',
      waitMinutes: 30
    }
  ]);

  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isManualAddModalOpen, setIsManualAddModalOpen] = useState(false);
  const [newClientName, setNewClientName] = useState('');
  const [selectedService, setSelectedService] = useState('Cabelo');
  const [notification, setNotification] = useState<string | null>(null);

  const serviceOptions = [
    { name: 'Cabelo', price: 60.00, color: '#D4AF37' },
    { name: 'Barba', price: 45.00, color: '#d41132' },
    { name: 'Combo', price: 95.00, color: '#39282b' },
  ];

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleFinalize = () => {
    if (!activeService) return;
    showNotification(`Atendimento de ${activeService.name} finalizado!`);
    setActiveService(null);
    setTimeout(() => {
      if (waitingList.length > 0) {
        const next = waitingList[0];
        setActiveService({ ...next, status: 'active', chair: 'Cadeira 1', barber: 'João Barbeiro', delayMinutes: 0 });
        setWaitingList(prev => prev.slice(1));
      }
    }, 1000);
  };

  const handleStartService = (id: string) => {
    if (activeService) { 
      showNotification("Já existe um cliente em atendimento!"); 
      return; 
    }
    const client = waitingList.find(c => c.id === id);
    if (client) {
      setActiveService({ ...client, status: 'active', chair: 'Cadeira 1', barber: 'João Barbeiro', delayMinutes: 0 });
      setWaitingList(prev => prev.filter(c => c.id !== id));
      showNotification(`Iniciando atendimento de ${client.name}`);
    }
  };

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName.trim()) return;
    const now = new Date();
    const arrivalTime = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const serviceInfo = serviceOptions.find(s => s.name === selectedService);
    const newClient: QueueItem = {
      id: Math.random().toString(36).substr(2, 9),
      name: newClientName,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(newClientName)}&background=39282b&color=fff`,
      service: serviceInfo?.name || 'Corte',
      price: serviceInfo?.price || 60.00,
      arrivalTime: arrivalTime,
      status: 'waiting',
      waitMinutes: 0
    };
    setWaitingList(prev => [...prev, newClient]);
    setNewClientName('');
    setIsManualAddModalOpen(false);
    showNotification(`${newClientName} adicionado à fila!`);
  };

  return (
    <div className="flex flex-col min-h-screen pb-32 relative">
      {notification && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-gold text-background-dark px-6 py-3 rounded-full font-bold shadow-2xl text-sm uppercase">
          {notification}
        </div>
      )}

      <header className="sticky top-0 z-20 bg-background-dark/95 backdrop-blur-md border-b border-[#39282b]">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={handleLogout}
              className="h-10 w-10 rounded-full bg-surface-dark/50 flex items-center justify-center text-primary border border-primary/20 hover:bg-primary hover:text-white transition-all"
            >
              <span className="material-symbols-outlined text-[20px]">logout</span>
            </button>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">Fila</h1>
              <p className="text-[10px] text-[#b99da1] font-bold uppercase tracking-widest">Barbearia Clássica</p>
            </div>
          </div>
          <button className="flex items-center justify-center w-10 h-10 rounded-full bg-[#39282b] text-white hover:bg-primary transition-colors">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
        
        <div className="px-4 pb-4 flex gap-3 overflow-x-auto hide-scrollbar">
          <div className="flex-1 bg-surface-dark border border-[#39282b] rounded-lg p-3 min-w-[100px]">
             <span className="text-xs font-medium text-[#b99da1] uppercase">Na Fila</span>
             <p className="text-2xl font-bold text-white">{waitingList.length}</p>
          </div>
          <div className="flex-1 bg-primary/10 border border-primary/30 rounded-lg p-3 min-w-[100px]">
             <span className="text-xs font-medium text-primary uppercase tracking-wider">Ganhos</span>
             <p className="text-2xl font-bold text-white">R$ 320</p>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-4 space-y-6">
        {/* Atendimento Atual */}
        <section>
          <SectionHeader label="Em Atendimento" />
          {activeService ? (
            <article className="relative bg-surface-dark border-l-4 border-emerald-500 rounded-r-lg shadow-lg p-4 animate-in fade-in duration-300">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-14 w-14 rounded-full border-2 border-emerald-500/30 p-0.5">
                    <div className="h-full w-full rounded-full bg-cover bg-center" style={{ backgroundImage: `url(${activeService.avatar})` }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="text-lg font-bold text-white">{activeService.name}</h3>
                      <span className="bg-emerald-500/10 text-emerald-500 text-[8px] font-black uppercase px-2 py-0.5 rounded border border-emerald-500/20 tracking-tighter">
                        em atendimento
                      </span>
                    </div>
                    <p className="text-xs text-[#b99da1] font-medium uppercase tracking-wide">{activeService.service}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xl font-black text-white">{activeService.arrivalTime}</span>
                  <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Iniciado</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={handleFinalize} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition-all active:scale-95 text-xs uppercase tracking-widest">Finalizar</button>
                <button onClick={() => setIsPaymentModalOpen(true)} className="flex-1 bg-surface-dark text-white border border-[#39282b] font-bold py-3 rounded-xl hover:bg-[#3a2528] transition-all text-xs uppercase tracking-widest">Cobrar</button>
              </div>
            </article>
          ) : (
            <div className="bg-surface-dark/30 border-2 border-dashed border-[#39282b] rounded-xl p-10 flex flex-col items-center justify-center">
              <span className="material-symbols-outlined text-5xl text-[#39282b] mb-2">person_off</span>
              <p className="text-[#b99da1] text-sm font-medium">Cadeira Vazia</p>
            </div>
          )}
        </section>

        {/* Fila de Espera */}
        <section className="space-y-4">
          <SectionHeader label="Fila de Espera" />
          {waitingList.length > 0 ? (
            <div className="space-y-3">
              {waitingList.map((client) => (
                <article key={client.id} className="relative bg-[#1e1617] border border-[#39282b] rounded-xl p-4 transition-all hover:border-gold/30">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-full border border-[#39282b] p-0.5">
                        <div className="h-full w-full rounded-full bg-cover bg-center" style={{ backgroundImage: `url(${client.avatar})` }} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-0.5">
                          <h4 className="text-sm font-bold text-white">{client.name}</h4>
                          <span className="bg-gold/10 text-gold text-[8px] font-black uppercase px-2 py-0.5 rounded border border-gold/20 tracking-tighter">
                            em espera
                          </span>
                        </div>
                        <p className="text-[10px] text-[#b99da1] font-bold uppercase tracking-widest">{client.service}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="text-right">
                        <span className="text-sm font-bold text-white">{client.arrivalTime}</span>
                        <p className="text-[8px] text-[#b99da1] font-bold uppercase tracking-tighter">Chegada</p>
                      </div>
                      <button 
                        onClick={() => handleStartService(client.id)}
                        className="bg-gold text-background-dark text-[10px] font-black uppercase px-3 py-1.5 rounded-lg hover:bg-gold-dim transition-all"
                      >
                        Iniciar
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center bg-surface-dark/10 rounded-xl border border-[#39282b]/50">
              <p className="text-[#b99da1] text-xs font-bold uppercase tracking-widest">Ninguém aguardando</p>
            </div>
          )}
        </section>
      </main>

      {/* Botão FAB para Adicionar Manualmente */}
      <button 
        onClick={() => setIsManualAddModalOpen(true)} 
        className="fixed right-6 bottom-28 z-30 h-14 w-14 rounded-full bg-primary text-white shadow-2xl flex items-center justify-center transition-transform active:scale-90 border-4 border-background-dark"
      >
        <span className="material-symbols-outlined text-3xl font-bold">person_add</span>
      </button>
      
      {/* Modal de Adição Manual */}
      {isManualAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <form onSubmit={handleManualAdd} className="bg-surface-dark w-full max-w-[400px] rounded-2xl border border-gold/20 p-8 shadow-2xl">
            <div className="mb-6">
              <h2 className="text-gold text-xs font-black uppercase tracking-widest mb-1">Novo Cliente</h2>
              <p className="text-white text-xl font-bold">Adicionar à Fila</p>
            </div>
            
            <div className="space-y-4 mb-8">
              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest ml-1">Nome do Cliente</label>
                <input 
                  autoFocus required 
                  value={newClientName} 
                  onChange={(e) => setNewClientName(e.target.value)} 
                  placeholder="Ex: Pedro Henrique" 
                  className="w-full bg-background-dark border border-[#39282b] text-white p-4 rounded-xl focus:border-gold outline-none placeholder:text-neutral-700" 
                />
              </div>
              
              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest ml-1">Serviço Desejado</label>
                <select 
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full bg-background-dark border border-[#39282b] text-white p-4 rounded-xl focus:border-gold outline-none appearance-none"
                >
                  {serviceOptions.map(s => <option key={s.name} value={s.name}>{s.name} - R$ {s.price}</option>)}
                </select>
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                type="button" 
                onClick={() => setIsManualAddModalOpen(false)} 
                className="flex-1 text-neutral-500 font-bold uppercase text-xs tracking-widest"
              >
                Cancelar
              </button>
              <button 
                type="submit" 
                className="flex-1 bg-gold text-background-dark py-4 rounded-xl font-black uppercase text-xs tracking-widest shadow-lg shadow-gold/20"
              >
                Confirmar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

const SectionHeader: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex items-center gap-3 mb-4">
    <span className="text-[10px] font-black text-[#b99da1] uppercase tracking-[0.3em] whitespace-nowrap">{label}</span>
    <div className="h-px bg-[#39282b] flex-1"></div>
  </div>
);

export default QueueView;
