import React from 'react';
import { 
  LayoutDashboard, 
  Wallet, 
  History, 
  ShieldCheck, 
  Key, 
  Users, 
  LogOut, 
  HelpCircle,
  UserPlus
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { PageView, UserRole } from '../../App';

interface SideNavProps {
  currentPage: PageView;
  userRole: UserRole;
  onNavigate: (page: PageView) => void;
}

export default function SideNav({ currentPage, userRole, onNavigate }: SideNavProps) {
  const isAdmin = userRole === 'admin';

  return (
    <aside className="bg-surface-container-low text-primary font-semibold h-screen w-64 fixed left-0 top-0 border-r border-outline-variant shadow-md flex-col p-4 gap-2 z-40 hidden md:flex">
      
      <div className="flex items-center gap-4 px-2 py-6 mb-4">
        <div className="w-10 h-10 rounded-full bg-surface-container-highest overflow-hidden flex-shrink-0 border border-outline-variant flex items-center justify-center">
           <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHLnsvR2PEio2_IEb37gdV6YB1CjUSSEwqKg85QfjwgBN9a-q-9o5r2i6kiktvVjpn8_cEHU6zDwgt9Q_qQQbwUu-4PMOy9wXXYFkh-FlsZtvb5fvDakeKACG0C36Qp62U1JcfYjuptKK_IMrH3MqymSn-IxUYZtATYRExoUPlveg5YX6hPQw6qUHasvdsH-haHZZheD7Y4CjALQ1eCyfKo1yY4IDWabmZgvlhOdUYh4XDmu2_aLiXIpiJEW8GRXGZfWtYtHh27tUi" 
            alt="User avatar"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h2 className="text-xl font-hanken font-bold text-primary leading-tight">
            {isAdmin ? 'Admin' : 'Pro Trader'}
          </h2>
          <p className="text-sm text-on-surface-variant font-normal">
            {isAdmin ? 'Velox Platform' : 'Verified Account'}
          </p>
        </div>
      </div>

      <nav className="flex-1 flex flex-col gap-1">
        <NavItem 
          icon={<LayoutDashboard className="w-5 h-5" />} 
          label="Overview" 
          active={currentPage === 'dashboard' || currentPage === 'admin'}
          onClick={() => onNavigate(isAdmin ? 'admin' : 'dashboard')} 
        />
        
        {isAdmin ? (
          <NavItem 
            icon={<Users className="w-5 h-5" />} 
            label="Users" 
            active={false} 
          />
        ) : (
          <NavItem 
            icon={<Wallet className="w-5 h-5" />} 
            label="Wallets" 
            active={currentPage === 'wallets'} 
            onClick={() => onNavigate('wallets')}
          />
        )}
        
        <NavItem 
          icon={<History className="w-5 h-5" />} 
          label="Trade History" 
          active={currentPage === 'history'} 
          onClick={() => onNavigate('history')}
        />
        
        <NavItem 
          icon={<ShieldCheck className="w-5 h-5" />} 
          label="Security" 
          active={currentPage === 'security'} 
          onClick={() => onNavigate('security')}
        />
        
        <NavItem 
          icon={<Key className="w-5 h-5" />} 
          label={isAdmin ? "Invite Codes" : "API Keys"} 
          active={currentPage === 'settings'}
          onClick={() => onNavigate('settings')}
        />
      </nav>

      <div className="px-2 py-4">
        {isAdmin ? (
          <button className="w-full bg-secondary text-on-secondary font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 shadow-sm">
            Generate Code
          </button>
        ) : (
          <button 
            onClick={() => onNavigate('wallets')}
            className="w-full bg-primary text-on-primary font-semibold py-3 rounded-lg hover:opacity-90 transition-opacity"
          >
            Deposit Funds
          </button>
        )}
      </div>

      <div className="mt-auto flex flex-col gap-1 border-t border-outline-variant pt-4">
        <NavItem icon={<HelpCircle className="w-5 h-5" />} label="Support" active={false} />
        <NavItem icon={<LogOut className="w-5 h-5" />} label="Sign Out" active={false} onClick={() => onNavigate('landing')} className="text-error hover:text-error" />
      </div>
    </aside>
  );
}

function NavItem({ icon, label, active, onClick, className }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-150 active:scale-95 w-full text-left",
        active 
          ? "bg-secondary-container text-on-secondary-container shadow-sm" 
          : "text-on-surface-variant hover:bg-surface-container-highest",
        className
      )}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
