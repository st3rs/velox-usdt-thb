import React from 'react';
import { Save, Wallet, Users, Building, Search, X, TrendingUp, History, Info } from 'lucide-react';

interface AdminDashboardProps {}

export default function AdminDashboard({}: AdminDashboardProps) {
  return (
    <div className="flex flex-col gap-6 w-full max-w-6xl mx-auto pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-[28px] leading-[36px] font-hanken font-bold text-primary">Fee & Commission Management</h1>
          <p className="text-sm text-on-surface-variant mt-1">Configure platform exchange fees, network offsets, and referral reward structures.</p>
        </div>
        <button className="bg-black text-white hover:bg-black/90 font-semibold px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-colors whitespace-nowrap">
          <Save className="w-4 h-4" />
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Column */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Global Fee Configuration */}
          <div className="bg-white border border-outline-variant shadow-sm rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Wallet className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-hanken font-bold text-primary">Global Fee Configuration</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="flex items-center gap-1.5 text-sm font-semibold text-primary mb-2">
                  Base Swap Fee (USDT &rarr; THB) <Info className="w-3.5 h-3.5 text-on-surface-variant" />
                </label>
                <div className="relative">
                  <input type="text" className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-2.5 text-lg font-bold text-primary focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" defaultValue="0.15" />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-primary font-bold text-lg">%</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-primary mb-2">Minimum Transaction Fee</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary font-bold text-lg">&#3647;</span>
                  <input type="text" className="w-full bg-surface border border-outline-variant rounded-lg pl-10 pr-4 py-2.5 text-lg font-bold text-primary focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" defaultValue="10.00" />
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-primary mb-4">Gas / Network Fee Offset</label>
              <div className="flex items-center gap-6 mb-2">
                <input type="range" min="0" max="100" defaultValue="75" className="flex-1 accent-primary h-1.5 bg-outline-variant rounded-lg appearance-none cursor-pointer" />
                <div className="w-20 border border-outline-variant rounded-lg text-center py-2 font-bold text-primary">
                  75%
                </div>
              </div>
              <p className="text-sm text-on-surface-variant flex items-center gap-1">Percentage of network costs subsidized by platform revenue.</p>
            </div>
          </div>

          {/* Commission & Referral Structure */}
          <div className="bg-white border border-outline-variant shadow-sm rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-hanken font-bold text-primary">Commission & Referral Structure</h2>
            </div>

            <div className="bg-surface border border-outline-variant rounded-lg p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-semibold text-primary mb-0.5">Standard Referral Share</h3>
                <p className="text-sm text-on-surface-variant">Percentage of trading fee routed to the inviter.</p>
              </div>
              <div className="flex items-center gap-3">
                <input type="text" className="bg-white border border-outline-variant rounded-md w-20 text-center py-1.5 font-bold text-primary focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" defaultValue="20" />
                <span className="font-bold text-primary">%</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="border border-outline-variant rounded-xl p-4 flex flex-col items-center justify-center relative bg-white">
                <div className="text-xs font-bold text-on-surface-variant tracking-wider uppercase mb-1">Tier 1</div>
                <div className="text-[28px] leading-none font-bold text-primary mb-1">20%</div>
                <div className="text-xs text-on-surface-variant">Vol &lt; 100k USDT</div>
              </div>
              <div className="border-2 border-secondary rounded-xl p-4 flex flex-col items-center justify-center relative bg-[#f1fcf5]">
                <div className="absolute -top-3 bg-secondary text-on-secondary text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full">Most Active</div>
                <div className="text-xs font-bold text-secondary tracking-wider uppercase mb-1">Tier 2</div>
                <div className="text-[28px] leading-none font-bold text-primary mb-1">25%</div>
                <div className="text-xs text-on-surface-variant">Vol &gt; 100k USDT</div>
              </div>
              <div className="border border-outline-variant rounded-xl p-4 flex flex-col items-center justify-center relative bg-white">
                <div className="text-xs font-bold text-on-surface-variant tracking-wider uppercase mb-1">Tier 3 (VIP)</div>
                <div className="text-[28px] leading-none font-bold text-primary mb-1">35%</div>
                <div className="text-xs text-on-surface-variant">Vol &gt; 500k USDT</div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-primary mb-2">Payout Frequency</label>
              <select className="w-full appearance-none bg-white border border-outline-variant rounded-lg p-3 text-primary font-medium focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors cursor-pointer bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M5%207.5L10%2012.5L15%207.5%22%20stroke%3D%22%236b7280%22%20stroke-width%3D%221.5%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:calc(100%-1rem)_center]">
                <option>Daily at 00:00 UTC</option>
                <option>Weekly on Monday</option>
                <option>Monthly (1st) </option>
              </select>
            </div>
          </div>

          {/* Institutional & Overrides */}
          <div className="bg-white border border-outline-variant shadow-sm rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Building className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-hanken font-bold text-primary">Institutional & Overrides</h2>
            </div>
            
            <div className="bg-surface border border-outline-variant rounded-lg p-5 flex justify-between items-center mb-6">
              <div className="pr-8">
                <h3 className="font-semibold text-primary mb-1">Dynamic Volume-Based Fees</h3>
                <p className="text-sm text-on-surface-variant">Automatically reduce fees for high-volume traders based on 30-day rolling volume.</p>
              </div>
              <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in mt-1 shrink-0">
                <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer outline-none checked:right-0 checked:border-secondary border-outline-variant" defaultChecked />
                <label htmlFor="toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-outline-variant cursor-pointer peer-checked:bg-secondary transition-colors" style={{ backgroundColor: '#10b981' }}></label>
                <style dangerouslySetInnerHTML={{__html: `
                  .toggle-checkbox:checked { right: 0; border-color: #10b981; }
                  .toggle-checkbox:checked + .toggle-label { background-color: #10b981; }
                  .toggle-checkbox { right: 1.5rem; transition: right 0.2s; border-color: #f3f4f6; }
                `}} />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-semibold text-primary">Fee-Exempt Whitelist (Institutional Wallets)</label>
                <button className="text-secondary hover:underline text-sm font-semibold">Manage List (12)</button>
              </div>
              <div className="relative mb-3">
                <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                <input type="text" placeholder="Search wallet address or partner name..." className="w-full bg-white border border-outline-variant rounded-lg pl-10 pr-4 py-2.5 text-primary focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors" />
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 bg-surface border border-outline-variant text-primary text-sm px-3 py-1 rounded-md">
                  Partner A
                  <button className="text-on-surface-variant hover:text-primary"><X className="w-3.5 h-3.5" /></button>
                </span>
                <span className="inline-flex items-center gap-1.5 bg-surface border border-outline-variant text-primary text-sm px-3 py-1 rounded-md">
                  Liquidity Prov 1
                  <button className="text-on-surface-variant hover:text-primary"><X className="w-3.5 h-3.5" /></button>
                </span>
              </div>
            </div>

          </div>

        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-6">
          
          {/* Revenue Impact */}
          <div className="bg-[#1e2330] rounded-xl p-6 text-white shadow-sm border border-[#2d3345]">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-white/90" />
              <h2 className="text-xl font-hanken font-bold">Revenue Impact</h2>
            </div>
            
            <div className="bg-[#2a3040] rounded-lg p-5 mb-4 border border-[#3b4152]">
              <div className="text-sm font-medium text-white/70 mb-1">Proj. 30D Fee Revenue</div>
              <div className="text-[28px] leading-tight font-bold mb-1">142,500 <span className="font-normal text-xl text-white/70">USDT</span></div>
              <div className="text-secondary text-sm font-semibold flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" /> +4.2% vs Current
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-[#2a3040] rounded-lg p-4 border border-[#3b4152]">
                <div className="text-xs tracking-wider uppercase font-bold text-white/60 mb-1">Est. Payouts</div>
                <div className="text-xl font-bold">28,500</div>
              </div>
              <div className="bg-[#2a3040] rounded-lg p-4 border border-[#3b4152]">
                 <div className="text-xs tracking-wider uppercase font-bold text-white/60 mb-1">Net Retained</div>
                <div className="text-xl font-bold">114,000</div>
              </div>
            </div>

            <p className="text-xs text-white/50 italic leading-relaxed">
              *Projections based on previous 30-day volume holding constant with new fee structure applied.
            </p>
          </div>

          {/* Recent Changes */}
          <div className="bg-white border border-outline-variant shadow-sm rounded-xl overflow-hidden">
             <div className="p-4 border-b border-outline-variant flex justify-between items-center">
              <h2 className="font-hanken font-bold text-primary flex items-center gap-2">
                <History className="w-4 h-4 text-on-surface-variant" />
                Recent Changes
              </h2>
              <button className="text-sm font-semibold text-secondary hover:underline">View All</button>
            </div>
            <div className="divide-y divide-outline-variant text-sm">
              <div className="p-4 flex justify-between">
                <div>
                  <div className="font-semibold text-primary mb-0.5">Base Fee: 0.15%</div>
                  <div className="text-on-surface-variant text-xs">was 0.18%</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-on-surface-variant text-xs mb-0.5">ADM-892</div>
                  <div className="text-on-surface-variant text-xs">2h ago</div>
                </div>
              </div>
              <div className="p-4 flex justify-between">
                <div>
                  <div className="font-semibold text-primary mb-0.5">Tier 2 Share: 25%</div>
                  <div className="text-on-surface-variant text-xs">was 22%</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-on-surface-variant text-xs mb-0.5">ADM-401</div>
                  <div className="text-on-surface-variant text-xs">Yesterday</div>
                </div>
              </div>
               <div className="p-4 flex justify-between">
                <div>
                  <div className="font-semibold text-primary mb-0.5">Whitelist Added</div>
                  <div className="text-on-surface-variant text-xs">Partner A</div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-on-surface-variant text-xs mb-0.5">ADM-892</div>
                  <div className="text-on-surface-variant text-xs">Oct 12</div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
