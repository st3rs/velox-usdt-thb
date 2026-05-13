import React from 'react';
import { Bolt, ShieldCheck, Key, Settings, ArrowDown, ChevronDown, Info } from 'lucide-react';
import TopNav from '../components/layout/TopNav';
import USDTLogo from '../components/USDTLogo';
import { PageView } from '../App';

interface LandingPageProps {
  onNavigate: (page: PageView) => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-screen flex flex-col font-inter bg-background text-on-background">
      <TopNav currentPage="landing" userRole="guest" onNavigate={onNavigate} isStandalone />
      
      <main className="flex-grow flex flex-col justify-center py-12 relative overflow-hidden">
        {/* Abstract Background Decoration */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-40">
          <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[50%] bg-surface-container-low rounded-full blur-[100px]" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-surface-container-low rounded-full blur-[80px]" />
        </div>

        <div className="w-full max-w-[1280px] mx-auto px-4 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Column: Value Prop */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 bg-surface-container px-3 py-1 rounded-full w-max border border-outline-variant">
                <span className="w-2 h-2 rounded-full bg-secondary"></span>
                <span className="font-semibold text-sm text-on-surface">Live Market Data</span>
              </div>
              
              <h1 className="text-[48px] leading-[56px] font-bold text-primary tracking-tight font-hanken">
                The Fastest<br/>
                <span className="text-secondary">USDT to THB</span> Exchange.
              </h1>
              
              <div className="flex flex-col gap-4 mt-2">
                <div className="flex items-center gap-3">
                  <Bolt className="text-secondary w-6 h-6" />
                  <span className="text-lg text-on-surface-variant">Lightning fast, instant settlement.</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="text-secondary w-6 h-6" />
                  <span className="text-lg text-on-surface-variant">No KYC required. Complete privacy.</span>
                </div>
                <div className="flex items-center gap-3">
                  <Key className="text-secondary w-6 h-6" />
                  <span className="text-lg text-on-surface-variant">Exclusive invite-only access.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Exchange Widget */}
          <div className="lg:col-span-6 w-full flex justify-end">
            <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-lg p-6 w-full max-w-lg relative z-20">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-primary font-hanken">Swap Instantly</h2>
                <button className="text-on-surface-variant hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container-low">
                  <Settings className="w-5 h-5" />
                </button>
              </div>

              {/* You Pay */}
              <div className="bg-surface-container-low rounded-lg p-4 border border-transparent focus-within:border-secondary transition-colors group">
                <label className="font-semibold text-sm text-on-surface-variant block mb-1">You Pay</label>
                <div className="flex justify-between items-center">
                  <input 
                    type="text" 
                    className="bg-transparent border-none p-0 text-[32px] leading-[40px] font-bold text-primary w-2/3 focus:ring-0 outline-none" 
                    placeholder="0.00" 
                    defaultValue="1,000.00"
                  />
                  <button className="flex items-center gap-1 bg-surface-container-lowest border border-outline-variant rounded-full px-3 py-2 hover:bg-surface-container transition-colors">
                  <USDTLogo className="w-6 h-6" />
                    <span className="font-semibold text-primary text-base">USDT</span>
                    <ChevronDown className="w-5 h-5 text-on-surface-variant" />
                  </button>
                </div>
                <div className="text-sm text-on-surface-variant mt-1">Balance: 5,420.00</div>
              </div>

              {/* Swap Icon Divider */}
              <div className="relative h-4 flex items-center justify-center -my-2 z-10">
                <button className="bg-surface-container-lowest border border-outline-variant rounded-full p-2 shadow-sm text-on-surface-variant hover:text-primary hover:border-outline transition-all absolute">
                  <ArrowDown className="w-6 h-6" />
                </button>
              </div>

              {/* You Receive */}
              <div className="bg-surface-container-low rounded-lg p-4 border border-transparent focus-within:border-secondary transition-colors group mt-2">
                <label className="font-semibold text-sm text-on-surface-variant block mb-1">You Receive</label>
                <div className="flex justify-between items-center">
                  <input 
                    type="text" 
                    className="bg-transparent border-none p-0 text-[32px] leading-[40px] font-bold text-primary w-2/3 focus:ring-0 outline-none" 
                    placeholder="0.00" 
                    defaultValue="35,420.00"
                  />
                  <button className="flex items-center gap-1 bg-surface-container-lowest border border-outline-variant rounded-full px-3 py-2 hover:bg-surface-container transition-colors">
                    <span className="w-6 h-6 rounded-full bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ea/Thai_baht_coin.jpg')] bg-cover bg-center" />
                    <span className="font-semibold text-primary text-base">THB</span>
                    <ChevronDown className="w-5 h-5 text-on-surface-variant" />
                  </button>
                </div>
                <div className="text-sm text-on-surface-variant mt-1">1 USDT = 35.42 THB</div>
              </div>

              {/* Summary Info */}
              <div className="mt-4 px-1 flex flex-col gap-1">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-on-surface-variant flex items-center gap-1">
                    Network Fee <Info className="w-3 h-3" />
                  </span>
                  <span className="text-sm text-primary">0.00 USDT</span>
                </div>
                <div className="flex justify-between items-center mt-1">
                  <span className="text-sm text-on-surface-variant flex items-center gap-1">
                    Est. Processing <Info className="w-3 h-3" />
                  </span>
                  <span className="text-sm text-secondary font-semibold">Instant</span>
                </div>
              </div>

              {/* CTA Button */}
              <button 
                onClick={() => onNavigate('dashboard')}
                className="w-full mt-6 bg-primary text-on-primary py-4 rounded-xl font-semibold text-base tracking-wider uppercase hover:opacity-90 transition-opacity flex justify-center items-center shadow-md"
              >
                Start Exchange
              </button>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-surface-container-lowest text-on-surface-variant text-sm border-t border-outline-variant w-full mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center py-8 px-4 md:px-12 max-w-[1280px] mx-auto gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2 cursor-pointer group" onClick={() => onNavigate('landing')}>
              <div className="bg-gradient-to-tr from-secondary to-primary p-1 rounded-lg shadow-sm">
                <svg 
                  className="w-5 h-5 text-surface-container-lowest" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-2xl font-hanken font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent tracking-tighter italic">
                Velox
              </span>
            </div>
            <span className="text-on-surface-variant/80">© 2024 Velox. All rights reserved.</span>
          </div>
          <nav className="flex flex-wrap justify-center md:justify-end items-center gap-4">
            <a href="#" className="hover:text-secondary transition-colors opacity-80 hover:opacity-100 hover:underline">Terms of Service</a>
            <a href="#" className="hover:text-secondary transition-colors opacity-80 hover:opacity-100 hover:underline">Privacy Policy</a>
            <a href="#" className="hover:text-secondary transition-colors opacity-80 hover:opacity-100 hover:underline">Contact Support</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
