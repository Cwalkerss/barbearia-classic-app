
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: 'Fila', icon: 'list_alt', path: '/queue' },
    { label: 'Agenda', icon: 'calendar_month', path: '/agenda' },
    { label: 'Clientes', icon: 'groups', path: '/clients' },
    { label: 'Financeiro', icon: 'attach_money', path: '/finance' },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 z-40 w-full max-w-[480px] border-t border-[#39282b] bg-[#271c1d] pb-6 pt-2">
      <div className="flex justify-around items-center px-4">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center gap-1 transition-colors group ${
                isActive ? 'text-white' : 'text-[#b99da1] hover:text-white'
              }`}
            >
              <div className={`flex h-8 items-center justify-center rounded-full w-14 transition-colors ${
                isActive ? 'bg-[#39282b]' : ''
              }`}>
                <span className={`material-symbols-outlined text-[24px] ${isActive ? 'text-primary' : ''}`}>
                  {item.icon}
                </span>
              </div>
              <p className="text-[10px] font-medium leading-normal tracking-wide">
                {item.label}
              </p>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
