import React from 'react';
import { ArrowRight, Copy } from 'lucide-react';
import { useWallet } from '../contexts/WalletContext';

export default function TraderDashboard({ onNavigate }: { onNavigate?: (val: string) => void }) {
  const { balances } = useWallet();

  return (
    <div className="flex flex-col gap-6 w-full max-w-7xl mx-auto">
      {/* Dashboard Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Wallets Overview Card */}
        <div className="col-span-1 md:col-span-8 bg-surface-container-lowest border border-outline-variant shadow-sm rounded-xl p-6 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-8">
            <h2 className="text-xl font-hanken font-semibold text-primary">Portfolio Balance</h2>
            <button 
              onClick={() => onNavigate && onNavigate('wallets')}
              className="text-secondary hover:underline font-semibold text-sm flex items-center gap-1"
            >
              View details <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-8 mb-8">
            <div className="bg-surface p-4 rounded-lg flex-1 border border-outline-variant">
              <div className="font-semibold text-sm text-on-surface-variant mb-1">USDT Balance</div>
              <div className="text-3xl font-bold text-primary tracking-tight">
                {balances.USDT.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-base font-normal text-on-surface-variant">USDT</span>
              </div>
            </div>
            <div className="bg-surface p-4 rounded-lg flex-1 border border-outline-variant">
              <div className="font-semibold text-sm text-on-surface-variant mb-1">THB Equivalent</div>
              <div className="text-3xl font-bold text-primary tracking-tight">
                {balances.THB.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span className="text-base font-normal text-on-surface-variant">THB</span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4 mt-auto pt-4 border-t border-outline-variant">
            <button 
              onClick={() => onNavigate && onNavigate('wallets')}
              className="bg-secondary text-on-secondary font-semibold px-6 py-2 rounded-lg shadow-sm hover:opacity-90 transition-opacity"
            >
              Deposit
            </button>
            <button 
              onClick={() => onNavigate && onNavigate('wallets')}
              className="bg-transparent border border-primary text-primary hover:bg-surface-container-low font-semibold px-6 py-2 rounded-lg transition-colors"
            >
              Withdraw
            </button>
          </div>
        </div>

        {/* Invite Friends Card */}
        <div className="col-span-1 md:col-span-4 bg-surface-container-lowest border border-outline-variant shadow-sm rounded-xl p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6 pb-2 border-b border-outline-variant">
            <h2 className="text-xl font-hanken font-semibold text-primary">Invite Friends</h2>
            <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full font-semibold text-sm flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-secondary"></span> Active
            </span>
          </div>
          
          <div className="mb-auto mt-2">
            <div className="font-semibold text-sm text-on-surface-variant mb-1">Your Invite Link</div>
            <div className="bg-surface px-4 py-2 rounded-md border border-outline-variant text-base text-primary font-mono tracking-wider flex justify-between items-center">
              velox.app/ref/8f2a
              <Copy className="w-4 h-4 text-outline cursor-pointer hover:text-primary transition-colors" />
            </div>
          </div>
          
          <div className="mt-6 bg-surface-bright p-4 rounded-md border border-surface-variant">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-on-surface-variant">Invites Remaining</span>
              <span className="font-semibold text-sm text-primary">3 / 5</span>
            </div>
            <div className="w-full bg-surface-container-highest rounded-full h-1.5">
              <div className="bg-secondary h-1.5 rounded-full" style={{ width: '60%' }}></div>
            </div>
          </div>
        </div>

        {/* Recent Transactions Table */}
        <div className="col-span-1 md:col-span-12 bg-surface-container-lowest border border-outline-variant shadow-sm rounded-xl overflow-hidden mt-2">
          <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-bright">
            <h2 className="text-xl font-hanken font-semibold text-primary">Recent Transactions</h2>
            <button className="border border-outline-variant text-on-surface-variant hover:text-primary hover:bg-surface-container-low font-semibold text-sm px-4 py-1.5 rounded-lg transition-colors bg-surface-container-lowest">View All</button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container text-on-surface-variant border-b border-outline-variant">
                  <th className="p-4 font-semibold text-sm whitespace-nowrap">Date / Time</th>
                  <th className="p-4 font-semibold text-sm">Type</th>
                  <th className="p-4 font-semibold text-sm">Asset</th>
                  <th className="p-4 font-semibold text-sm text-right">Amount</th>
                  <th className="p-4 font-semibold text-sm text-center">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm text-on-surface">
                
                <tr className="border-l-[4px] border-secondary bg-surface-bright border-b border-outline-variant hover:bg-surface-container-low transition-colors group">
                  <td className="p-4 whitespace-nowrap group-hover:text-primary">
                    Oct 24, 2024 <span className="text-on-surface-variant text-xs ml-2">14:32</span>
                  </td>
                  <td className="p-4 font-semibold text-secondary">Deposit</td>
                  <td className="p-4 font-mono">USDT</td>
                  <td className="p-4 text-right font-bold text-base text-secondary">+5,000.00</td>
                  <td className="p-4 text-center">
                    <span className="inline-block bg-surface-container border border-secondary-container text-secondary px-3 py-1 rounded-full font-semibold text-[11px] uppercase tracking-wider">Complete</span>
                  </td>
                </tr>
                
                <tr className="border-l-[4px] border-primary bg-surface-container-lowest border-b border-outline-variant hover:bg-surface-container-low transition-colors group">
                  <td className="p-4 whitespace-nowrap group-hover:text-primary">
                    Oct 22, 2024 <span className="text-on-surface-variant text-xs ml-2">09:15</span>
                  </td>
                  <td className="p-4 font-semibold text-primary">Withdrawal</td>
                  <td className="p-4 font-mono">THB</td>
                  <td className="p-4 text-right font-bold text-base text-primary">-150,000.00</td>
                  <td className="p-4 text-center">
                    <span className="inline-block bg-surface-container border border-outline-variant text-on-surface-variant px-3 py-1 rounded-full font-semibold text-[11px] uppercase tracking-wider">Processing</span>
                  </td>
                </tr>
                
                <tr className="border-l-[4px] border-secondary bg-surface-bright hover:bg-surface-container-low transition-colors group">
                  <td className="p-4 whitespace-nowrap group-hover:text-primary">
                    Oct 18, 2024 <span className="text-on-surface-variant text-xs ml-2">18:45</span>
                  </td>
                  <td className="p-4 font-semibold text-secondary">Deposit</td>
                  <td className="p-4 font-mono">USDT</td>
                  <td className="p-4 text-right font-bold text-base text-secondary">+1,250.00</td>
                  <td className="p-4 text-center">
                    <span className="inline-block bg-surface-container border border-secondary-container text-secondary px-3 py-1 rounded-full font-semibold text-[11px] uppercase tracking-wider">Complete</span>
                  </td>
                </tr>
                
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
