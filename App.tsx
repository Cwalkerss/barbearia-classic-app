
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import LoginView from './views/LoginView';
import ClientLoginView from './views/ClientLoginView';
import ClientHomeView from './views/ClientHomeView';
import ClientBookingView from './views/ClientBookingView';
import QueueView from './views/QueueView';
import AgendaView from './views/AgendaView';
import ClientListView from './views/ClientListView';
import FinancialView from './views/FinancialView';
import SubscriptionFormView from './views/SubscriptionFormView';
import BottomNav from './components/BottomNav';

const AppContent: React.FC = () => {
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isClientLoggedIn, setIsClientLoggedIn] = useState(false);

  const handleBarberLogout = () => {
    setIsLoggedIn(false);
  };

  const handleClientLogout = () => {
    setIsClientLoggedIn(false);
  };

  // Define quais telas mostram a navegação inferior (apenas para o barbeiro)
  const barberRoutes = ['/queue', '/agenda', '/clients', '/finance'];
  const showNav = isLoggedIn && barberRoutes.includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen max-w-[480px] mx-auto bg-background-dark shadow-2xl relative">
      <Routes>
        {/* Rotas de Autenticação */}
        <Route path="/login" element={<LoginView onLogin={() => setIsLoggedIn(true)} />} />
        <Route path="/client-login" element={<ClientLoginView onLogin={() => setIsClientLoggedIn(true)} />} />
        
        {/* Rotas do Barbeiro */}
        <Route path="/queue" element={isLoggedIn ? <QueueView onLogout={handleBarberLogout} /> : <Navigate to="/login" replace />} />
        <Route path="/agenda" element={isLoggedIn ? <AgendaView onLogout={handleBarberLogout} /> : <Navigate to="/login" replace />} />
        <Route path="/clients" element={isLoggedIn ? <ClientListView /> : <Navigate to="/login" replace />} />
        <Route path="/finance" element={isLoggedIn ? <FinancialView /> : <Navigate to="/login" replace />} />
        
        {/* Rotas do Cliente */}
        <Route path="/client-home" element={isClientLoggedIn ? <ClientHomeView onLogout={handleClientLogout} /> : <Navigate to="/client-login" replace />} />
        <Route path="/client-booking" element={isClientLoggedIn ? <ClientBookingView /> : <Navigate to="/client-login" replace />} />
        <Route path="/subscribe" element={<SubscriptionFormView />} />

        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
      
      {showNav && <BottomNav />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;
