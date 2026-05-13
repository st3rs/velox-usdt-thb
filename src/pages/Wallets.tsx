import React, { useState } from 'react';
import { ArrowDown, ArrowUp, Copy, ExternalLink, ShieldCheck, AlertTriangle, X, ChevronDown } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import USDTLogo from '../components/USDTLogo';
import { useWallet } from '../contexts/WalletContext';

export default function Wallets() {
  const { balances, deposit, withdraw } = useWallet();
  const [activeTab, setActiveTab] = useState<'balances' | 'deposit' | 'withdraw'>('balances');
  const [selectedAsset, setSelectedAsset] = useState<'USDT' | 'THB'>('USDT');
  const [selectedNetwork, setSelectedNetwork] = useState<'TRC20' | 'ERC20'>('TRC20');

  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawAddress, setWithdrawAddress] = useState('');
  const [isWithdrawConfirmOpen, setIsWithdrawConfirmOpen] = useState(false);
  const [isDepositConfirmOpen, setIsDepositConfirmOpen] = useState(false);
  const [isWithdrawing, setIsWithdrawing] = useState(false);

  const handleConfirmWithdrawal = async () => {
    setIsWithdrawing(true);
    const amount = parseFloat(withdrawAmount);
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (!isNaN(amount) && amount > 0) {
      withdraw(selectedAsset, amount);
    }
    
    setIsWithdrawing(false);
    setIsWithdrawConfirmOpen(false);
    setWithdrawAmount('');
    setWithdrawAddress('');
    setActiveTab('balances');
  };

  const handleConfirmDeposit = () => {
    const amount = parseFloat(depositAmount);
    if (!isNaN(amount) && amount > 0) {
      deposit(selectedAsset, amount);
    }
    setIsDepositConfirmOpen(false);
    setDepositAmount('');
    setActiveTab('balances');
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-2">
        <h1 className="text-2xl font-hanken font-bold text-primary">Wallets & Funds</h1>
      </div>

      <div className="flex gap-4 border-b border-outline-variant mb-4">
        <button 
          className={`pb-2 font-semibold text-sm ${activeTab === 'balances' ? 'text-secondary border-b-2 border-secondary' : 'text-on-surface-variant hover:text-primary transition-colors'}`}
          onClick={() => setActiveTab('balances')}
        >
          Balances
        </button>
        <button 
          className={`pb-2 font-semibold text-sm ${activeTab === 'deposit' ? 'text-secondary border-b-2 border-secondary' : 'text-on-surface-variant hover:text-primary transition-colors'}`}
          onClick={() => setActiveTab('deposit')}
        >
          Deposit
        </button>
        <button 
          className={`pb-2 font-semibold text-sm ${activeTab === 'withdraw' ? 'text-secondary border-b-2 border-secondary' : 'text-on-surface-variant hover:text-primary transition-colors'}`}
          onClick={() => setActiveTab('withdraw')}
        >
          Withdraw
        </button>
      </div>

      {activeTab === 'balances' && (
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface-container-lowest border border-outline-variant shadow-sm rounded-xl p-6">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                  <USDTLogo className="w-10 h-10" />
                  <div>
                    <h3 className="font-hanken font-bold text-lg text-primary">Tether</h3>
                    <span className="text-sm font-semibold text-on-surface-variant">USDT</span>
                  </div>
                </div>
              </div>
              <div className="mb-6">
                <div className="text-3xl font-bold text-primary font-mono tracking-tight">
                  {balances.USDT.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="text-sm font-semibold text-on-surface-variant mt-1">
                  ≈ {(balances.USDT * 35.42).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} THB
                </div>
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={() => { setSelectedAsset('USDT'); setActiveTab('deposit'); }}
                  className="flex-1 bg-surface-container-high hover:bg-surface-container-highest text-primary font-semibold py-2 rounded-lg transition-colors border border-outline-variant flex items-center justify-center gap-2"
                >
                  <ArrowDown className="w-4 h-4" /> Deposit
                </button>
                <button 
                  onClick={() => { setSelectedAsset('USDT'); setActiveTab('withdraw'); }}
                  className="flex-1 bg-surface-container-low hover:bg-surface-container-high text-primary font-semibold py-2 rounded-lg transition-colors border border-outline-variant flex items-center justify-center gap-2"
                >
                  <ArrowUp className="w-4 h-4" /> Withdraw
                </button>
              </div>
            </div>

            <div className="bg-surface-container-lowest border border-outline-variant shadow-sm rounded-xl p-6">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ea/Thai_baht_coin.jpg')] bg-cover bg-center" />
                  <div>
                    <h3 className="font-hanken font-bold text-lg text-primary">Thai Baht</h3>
                    <span className="text-sm font-semibold text-on-surface-variant">THB</span>
                  </div>
                </div>
              </div>
              <div className="mb-6">
                <div className="text-3xl font-bold text-primary font-mono tracking-tight">
                  {balances.THB.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
                <div className="text-sm font-semibold text-on-surface-variant mt-1">
                  ≈ {(balances.THB / 35.42).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT
                </div>
              </div>
              <div className="flex gap-3">
                <button 
                  onClick={() => { setSelectedAsset('THB'); setActiveTab('deposit'); }}
                  className="flex-1 bg-surface-container-high hover:bg-surface-container-highest text-primary font-semibold py-2 rounded-lg transition-colors border border-outline-variant flex items-center justify-center gap-2"
                >
                  <ArrowDown className="w-4 h-4" /> Deposit
                </button>
                <button 
                  onClick={() => { setSelectedAsset('THB'); setActiveTab('withdraw'); }}
                  className="flex-1 bg-surface-container-low hover:bg-surface-container-high text-primary font-semibold py-2 rounded-lg transition-colors border border-outline-variant flex items-center justify-center gap-2"
                >
                  <ArrowUp className="w-4 h-4" /> Withdraw
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'deposit' && (
        <div className="bg-surface-container-lowest border border-outline-variant shadow-sm rounded-xl p-8 w-full max-w-2xl mx-auto">
          <h2 className="text-xl font-hanken font-semibold text-primary mb-6">Deposit Funds</h2>
          
          <div className="flex flex-col gap-6">
            <div>
              <label className="block text-sm font-semibold text-on-surface-variant mb-2">Select Asset</label>
              <div className="flex gap-4">
                <button 
                  onClick={() => setSelectedAsset('USDT')}
                  className={`flex-1 border p-4 rounded-xl flex items-center gap-3 transition-colors ${selectedAsset === 'USDT' ? 'border-secondary bg-surface-bright' : 'border-outline-variant hover:bg-surface-container-low'}`}
                >
                  <USDTLogo className="w-8 h-8" />
                  <span className="font-bold text-primary">USDT</span>
                </button>
                <button 
                  onClick={() => setSelectedAsset('THB')}
                  className={`flex-1 border p-4 rounded-xl flex items-center gap-3 transition-colors ${selectedAsset === 'THB' ? 'border-secondary bg-surface-bright' : 'border-outline-variant hover:bg-surface-container-low'}`}
                >
                  <div className="w-8 h-8 rounded-full bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ea/Thai_baht_coin.jpg')] bg-cover bg-center" />
                  <span className="font-bold text-primary">THB</span>
                </button>
              </div>
            </div>

            {selectedAsset === 'USDT' ? (
              <div className="flex flex-col gap-6">
                <div>
                  <label className="block text-sm font-semibold text-on-surface-variant mb-2">Select Network</label>
                  <div className="relative">
                    <select 
                      value={selectedNetwork}
                      onChange={(e) => setSelectedNetwork(e.target.value as 'TRC20' | 'ERC20')}
                      className="w-full appearance-none bg-surface border border-outline-variant rounded-xl p-3 pl-4 pr-10 font-bold text-primary focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-colors cursor-pointer"
                    >
                      <option value="TRC20">TRC20 (Tron)</option>
                      <option value="ERC20">ERC20 (Ethereum)</option>
                    </select>
                    <ChevronDown className="w-5 h-5 absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" />
                  </div>
                </div>

                <div className="bg-surface p-6 rounded-xl border border-outline-variant">
                  <div className="flex justify-center mb-6">
                    <div className="bg-error/10 text-error px-4 py-2 rounded-lg flex items-center justify-center gap-2 text-sm font-semibold max-w-max">
                      <AlertTriangle className="w-5 h-5 shrink-0" />
                      <span>Send only USDT on {selectedNetwork} network to this address.</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-40 h-40 bg-white p-2 rounded-xl flex items-center justify-center border border-outline-variant">
                      <QRCodeSVG value={selectedNetwork === 'TRC20' ? "TNP1Q1Yqj4BkWbH7U7xXqXpT7XqXpT7XqX" : "0x71C7656EC7ab88b098defB751B7401B5f6d8976F"} size={144} className="w-full h-full" />
                    </div>
                    <div className="w-full">
                      <label className="block text-sm font-semibold text-on-surface-variant mb-1">Deposit Address ({selectedNetwork})</label>
                      <div className="flex items-center gap-2">
                         <input 
                           type="text" 
                           className="flex-1 bg-surface border border-outline-variant rounded-lg px-4 py-2 text-primary font-mono text-sm outline-none cursor-text truncate" 
                           value={selectedNetwork === 'TRC20' ? "TNP1Q1Yqj4BkWbH7U7xXqXpT7XqXpT7XqX" : "0x71C7656EC7ab88b098defB751B7401B5f6d8976F"} 
                           readOnly 
                         />
                         <button 
                           onClick={() => {
                             const address = selectedNetwork === 'TRC20' ? "TNP1Q1Yqj4BkWbH7U7xXqXpT7XqXpT7XqX" : "0x71C7656EC7ab88b098defB751B7401B5f6d8976F";
                             navigator.clipboard.writeText(address);
                             alert('Address copied to clipboard!');
                           }}
                           className="p-2 bg-surface-container-high rounded-lg hover:bg-surface-container-highest transition-colors border border-outline-variant text-primary shrink-0" title="Copy Address">
                           <Copy className="w-5 h-5" />
                         </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
               <div className="bg-surface p-6 rounded-xl border border-outline-variant flex flex-col gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-on-surface-variant mb-1">Amount to Deposit</label>
                    <div className="relative">
                      <input 
                        type="number" 
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-primary font-mono text-lg outline-none focus:border-secondary transition-colors"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 font-semibold text-on-surface-variant">THB</span>
                    </div>
                  </div>
                  
                  <div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant">
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      Please transfer the exact amount from your verified bank account to our institutional holding account. Deposits typically process within 5 minutes.
                    </p>
                  </div>

                  <button 
                    onClick={() => setIsDepositConfirmOpen(true)}
                    disabled={!depositAmount || parseFloat(depositAmount) <= 0}
                    className="w-full bg-primary text-on-primary font-bold py-3 rounded-lg hover:opacity-90 transition-opacity mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Confirm Deposit
                  </button>
               </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'withdraw' && (
        <div className="bg-surface-container-lowest border border-outline-variant shadow-sm rounded-xl p-8 w-full max-w-2xl mx-auto">
          <h2 className="text-xl font-hanken font-semibold text-primary mb-6">Withdraw Funds</h2>
          
          <div className="flex flex-col gap-6">
             <div>
              <label className="block text-sm font-semibold text-on-surface-variant mb-2">Select Asset</label>
              <div className="flex gap-4">
                <button 
                  onClick={() => setSelectedAsset('USDT')}
                  className={`flex-1 border p-4 rounded-xl flex items-center gap-3 transition-colors ${selectedAsset === 'USDT' ? 'border-secondary bg-surface-bright' : 'border-outline-variant hover:bg-surface-container-low'}`}
                >
                  <USDTLogo className="w-8 h-8" />
                  <span className="font-bold text-primary">USDT</span>
                </button>
                <button 
                  onClick={() => setSelectedAsset('THB')}
                  className={`flex-1 border p-4 rounded-xl flex items-center gap-3 transition-colors ${selectedAsset === 'THB' ? 'border-secondary bg-surface-bright' : 'border-outline-variant hover:bg-surface-container-low'}`}
                >
                  <div className="w-8 h-8 rounded-full bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ea/Thai_baht_coin.jpg')] bg-cover bg-center" />
                  <span className="font-bold text-primary">THB</span>
                </button>
              </div>
            </div>

            <div className="bg-surface p-6 rounded-xl border border-outline-variant flex flex-col gap-4">
               <div>
                  <div className="flex justify-between mb-1">
                    <label className="text-sm font-semibold text-on-surface-variant">Withdrawal Address / Bank</label>
                    <span className="text-xs font-semibold text-secondary hover:underline cursor-pointer flex items-center gap-1">Manage Whitelist <ExternalLink className="w-3 h-3"/></span>
                  </div>
                  <input 
                    type="text" 
                    value={withdrawAddress}
                    onChange={(e) => setWithdrawAddress(e.target.value)}
                    placeholder={selectedAsset === 'USDT' ? "Enter TRC20 Address" : "Select Bank Account"}
                    className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-primary outline-none focus:border-secondary transition-colors"
                  />
               </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <label className="text-sm font-semibold text-on-surface-variant">Amount</label>
                    <span className="text-xs font-semibold text-primary">
                      Available: {balances[selectedAsset].toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="relative">
                    <input 
                      type="number" 
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-3 text-primary font-mono text-lg outline-none focus:border-secondary transition-colors"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 font-semibold text-on-surface-variant">{selectedAsset}</span>
                  </div>
                </div>

                <div className="rounded-lg p-4 bg-surface-container-low border border-outline-variant flex flex-col gap-2 mt-2">
                   <div className="flex justify-between text-sm">
                     <span className="text-on-surface-variant font-semibold">Asset</span>
                     <span className="text-primary font-mono">{selectedAsset}</span>
                   </div>
                   <div className="flex justify-between text-sm">
                     <span className="text-on-surface-variant font-semibold">Withdraw Amount</span>
                     <span className="text-primary font-mono">{withdrawAmount || '0.00'} {selectedAsset}</span>
                   </div>
                   <div className="flex justify-between text-sm">
                     <span className="text-on-surface-variant font-semibold">Destination {selectedAsset === 'USDT' ? 'Address' : 'Bank'}</span>
                     <span className="text-primary font-mono text-right max-w-[50%] truncate" title={withdrawAddress}>{withdrawAddress || '-'}</span>
                   </div>
                   <div className="flex justify-between text-sm">
                     <span className="text-on-surface-variant font-semibold">Network Fee</span>
                     <span className="text-primary font-mono">{selectedAsset === 'USDT' ? '1.50 USDT' : '0.00 THB'}</span>
                   </div>
                   <div className="flex justify-between border-t border-outline-variant mt-2 pt-2">
                     <span className="text-primary font-bold">You will receive</span>
                     <span className="text-secondary font-bold font-mono">
                       {withdrawAmount ? Math.max(0, parseFloat(withdrawAmount) - (selectedAsset === 'USDT' ? 1.5 : 0)).toFixed(2) : '0.00'} {selectedAsset}
                     </span>
                   </div>
                </div>

                <button 
                  onClick={() => setIsWithdrawConfirmOpen(true)}
                  disabled={!withdrawAmount || !withdrawAddress || parseFloat(withdrawAmount) > balances[selectedAsset] || parseFloat(withdrawAmount) <= 0}
                  className="w-full bg-primary text-on-primary font-bold py-3 rounded-lg hover:opacity-90 transition-opacity mt-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                   Request Withdrawal
                </button>
            </div>
          </div>
        </div>
      )}

      {/* Deposit Confirmation Dialog */}
      {isDepositConfirmOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-6 border-b border-outline-variant">
              <h3 className="font-hanken font-bold text-xl text-primary flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-secondary" />
                Confirm Deposit
              </h3>
              <button 
                onClick={() => setIsDepositConfirmOpen(false)}
                className="text-on-surface-variant hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container-low"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6">
              <p className="text-on-surface-variant mb-6 text-sm">
                Please confirm the deposit amount. (In a real app, this would show payment instructions).
              </p>
              
              <div className="bg-surface-container rounded-lg p-4 flex flex-col gap-3 mb-6">
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-on-surface-variant">Asset</span>
                    <span className="text-primary font-semibold">{selectedAsset}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant font-semibold">Deposit Amount</span>
                    <span className="text-primary font-bold">{depositAmount || '0.00'} {selectedAsset}</span>
                  </div>
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setIsDepositConfirmOpen(false)}
                  className="flex-1 bg-surface-container-high hover:bg-surface-container-highest text-primary font-semibold py-3 rounded-lg transition-colors border border-outline-variant"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleConfirmDeposit}
                  className="flex-1 bg-primary text-on-primary font-bold py-3 rounded-lg hover:opacity-90 transition-opacity"
                >
                  Confirm Deposit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Withdrawal Confirmation Dialog */}
      {isWithdrawConfirmOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-6 border-b border-outline-variant">
              <h3 className="font-hanken font-bold text-xl text-primary flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-secondary" />
                Confirm Withdrawal
              </h3>
              <button 
                onClick={() => setIsWithdrawConfirmOpen(false)}
                className="text-on-surface-variant hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container-low"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6">
              <p className="text-on-surface-variant mb-6 text-sm">
                Please review your withdrawal details carefully. This action cannot be undone.
              </p>
              
              <div className="bg-surface-container rounded-lg p-4 flex flex-col gap-3 mb-6">
                 <div className="flex justify-between items-center text-sm">
                    <span className="text-on-surface-variant">Asset</span>
                    <span className="text-primary font-semibold">{selectedAsset}</span>
                  </div>
                  <div className="flex flex-col gap-1 text-sm border-b border-outline-variant pb-3 mb-1">
                    <span className="text-on-surface-variant">Destination {selectedAsset === 'USDT' ? 'Address' : 'Bank'}</span>
                    <span className="text-primary font-mono text-xs break-all bg-surface p-2 rounded-md">{withdrawAddress}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant font-semibold">Withdraw Amount</span>
                    <span className="text-primary font-bold">{withdrawAmount || '0.00'} {selectedAsset}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-on-surface-variant">Network Fee</span>
                    <span className="text-secondary">{selectedAsset === 'USDT' ? '1.50 USDT' : '0.00 THB'}</span>
                  </div>
                  <div className="w-full border-t border-outline-variant my-1"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant font-semibold">You will receive</span>
                    <span className="text-secondary font-bold text-lg">
                      {withdrawAmount ? Math.max(0, parseFloat(withdrawAmount) - (selectedAsset === 'USDT' ? 1.5 : 0)).toFixed(2) : '0.00'} {selectedAsset}
                    </span>
                  </div>
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setIsWithdrawConfirmOpen(false)}
                  disabled={isWithdrawing}
                  className="flex-1 bg-surface-container-high hover:bg-surface-container-highest text-primary font-semibold py-3 rounded-lg transition-colors border border-outline-variant disabled:opacity-50"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleConfirmWithdrawal}
                  disabled={isWithdrawing}
                  className="flex-1 bg-primary text-on-primary font-bold py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isWithdrawing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" />
                      Processing...
                    </>
                  ) : (
                    'Confirm Withdrawal'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
