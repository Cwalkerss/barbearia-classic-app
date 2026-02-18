
import React from 'react';
import { useNavigate } from 'react-router-dom';

const SubscriptionFormView: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex items-center justify-between px-4 py-4 z-10 bg-background-dark/95 backdrop-blur-sm sticky top-0 border-b border-[#39282b]">
        <button 
          onClick={() => navigate('/queue')}
          className="text-white p-2 hover:bg-white/5 rounded-full transition-colors flex items-center justify-center"
        >
          <span className="material-symbols-outlined text-2xl">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold uppercase tracking-wider text-white flex-1 text-center pr-10">
          Assinatura
        </h1>
      </header>

      <main className="flex-1 overflow-y-auto p-5 pb-32">
        {/* Plan Card */}
        <section className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-gold/30 to-gold/10 rounded-2xl blur opacity-30"></div>
          <div className="relative flex flex-col gap-6 rounded-xl border border-[#544e3b] bg-[#26231e] p-6 shadow-xl">
            <div className="flex flex-col gap-2 border-b border-white/10 pb-4">
              <div className="flex items-center justify-between">
                <h2 className="text-white text-lg font-bold tracking-wide">Plano Mensal - VIP</h2>
                <span className="bg-gold text-background-dark text-xs font-bold px-2.5 py-1 rounded uppercase tracking-wider">Popular</span>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-gold text-4xl font-black tracking-tighter">R$ 120</span>
                <span className="text-gray-400 text-sm font-medium">/mês</span>
              </div>
            </div>

            <ul className="flex flex-col gap-3">
              <BenefitItem icon="content_cut" text="Cortes de cabelo ilimitados" />
              <BenefitItem icon="face" text="Barba inclusa (2x mês)" />
              <BenefitItem icon="percent" text="15% de desconto em produtos" />
              <BenefitItem icon="sports_bar" text="Bebida de cortesia" />
            </ul>
          </div>
        </section>

        <div className="my-8 flex items-center gap-4">
          <div className="h-px bg-[#544e3b]/50 flex-1"></div>
          <span className="text-xs uppercase tracking-widest text-[#544e3b] font-semibold">Dados do Cliente</span>
          <div className="h-px bg-[#544e3b]/50 flex-1"></div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="space-y-2">
            <label className="block text-[#e6d5a8] text-xs font-bold uppercase tracking-wider ml-1" htmlFor="clientName">Nome do Cliente</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-gray-500">person</span>
              </div>
              <input 
                id="clientName"
                className="block w-full rounded-lg bg-[#26231e] border border-[#544e3b] text-white placeholder-gray-500 focus:border-gold focus:ring-1 focus:ring-gold pl-10 py-3.5 transition-all text-base" 
                placeholder="Nome Completo" 
                type="text"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-[#e6d5a8] text-xs font-bold uppercase tracking-wider ml-1" htmlFor="clientPhone">Telefone / WhatsApp</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-gray-500">phone_iphone</span>
              </div>
              <input 
                id="clientPhone"
                className="block w-full rounded-lg bg-[#26231e] border border-[#544e3b] text-white placeholder-gray-500 focus:border-gold focus:ring-1 focus:ring-gold pl-10 py-3.5 transition-all text-base" 
                placeholder="(00) 00000-0000" 
                type="tel"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 opacity-60">
          <span className="material-symbols-outlined text-gray-400 text-lg">lock</span>
          <p className="text-xs text-gray-400 font-medium">Pagamento seguro via Mercado Pago</p>
        </div>
      </main>

      <div className="absolute bottom-0 left-0 right-0 bg-background-dark/80 backdrop-blur-md border-t border-[#39282b] p-4 pb-6 z-20">
        <button className="w-full bg-gold hover:bg-[#eac347] text-background-dark font-bold py-4 px-6 rounded-lg shadow-lg flex items-center justify-center gap-3 transition-transform active:scale-[0.98]">
          <span className="material-symbols-outlined text-2xl font-bold">qr_code_2</span>
          <span className="tracking-wide uppercase font-black">Gerar QR Code</span>
        </button>
      </div>
    </div>
  );
};

const BenefitItem: React.FC<{ icon: string; text: string }> = ({ icon, text }) => (
  <li className="flex items-start gap-3 text-sm text-gray-200">
    <span className="material-symbols-outlined text-gold text-xl shrink-0">{icon}</span>
    <span className="pt-0.5">{text}</span>
  </li>
);

export default SubscriptionFormView;
