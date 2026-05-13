import { useState } from 'react';
import LandingPage from './pages/LandingPage';
import AppLayout from './components/layout/AppLayout';
import TraderDashboard from './pages/TraderDashboard';
import TradeExchange from './pages/TradeExchange';
import Settings from './pages/Settings';
import AdminDashboard from './pages/AdminDashboard';
import Wallets from './pages/Wallets';
import TradeHistory from './pages/TradeHistory';
import Security from './pages/Security';

export type PageView = 'landing' | 'dashboard' | 'trade' | 'settings' | 'admin' | 'wallets' | 'history' | 'security';
export type UserRole = 'guest' | 'trader' | 'admin';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('landing');
  const [userRole, setUserRole] = useState<UserRole>('guest');

  const navigate = (page: PageView) => {
    setCurrentPage(page);
    if (page === 'landing') setUserRole('guest');
    else if (page === 'admin') setUserRole('admin');
    else setUserRole('trader');
  };

  if (currentPage === 'landing') {
    return <LandingPage onNavigate={navigate} />;
  }

  return (
    <AppLayout 
      currentPage={currentPage} 
      onNavigate={navigate} 
      userRole={userRole}
    >
      {currentPage === 'dashboard' && <TraderDashboard onNavigate={(page) => navigate(page as PageView)} />}
      {currentPage === 'trade' && <TradeExchange />}
      {currentPage === 'settings' && <Settings />}
      {currentPage === 'admin' && <AdminDashboard />}
      {currentPage === 'wallets' && <Wallets />}
      {currentPage === 'history' && <TradeHistory />}
      {currentPage === 'security' && <Security />}
    </AppLayout>
  );
}
