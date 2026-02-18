
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface LoginViewProps {
  onLogin: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
    navigate('/queue');
  };

  return (
    <div className="flex flex-col min-h-screen w-full wood-texture">
      {/* Header */}
      <div className="flex flex-col items-center pt-12 pb-6 px-6">
        <div className="w-24 h-24 mb-6 rounded-full border-2 border-gold flex items-center justify-center bg-surface-dark shadow-[0_0_15px_rgba(197,160,89,0.2)]">
          <span className="material-symbols-outlined text-gold text-5xl">content_cut</span>
        </div>
        <h1 className="text-gold tracking-[0.2em] text-2xl font-black text-center uppercase border-b-2 border-primary pb-2 mb-2">
          Barbearia Clássica
        </h1>
        <p className="text-neutral-400 text-sm font-medium tracking-wide uppercase">Portal do Barbeiro</p>
      </div>

      {/* Form */}
      <form onSubmit={handleLogin} className="flex-1 px-6 flex flex-col justify-center w-full space-y-6">
        <div className="space-y-2">
          <label className="text-gold-dim text-xs font-bold uppercase tracking-wider ml-1">ID ou Email</label>
          <div className="relative flex items-center">
            <span className="absolute left-4 text-neutral-500 material-symbols-outlined">badge</span>
            <input 
              required
              className="w-full bg-surface-dark border-0 border-b border-neutral-700 text-white placeholder-neutral-600 pl-12 pr-4 py-4 rounded-lg focus:ring-1 focus:ring-gold focus:border-gold transition-all duration-200" 
              placeholder="Insira suas credenciais" 
              type="text" 
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-gold-dim text-xs font-bold uppercase tracking-wider ml-1">Senha</label>
          <div className="relative flex items-center group">
            <span className="absolute left-4 text-neutral-500 material-symbols-outlined group-focus-within:text-gold transition-colors">lock</span>
            <input 
              required
              className="w-full bg-surface-dark border-0 border-b border-neutral-700 text-white placeholder-neutral-600 pl-12 pr-12 py-4 rounded-lg focus:ring-1 focus:ring-gold focus:border-gold transition-all duration-200" 
              placeholder="Insira sua senha" 
              type={showPassword ? "text" : "password"}
            />
            <button 
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 text-neutral-500 hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-xl">
                {showPassword ? 'visibility' : 'visibility_off'}
              </span>
            </button>
          </div>
        </div>

        <div className="flex justify-end">
          <a className="text-sm text-neutral-400 hover:text-primary transition-colors" href="#">Esqueceu a senha?</a>
        </div>

        <button 
          type="submit"
          className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-lg shadow-lg active:scale-[0.98] transition-all uppercase tracking-widest text-sm flex items-center justify-center gap-2 mt-4"
        >
          <span className="material-symbols-outlined text-lg">login</span>
          Acessar Sistema
        </button>

        <div className="relative py-10">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-neutral-800"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-background-dark text-neutral-500 uppercase text-xs tracking-widest">Ou</span>
          </div>
        </div>

        <button 
          type="button"
          onClick={() => navigate('/client-login')}
          className="w-full group bg-transparent border border-gold/30 hover:border-gold hover:bg-gold/5 text-gold font-medium py-4 rounded-lg transition-all flex flex-col items-center justify-center gap-1"
        >
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined">person</span>
            <span className="uppercase tracking-wider font-bold text-sm">Área do Cliente</span>
          </div>
          <span className="text-xs text-neutral-500 group-hover:text-gold/70 transition-colors">Acesse seus benefícios e agendamentos</span>
        </button>
      </form>

      {/* Footer */}
      <div className="mt-8 px-4 pb-6 w-full">
        <p className="text-center text-neutral-600 text-[10px] mt-4 uppercase tracking-widest">v2.4.0 • Barbearia Clássica App</p>
      </div>
    </div>
  );
};

export default LoginView;
