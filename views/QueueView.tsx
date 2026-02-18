
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QueueItem } from '../types';

interface QueueViewProps {
  onLogout: () => void;
}

const QueueView: React.FC<QueueViewProps> = ({ onLogout }) => {
  const navigate = useNavigate();
  // ... (manter estados existentes de activeService e waitingList)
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
    if (activeService) { showNotification("Já existe um cliente em atendimento!"); return; }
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
    <div className="flex flex-col min-h-screen pb-24 relative">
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
        {/* ... (manter estatísticas) */}
        <div className="px-4 pb-4 flex gap-3 overflow-x-auto hide-scrollbar">
          <div className="flex-1 bg-surface-dark border border-[#39282b] rounded-lg p-3 min-w-[100px]">
             <span className="text-xs font-medium text-[#b99da1] uppercase">Na Fila</span>
             <p className="text-2xl font-bold text-white">{waitingList.length}</p>
          </div>
          <div className="flex-1 bg-primary/10 border border-primary/30 rounded-lg p-3 min-w-[100px]">
             <span className="text-xs font-medium text-primary uppercase tracking-wider">Receita</span>
             <p className="text-2xl font-bold text-white">R$ 320</p>
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-4 flex flex-col gap-4">
        <SectionHeader label="Em Atendimento" />
        {activeService ? (
          <article className="relative bg-surface-dark border-l-4 border-primary rounded-r-lg shadow-lg p-4">
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full border-2 border-[#39282b]" style={{ backgroundImage: `url(${activeService.avatar})`, backgroundSize: 'cover' }} />
                <div><h3 className="text-lg font-bold text-white">{activeService.name}</h3></div>
              </div>
              <span className="text-2xl font-bold text-white">{activeService.arrivalTime}</span>
            </div>
            <div className="flex gap-2">
              <button onClick={handleFinalize} className="flex-1 bg-primary text-white font-bold py-2.5 rounded">Finalizar</button>
              <button onClick={() => setIsPaymentModalOpen(true)} className="flex-1 bg-[#3a2528] text-white border border-[#543b3f] font-medium py-2.5 rounded">Cobrar</button>
            </div>
          </article>
        ) : (
          <div className="bg-surface-dark/50 border-2 border-dashed border-[#39282b] rounded-lg p-8 flex flex-col items-center justify-center">
            <span className="material-symbols-outlined text-4xl text-[#39282b]">person_off</span>
            <p className="text-[#b99da1] text-sm">Vazio</p>
          </div>
        )}
      </main>

      {/* Botão FAB e Modais omitidos, mantidos do estado anterior */}
      <button onClick={() => setIsManualAddModalOpen(true)} className="fixed right-4 bottom-24 z-30 h-14 w-14 rounded-full bg-primary text-white shadow-lg flex items-center justify-center"><span className="material-symbols-outlined text-3xl font-bold">add</span></button>
      
      {isManualAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <form onSubmit={handleManualAdd} className="bg-surface-dark w-full max-w-[400px] rounded-2xl border border-gold/20 p-6">
            <h2 className="text-white text-xl font-bold mb-4">Novo Cliente na Fila</h2>
            <input autoFocus required value={newClientName} onChange={(e) => setNewClientName(e.target.value)} placeholder="Nome" className="w-full bg-background-dark border border-[#39282b] text-white p-4 rounded-xl mb-4" />
            <div className="flex gap-3"><button type="button" onClick={() => setIsManualAddModalOpen(false)} className="flex-1 text-neutral-400">Cancelar</button><button type="submit" className="flex-1 bg-gold text-background-dark py-3 rounded-xl font-bold">Adicionar</button></div>
          </form>
        </div>
      )}
    </div>
  );
};

const SectionHeader: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex items-center gap-2 mt-4 mb-1"><div className="h-px bg-[#39282b] flex-1"></div><span className="text-xs font-bold text-[#b99da1] uppercase tracking-widest">{label}</span><div className="h-px bg-[#39282b] flex-1"></div></div>
);

export default QueueView;
