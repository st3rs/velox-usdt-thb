import React from 'react';
import { 
  Bell, 
  Settings as SettingsIcon, 
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { PageView, UserRole } from '../../App';

interface TopNavProps {
  currentPage: PageView;
  userRole: UserRole;
  onNavigate: (page: PageView) => void;
  isStandalone?: boolean;
}

export default function TopNav({ currentPage, userRole, onNavigate, isStandalone = false }: TopNavProps) {
  return (
    <header className={cn(
      "bg-surface-container-lowest text-primary shadow-sm border-b border-outline-variant transition-all duration-200 ease-in-out w-full z-50",
      isStandalone ? "h-16" : "h-16 static md:sticky top-0"
    )}>
      <div className={cn(
        "flex justify-between items-center h-full w-full mx-auto",
        isStandalone ? "px-margin-mobile md:px-margin-desktop max-w-[1280px]" : "px-lg"
      )}>
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => onNavigate('landing')}>
          <div className="bg-gradient-to-tr from-secondary to-primary p-1.5 rounded-xl shadow-sm transform group-hover:scale-105 transition-transform">
            <svg 
              className="w-6 h-6 text-surface-container-lowest" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <span className="text-3xl font-hanken font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent tracking-tighter italic filter drop-shadow-sm">
            Velox
          </span>
        </div>

        <nav className="hidden lg:flex items-center gap-lg h-full">
          <button 
            onClick={() => onNavigate('trade')}
            className={cn(
              "h-full flex items-center px-3 font-semibold transition-colors",
              currentPage === 'trade' 
                ? "text-secondary border-b-2 border-secondary" 
                : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low"
            )}
          >
            Exchange
          </button>
          
          <button 
            onClick={() => onNavigate('dashboard')}
            className={cn(
              "h-full flex items-center px-3 font-semibold transition-colors",
              currentPage === 'dashboard' || currentPage === 'wallets'
                ? "text-secondary border-b-2 border-secondary" 
                : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low"
            )}
          >
            Dashboard
          </button>
          
          <button 
            onClick={() => onNavigate('history')}
            className={cn(
              "h-full flex items-center px-3 font-semibold transition-colors",
              currentPage === 'history' 
                ? "text-secondary border-b-2 border-secondary" 
                : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low"
            )}
          >
            History
          </button>
          
          <button 
            onClick={() => onNavigate('settings')}
            className={cn(
              "h-full flex items-center px-3 font-semibold transition-colors",
              currentPage === 'settings' 
                ? "text-secondary border-b-2 border-secondary" 
                : "text-on-surface-variant hover:text-primary hover:bg-surface-container-low"
            )}
          >
            API
          </button>
        </nav>

        <div className="flex items-center gap-md">
          <div className="hidden sm:flex items-center gap-sm">
            <button className="p-2 text-on-surface-variant hover:text-primary transition-colors rounded-full hover:bg-surface-container-low">
              <Bell className="w-5 h-5" />
            </button>
            <button 
              onClick={() => onNavigate('settings')}
              className="p-2 text-on-surface-variant hover:text-primary transition-colors rounded-full hover:bg-surface-container-low"
            >
              <SettingsIcon className="w-5 h-5" />
            </button>
          </div>
          
          {userRole === 'guest' ? (
            <button 
              onClick={() => onNavigate('dashboard')}
              className="bg-primary text-on-primary px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Enter Invite Code
            </button>
          ) : (
            <button className="bg-secondary hover:bg-secondary-container text-on-secondary font-semibold px-6 py-2 rounded-lg transition-colors shadow-sm">
              Connect Wallet
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
