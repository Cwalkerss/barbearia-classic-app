
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

const FinancialView: React.FC = () => {
  const navigate = useNavigate();
  const dailyData = [
    { name: 'Seg', val: 40 },
    { name: 'Ter', val: 60 },
    { name: 'Qua', val: 55 },
    { name: 'Qui', val: 75 },
    { name: 'Sex', val: 100, active: true },
    { name: 'Sáb', val: 90 },
    { name: 'Dom', val: 30 },
  ];

  const serviceData = [
    { name: 'Cabelo', value: 45, color: '#D4AF37' },
    { name: 'Barba', value: 30, color: '#d41132' },
    { name: 'Combo', value: 25, color: '#39282b' },
  ];

  return (
    <div className="flex flex-col min-h-screen pb-24">
      <header className="sticky top-0 z-10 bg-background-dark/95 backdrop-blur-sm border-b border-[#39282b] px-4 py-3">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => navigate('/queue')}
            className="text-white/70 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h2 className="text-lg font-bold tracking-tight text-white">Painel Financeiro</h2>
          <button className="text-gold hover:text-white transition-colors">
            <span className="material-symbols-outlined">visibility</span>
          </button>
        </div>
        <div className="mt-4 flex items-center justify-center gap-2">
          <button className="p-1 text-white/50 hover:text-white">
            <span className="material-symbols-outlined text-sm">chevron_left</span>
          </button>
          <span className="text-sm font-medium text-white/90 uppercase tracking-widest">Outubro 2023</span>
          <button className="p-1 text-white/50 hover:text-white">
            <span className="material-symbols-outlined text-sm">chevron_right</span>
          </button>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto space-y-6">
        {/* Earnings Card */}
        <div className="p-4">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-[#1A3C28] to-[#11261a] p-6 shadow-lg border border-white/5">
            <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-[#D4AF37]/10 blur-2xl"></div>
            <div className="relative z-10 flex flex-col items-center text-center">
              <span className="text-xs font-medium uppercase tracking-wider text-green-100/70 mb-1">Ganhos Totais</span>
              <h1 className="text-4xl font-light text-white mb-2">R$ 8.450<span className="text-xl text-white/60">,00</span></h1>
              <div className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <span className="material-symbols-outlined text-sm">trending_up</span>
                <span>+15% vs Setembro</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="px-4 flex gap-3 overflow-x-auto hide-scrollbar pb-2">
          <StatCard icon="content_cut" label="Cortes" value="142" trend="+5%" />
          <StatCard icon="payments" label="Ticket Médio" value="R$ 60" trend="+2%" />
          <StatCard icon="group_add" label="Novos" value="12" trend="+8%" />
        </div>

        {/* Daily Revenue Chart */}
        <div className="px-4">
          <div className="rounded-xl bg-[#22181a] p-5 border border-[#39282b]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wide">Receita Diária</h3>
              <span className="material-symbols-outlined text-white/30 text-sm">more_horiz</span>
            </div>
            <div className="h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyData}>
                  <Bar dataKey="val" radius={[10, 10, 10, 10]}>
                    {dailyData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.active ? '#D4AF37' : '#39282b'} />
                    ))}
                  </Bar>
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#ffffff66', fontSize: 10 }}
                    dy={10}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Service Breakdown */}
        <div className="px-4">
          <div className="rounded-xl bg-[#22181a] p-5 border border-[#39282b]">
            <h3 className="text-sm font-bold text-white uppercase tracking-wide mb-6">Cortes Requisitados</h3>
            <div className="flex items-center justify-between">
              <div className="flex flex-col gap-3">
                {serviceData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <div>
                      <p className="text-xs font-medium text-white">{item.name}</p>
                      <p className="text-[10px] text-white/50">{item.value}% das receitas</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="relative h-[120px] w-[120px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={serviceData}
                      innerRadius={40}
                      outerRadius={60}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {serviceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-[10px] text-white/50">Total</span>
                  <span className="text-sm font-bold text-white">100%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Transactions */}
        <div className="px-4 pb-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wide mb-3 pl-1">Últimas Transações</h3>
          <div className="flex flex-col gap-2">
            <TransactionItem name="Carlos Mendes" desc="Corte + Barba • 14:30" amount="90,00" />
            <TransactionItem name="João Silva" desc="Corte Máquina • 13:45" amount="45,00" />
            <TransactionItem name="Felipe Santos" desc="Barba Terapia • 11:00" amount="55,00" />
          </div>
        </div>
      </main>
    </div>
  );
};

const StatCard: React.FC<{ icon: string; label: string; value: string; trend: string }> = ({ icon, label, value, trend }) => (
  <div className="min-w-[140px] flex-1 rounded-lg bg-[#22181a] p-4 border border-[#39282b]">
    <div className="flex items-start justify-between mb-2">
      <div className="rounded-md bg-[#39282b] p-1.5 text-gold">
        <span className="material-symbols-outlined text-[20px]">{icon}</span>
      </div>
      <span className="text-xs font-medium text-emerald-400">{trend}</span>
    </div>
    <p className="text-xs text-white/50 mb-0.5">{label}</p>
    <p className="text-xl font-semibold text-white">{value}</p>
  </div>
);

const TransactionItem: React.FC<{ name: string; desc: string; amount: string }> = ({ name, desc, amount }) => (
  <div className="flex items-center justify-between rounded-lg bg-[#22181a] p-3 border border-[#39282b]/50 hover:border-gold/30 transition-colors cursor-pointer">
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#39282b] text-white/70">
        <span className="material-symbols-outlined text-[20px]">person</span>
      </div>
      <div>
        <p className="text-sm font-medium text-white">{name}</p>
        <p className="text-xs text-white/50">{desc}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="text-sm font-bold text-white">R$ {amount}</p>
      <p className="text-[10px] text-emerald-400 uppercase font-bold">Pago</p>
    </div>
  </div>
);

export default FinancialView;
