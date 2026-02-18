
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClientSubscriber } from '../types';

const ClientListView: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isFilterMenuOpen, setIsFilterMenuOpen] = useState(false);
  const [currentFilter, setCurrentFilter] = useState<'all' | 'active' | 'expiring' | 'warning' | 'expired' | 'canceled'>('all');
  const [newName, setNewName] = useState('');
  const [notification, setNotification] = useState<string | null>(null);

  const [subscribers, setSubscribers] = useState<ClientSubscriber[]>([
    {
      id: '1',
      name: 'Carlos Silva',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtJlT3VHUo8_43kv72Nn2mDJsygUHhd4SNG-Fl48-Rh8FxpfldcOM4nxWX07m8dpr5HW76FgOGqw4Igteid6wpedudY9jR7IrLNldTVEqz5PJtx1krvVTZLT8e7C_toGUS-CHfP2Y4ft8N8AZXW2sUi_3GrX1TjJFycFzlMD4glDk4flmgHjNH_wWd6aZnjsqiUcLQHg5H-3sdWlR_64TFTsAUrMfOBiF1Qrb78DfoqzfERkUm7CXhnaF3s5kQImy9A_kwxG7eDPo',
      initials: 'CS',
      lastVisit: '10/10',
      daysRemaining: 15,
      status: 'active'
    },
    {
      id: '2',
      name: 'João Oliveira',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDIkvHOL6sKrFGXPkv7O1WjtCg5VLloH7zvnYusSYEu0nrVRSdjdboc_zT4r8_lWjJkXiF6hKj-QekphCUqpc956kcMXqHGB9NisyIB279MTRP68STv9O_-JNLprVKBoeRlIWG-gB12dlCnEtMAoGeliYFQBoUgJziudIrOriNv3gN1FLb9k3Qkh3h4wr08zMLbfpCVxAoABRQrLB8l-t88iKos-2FN0fAXjB_Sw4ykl737zTImH1wK5rzaJfjcUEGnKoFIs-jUnEo',
      initials: 'JO',
      lastVisit: '05/10',
      daysRemaining: 5,
      status: 'expiring'
    },
    {
      id: '3',
      name: 'Marcos Santos',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB3c6XBCShenoAiMpTmpGZh3JGXFU5hyNHaDMZUm8PUdTncZkjaSHePCcAWDHypLjtVbrXaExjy4vLoX-9uj3Ft8IkuizFjagCua6iKb6xogQF4Stqf_-562_46ORjI0e3Ii8Mq8wKEzPehgm0gTc0RHA2lf7C5BaGVjZJsRCQBjxWjSTwqvgxMVFnGj2p7IhD02Zp_g_vNLrm-kQDQ8wEL564jr47lbavZMBR8QTVPl-zrWjidfDAreIvKVAjvyGRMva-7E6lj2DY',
      initials: 'MS',
      lastVisit: 'Ontem',
      daysRemaining: 2,
      status: 'warning'
    },
    {
      id: '4',
      name: 'Felipe Costa',
      initials: 'FC',
      lastVisit: '20/09',
      daysRemaining: 0,
      status: 'expired'
    },
    {
      id: '5',
      name: 'Ricardo Lima',
      initials: 'RL',
      lastVisit: '01/08',
      daysRemaining: 0,
      status: 'canceled'
    }
  ]);

  const getStatusColor = (status: ClientSubscriber['status']) => {
    switch (status) {
      case 'active': return 'border-emerald-500/30 bg-emerald-500/5';
      case 'expiring': return 'border-gold/30 bg-gold/5';
      case 'warning': return 'border-primary/30 bg-primary/5';
      case 'expired': return 'border-neutral-700 bg-neutral-800/20';
      case 'canceled': return 'border-neutral-900 bg-black/20 opacity-60';
      default: return 'border-transparent';
    }
  };

  const getBadgeColor = (status: ClientSubscriber['status']) => {
    switch (status) {
      case 'active': return 'bg-emerald-600 text-white';
      case 'expiring': return 'bg-gold text-background-dark';
      case 'warning': return 'bg-primary text-white';
      case 'expired': return 'bg-neutral-600 text-white';
      case 'canceled': return 'bg-neutral-800 text-neutral-500';
      default: return 'bg-neutral-700 text-white';
    }
  };

  const getStatusLabel = (status: ClientSubscriber['status']) => {
    switch (status) {
      case 'active': return 'Contratado';
      case 'expiring': return 'Próximo (Amarelo)';
      case 'warning': return 'Próximo (Vermelho)';
      case 'expired': return 'Vencido';
      case 'canceled': return 'Cancelado';
      default: return '';
    }
  };

  const handleAddClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const initials = newName.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    const newClient: ClientSubscriber = {
      id: Math.random().toString(36).substr(2, 9),
      name: newName,
      initials: initials,
      lastVisit: 'Novo',
      daysRemaining: 30,
      status: 'active'
    };
    setSubscribers(prev => [newClient, ...prev]);
    setNewName('');
    setIsAddModalOpen(false);
    showNotification(`Assinante ${newName} cadastrado com sucesso!`);
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const filteredSubscribers = subscribers
    .filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter(s => currentFilter === 'all' ? true : s.status === currentFilter);

  return (
    <div className="flex flex-col min-h-screen pb-24 relative">
      {notification && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-gold text-background-dark px-6 py-3 rounded-full font-bold shadow-2xl animate-in fade-in zoom-in duration-300 text-sm uppercase tracking-wider">
          {notification}
        </div>
      )}

      <header className="sticky top-0 z-20 bg-background-dark/95 backdrop-blur-sm border-b border-[#39282b]">
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={() => navigate('/queue')} className="flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-surface-dark transition-colors">
            <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          </button>
          <div className="flex-1 text-center">
            <h2 className="text-sm font-medium uppercase tracking-wider text-[#b99da1]">Gerenciar Plano</h2>
          </div>
          
          <div className="relative">
            <button onClick={() => setIsFilterMenuOpen(!isFilterMenuOpen)} className="flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-surface-dark transition-colors">
              <span className="material-symbols-outlined text-[24px]">more_vert</span>
            </button>

            {isFilterMenuOpen && (
              <>
                <div className="fixed inset-0 z-30" onClick={() => setIsFilterMenuOpen(false)}></div>
                <div className="absolute right-0 mt-2 w-56 rounded-xl bg-surface-dark border border-[#39282b] shadow-2xl z-40 p-2 animate-in fade-in zoom-in-95 duration-150">
                  <p className="px-3 py-2 text-[10px] font-bold text-neutral-500 uppercase tracking-widest border-b border-white/5 mb-1">Status da Assinatura</p>
                  <FilterOption label="Todos" active={currentFilter === 'all'} onClick={() => { setCurrentFilter('all'); setIsFilterMenuOpen(false); }} icon="group" />
                  <FilterOption label="Contratados" color="text-emerald-500" active={currentFilter === 'active'} onClick={() => { setCurrentFilter('active'); setIsFilterMenuOpen(false); }} icon="check_circle" />
                  <FilterOption label="Próximos (Amarelo)" color="text-gold" active={currentFilter === 'expiring'} onClick={() => { setCurrentFilter('expiring'); setIsFilterMenuOpen(false); }} icon="schedule" />
                  <FilterOption label="Próximos (Vermelho)" color="text-primary" active={currentFilter === 'warning'} onClick={() => { setCurrentFilter('warning'); setIsFilterMenuOpen(false); }} icon="report_problem" />
                  <FilterOption label="Vencidos" color="text-neutral-500" active={currentFilter === 'expired'} onClick={() => { setCurrentFilter('expired'); setIsFilterMenuOpen(false); }} icon="event_busy" />
                  <FilterOption label="Cancelados" color="text-neutral-700" active={currentFilter === 'canceled'} onClick={() => { setCurrentFilter('canceled'); setIsFilterMenuOpen(false); }} icon="cancel" />
                </div>
              </>
            )}
          </div>
        </div>

        <div className="px-5 pb-6 pt-2">
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-2xl font-bold leading-tight text-white">Plano Mensal VIP</h1>
              <p className="mt-1 text-lg font-medium text-primary">R$ 120,00 <span className="text-sm font-normal text-[#b99da1]">/ mês</span></p>
            </div>
            <div className="text-right">
              <span className="block text-2xl font-bold text-white">{filteredSubscribers.length}</span>
              <span className="text-xs text-[#b99da1] uppercase tracking-wide">Clientes</span>
            </div>
          </div>
        </div>

        <div className="px-4 pb-4">
          <div className="relative flex h-12 w-full items-center rounded-lg bg-surface-dark border border-[#39282b] focus-within:border-primary transition-colors">
            <div className="flex h-full w-12 items-center justify-center text-[#b99da1]">
              <span className="material-symbols-outlined text-[20px]">search</span>
            </div>
            <input 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-full w-full bg-transparent border-none text-base text-white placeholder-[#b99da1] focus:ring-0" 
              placeholder="Buscar cliente..." 
              type="text"
            />
          </div>
        </div>
      </header>

      <main className="flex-1 px-4 py-2 space-y-3">
        {filteredSubscribers.map((client) => (
          <div key={client.id} className={`flex items-center justify-between rounded-xl p-4 border transition-all ${getStatusColor(client.status)}`}>
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-full border border-white/10 flex items-center justify-center bg-surface-dark">
                {client.avatar ? <img src={client.avatar} className="h-full w-full object-cover rounded-full" /> : <span className="font-bold">{client.initials}</span>}
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">{client.name}</h3>
                <p className="text-xs text-[#b99da1]">Última visita: {client.lastVisit}</p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${getBadgeColor(client.status)}`}>
                {client.status === 'expired' ? 'Expirado' : client.status === 'canceled' ? 'Cancelado' : `${client.daysRemaining} dias`}
              </span>
              <span className={`text-[9px] font-bold uppercase ${client.status === 'warning' ? 'text-primary' : client.status === 'expiring' ? 'text-gold' : client.status === 'active' ? 'text-emerald-500' : 'text-neutral-500'}`}>
                {getStatusLabel(client.status)}
              </span>
            </div>
          </div>
        ))}
      </main>

      <div className="fixed bottom-24 right-4 z-30">
        <button onClick={() => setIsAddModalOpen(true)} className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg active:scale-90 transition-all">
          <span className="material-symbols-outlined text-[28px]">person_add</span>
        </button>
      </div>

      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-surface-dark w-full max-w-[400px] rounded-2xl border border-gold/20 p-6 shadow-2xl animate-in zoom-in-95">
            <h2 className="text-white text-xl font-bold mb-4">Novo Assinante</h2>
            <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="Nome do Cliente" className="w-full bg-background-dark border border-[#39282b] text-white p-4 rounded-xl mb-4 outline-none focus:border-gold" />
            <div className="flex gap-3">
              <button onClick={() => setIsAddModalOpen(false)} className="flex-1 py-3 text-neutral-400 font-bold uppercase text-xs">Cancelar</button>
              <button onClick={handleAddClient} className="flex-1 py-3 bg-gold text-background-dark rounded-xl font-bold uppercase text-xs">Salvar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const FilterOption: React.FC<{ label: string; active: boolean; onClick: () => void; icon: string; color?: string }> = ({ label, active, onClick, icon, color }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${active ? 'bg-white/10' : 'hover:bg-white/5'}`}>
    <span className={`material-symbols-outlined text-lg ${active ? 'text-gold' : color || 'text-neutral-500'}`}>{icon}</span>
    <span className={`text-xs font-bold ${active ? 'text-white' : 'text-neutral-400'}`}>{label}</span>
  </button>
);

export default ClientListView;
