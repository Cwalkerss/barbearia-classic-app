
import React from 'react';
import { useNavigate } from 'react-router-dom';

interface ClientHomeViewProps {
  onLogout: () => void;
}

const ClientHomeView: React.FC<ClientHomeViewProps> = ({ onLogout }) => {
  const navigate = useNavigate();
  
  // Mock de dados do cliente (em um app real viria do login/contexto)
  const clientData = {
    name: "Carlos Silva",
    hasActivePlan: true,
    daysRemaining: 12
  };

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-dark">
      {/* Header do Cliente */}
      <header className="bg-surface-dark border-b border-[#39282b] px-6 py-8 rounded-b-[2rem] shadow-xl">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full border-2 border-gold p-1 bg-background-dark overflow-hidden">
               <div className="h-full w-full rounded-full bg-gold/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-gold text-3xl">face</span>
               </div>
            </div>
            <div>
              <p className="text-neutral-400 text-xs font-bold uppercase tracking-widest">Bem-vindo,</p>
              <h1 className="text-2xl font-black text-white leading-none">{clientData.name}</h1>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="h-10 w-10 rounded-full bg-background-dark flex items-center justify-center text-primary border border-primary/20 hover:bg-primary hover:text-white transition-all"
            title="Sair para tela inicial"
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
          </button>
        </div>

        {/* Card do Plano */}
        <div className={`relative overflow-hidden rounded-2xl p-5 text-background-dark shadow-lg ${clientData.hasActivePlan ? 'bg-gradient-to-br from-gold to-gold-dim shadow-gold/20' : 'bg-neutral-800 text-white/50 border border-white/5'}`}>
          <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-6xl">{clientData.hasActivePlan ? 'verified' : 'new_releases'}</span>
          </div>
          <div className="flex justify-between items-end">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-70">Status da Conta</p>
              <h2 className="text-xl font-black uppercase italic">{clientData.hasActivePlan ? 'Assinante VIP' : 'Cliente Avulso'}</h2>
            </div>
            {clientData.hasActivePlan && (
              <div className="text-right">
                <p className="text-4xl font-black leading-none">{clientData.daysRemaining}</p>
                <p className="text-[10px] font-bold uppercase tracking-tighter">Dias Restantes</p>
              </div>
            )}
          </div>
          {clientData.hasActivePlan && (
            <div className="mt-4 h-1.5 w-full bg-background-dark/20 rounded-full overflow-hidden">
              <div className="h-full bg-background-dark/60 w-1/3"></div>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 p-6 space-y-6">
        <section>
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500 mb-4 ml-1">Serviços e Planos</h3>
          <div className="grid grid-cols-2 gap-4">
            <ShortcutBtn 
              icon="calendar_add_on" 
              label="Agendar Corte" 
              onClick={() => navigate('/client-booking')} 
              highlight 
            />
            <ShortcutBtn 
              icon="history" 
              label="Minhas Visitas" 
              onClick={() => {}} 
            />
            <ShortcutBtn 
              icon={clientData.hasActivePlan ? "autorenew" : "loyalty"} 
              label={clientData.hasActivePlan ? "Renovar Plano" : "Assinar Plano Mensal"} 
              onClick={() => navigate('/subscribe')} 
            />
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500 ml-1">Última Visita</h3>
            <span className="text-[10px] font-bold text-gold uppercase underline">Ver Tudo</span>
          </div>
          <div className="bg-surface-dark border border-[#39282b] rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-background-dark flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">content_cut</span>
              </div>
              <div>
                <p className="text-white text-sm font-bold">Corte Degradê VIP</p>
                <p className="text-neutral-500 text-[10px] uppercase">10 de Outubro • João Barbeiro</p>
              </div>
            </div>
            <span className="material-symbols-outlined text-neutral-700">chevron_right</span>
          </div>
        </section>
      </main>
    </div>
  );
};

const ShortcutBtn: React.FC<{ icon: string; label: string; onClick: () => void; highlight?: boolean }> = ({ icon, label, onClick, highlight }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center justify-center gap-3 p-5 rounded-2xl border transition-all active:scale-95 ${
      highlight 
      ? 'bg-gold/5 border-gold/30 text-gold shadow-lg shadow-gold/5' 
      : 'bg-surface-dark border-[#39282b] text-neutral-400 hover:border-neutral-700'
    }`}
  >
    <span className="material-symbols-outlined text-3xl">{icon}</span>
    <span className="text-[10px] font-black uppercase tracking-widest text-center leading-tight">{label}</span>
  </button>
);

export default ClientHomeView;
