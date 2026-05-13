import React from 'react';
import TopNav from './TopNav';
import SideNav from './SideNav';
import { PageView, UserRole } from '../../App';

interface AppLayoutProps {
  children: React.ReactNode;
  currentPage: PageView;
  userRole: UserRole;
  onNavigate: (page: PageView) => void;
}

export default function AppLayout({ children, currentPage, userRole, onNavigate }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-on-background flex font-inter antialiased">
      <SideNav currentPage={currentPage} userRole={userRole} onNavigate={onNavigate} />
      
      <div className="flex-1 md:ml-64 flex flex-col min-h-screen">
        <TopNav currentPage={currentPage} userRole={userRole} onNavigate={onNavigate} />
        
        <main className="flex-1 p-4 md:p-8 w-full max-w-[1280px] mx-auto overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
