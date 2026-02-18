
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface ClientLoginViewProps {
  onLogin: () => void;
}

const ClientLoginView: React.FC<ClientLoginViewProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && phone.trim()) {
      onLogin();
      navigate('/client-home');
    }
  };

  return (
    <div className="flex flex-col min-h-screen w-full wood-texture">
      {/* Botão Voltar */}
      <button 
        onClick={() => navigate('/queue')}
        className="absolute top-6 left-6 h-10 w-10 rounded-full bg-surface-dark/50 flex items-center justify-center text-white hover:bg-surface-dark transition-colors border border-white/10"
      >
        <span className="material-symbols-outlined">arrow_back</span>
      </button>

      {/* Header */}
      <div className="flex flex-col items-center pt-16 pb-6 px-6">
        <div className="w-20 h-20 mb-6 rounded-full border-2 border-gold flex items-center justify-center bg-surface-dark shadow-[0_0_15px_rgba(197,160,89,0.3)]">
          <span className="material-symbols-outlined text-gold text-4xl">person_pin</span>
        </div>
        <h1 className="text-gold tracking-[0.2em] text-xl font-black text-center uppercase mb-1">
          Área do Cliente
        </h1>
        <p className="text-neutral-400 text-xs font-bold tracking-widest uppercase">Barbearia Clássica</p>
      </div>

      {/* Form */}
      <form onSubmit={handleLogin} className="flex-1 px-8 flex flex-col justify-center w-full space-y-6">
        <div className="space-y-2">
          <label className="text-gold-dim text-xs font-bold uppercase tracking-wider ml-1">Seu Nome</label>
          <div className="relative flex items-center group">
            <span className="absolute left-4 text-neutral-500 material-symbols-outlined group-focus-within:text-gold transition-colors">person</span>
            <input 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-surface-dark border-0 border-b border-neutral-800 text-white placeholder-neutral-700 pl-12 pr-4 py-4 rounded-xl focus:ring-1 focus:ring-gold focus:border-gold transition-all" 
              placeholder="Como prefere ser chamado?" 
              type="text" 
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-gold-dim text-xs font-bold uppercase tracking-wider ml-1">WhatsApp</label>
          <div className="relative flex items-center group">
            <span className="absolute left-4 text-neutral-500 material-symbols-outlined group-focus-within:text-gold transition-colors">phone_iphone</span>
            <input 
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-surface-dark border-0 border-b border-neutral-800 text-white placeholder-neutral-700 pl-12 pr-4 py-4 rounded-xl focus:ring-1 focus:ring-gold focus:border-gold transition-all" 
              placeholder="(00) 00000-0000" 
              type="tel" 
            />
          </div>
        </div>

        <button 
          type="submit"
          className="w-full bg-gold hover:bg-gold-dim text-background-dark font-black py-4 rounded-xl shadow-xl active:scale-[0.97] transition-all uppercase tracking-[0.15em] text-sm flex items-center justify-center gap-2 mt-4"
        >
          Entrar agora
          <span className="material-symbols-outlined text-xl">east</span>
        </button>

        <p className="text-center text-neutral-500 text-xs mt-4">
          Ainda não é assinante? 
          <button 
            type="button" 
            onClick={() => navigate('/subscribe')}
            className="ml-1 text-gold font-bold hover:underline"
          >
            Ver Planos VIP
          </button>
        </p>
      </form>

      {/* Footer Decoration */}
      <div className="p-8 flex justify-center opacity-30">
        <span className="material-symbols-outlined text-4xl text-gold">history_edu</span>
      </div>
    </div>
  );
};

export default ClientLoginView;
