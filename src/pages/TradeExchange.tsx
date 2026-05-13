import React, { useState, useEffect } from 'react';
import { ArrowDown, LogOut, ChevronDown, Check, Settings, Info, AlertTriangle, X } from 'lucide-react';
import { PageView } from '../App';
import USDTLogo from '../components/USDTLogo';
import { useWallet } from '../contexts/WalletContext';

interface TradeExchangeProps {
}

export default function TradeExchange({}: TradeExchangeProps) {
  const { balances, exchange } = useWallet();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [payAmount, setPayAmount] = useState('');
  const [receiveAmount, setReceiveAmount] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSwapping, setIsSwapping] = useState(false);
  const [inputFeedback, setInputFeedback] = useState('');
  const [activeInput, setActiveInput] = useState<'pay' | 'receive' | null>(null);

  const EXCHANGE_RATE = 35.42;

  useEffect(() => {
    if (activeInput === 'pay') {
      const pay = parseFloat(payAmount);
      if (!isNaN(pay) && pay >= 0) {
        setReceiveAmount((pay * EXCHANGE_RATE * 0.9995).toFixed(2));
      } else {
        setReceiveAmount('');
      }
    } else if (activeInput === 'receive') {
      const receive = parseFloat(receiveAmount);
      if (!isNaN(receive) && receive >= 0) {
        setPayAmount((receive / (EXCHANGE_RATE * 0.9995)).toFixed(6));
      } else {
        setPayAmount('');
      }
    }
    setErrorMessage('');
  }, [payAmount, receiveAmount, activeInput]);

  const handleConfirmTrade = async () => {
    setErrorMessage('');
    setIsSwapping(true);
    
    try {
      const pay = parseFloat(payAmount);
      const receive = parseFloat(receiveAmount);
      
      if (isNaN(pay) || pay <= 0) {
        throw new Error("Please enter a valid amount to swap.");
      }
      
      if (balances.USDT < pay) {
        throw new Error("Insufficient USDT balance for this transaction.");
      }

      // Simulate network request
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      exchange('USDT', 'THB', pay, receive);
      setIsConfirmOpen(false);
      setPayAmount('');
      setReceiveAmount('');
    } catch (error: any) {
      setErrorMessage(error.message || "A network error occurred. Please try again.");
    } finally {
      setIsSwapping(false);
    }
  };

  const isInsufficientBalance = !isNaN(parseFloat(payAmount)) && parseFloat(payAmount) > balances.USDT;

  const handlePayAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setActiveInput('pay');
    const value = e.target.value;
    
    if (value === '') {
      setPayAmount('');
      setInputFeedback('');
      return;
    }

    if (!/^\d*\.?\d*$/.test(value)) {
      setInputFeedback('Please enter a valid numeric amount.');
      setTimeout(() => setInputFeedback(''), 3000);
      return;
    }

    if (value.length > 12) {
      setInputFeedback('Amount exceeds maximum allowed length.');
      setTimeout(() => setInputFeedback(''), 3000);
      return;
    }

    setInputFeedback('');
    setPayAmount(value);
  };

  const handleReceiveAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setActiveInput('receive');
    const value = e.target.value;
    
    if (value === '') {
      setReceiveAmount('');
      setInputFeedback('');
      return;
    }

    if (!/^\d*\.?\d*$/.test(value)) {
      setInputFeedback('Please enter a valid numeric amount.');
      setTimeout(() => setInputFeedback(''), 3000);
      return;
    }

    if (value.length > 15) { // Allow slightly longer for target currency THB
      setInputFeedback('Amount exceeds maximum allowed length.');
      setTimeout(() => setInputFeedback(''), 3000);
      return;
    }

    setInputFeedback('');
    setReceiveAmount(value);
  };

  return (
    <div className="flex flex-col gap-6 w-full h-full min-h-[calc(100vh-8rem)]">
      
      {/* Top Ticker Tape (Simplified for mockup) */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-3 flex gap-4 md:gap-8 shadow-sm overflow-x-auto whitespace-nowrap hide-scrollbar">
        <div className="flex flex-col gap-0.5">
          <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">USDT/THB</span>
          <span className="text-lg font-bold text-secondary font-mono leading-none">35.42 <span className="text-xs font-normal text-on-surface-variant font-sans">Last</span></span>
        </div>
        <div className="flex flex-col gap-0.5 border-l border-outline-variant pl-4 md:pl-8">
          <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">24h Change</span>
          <span className="text-secondary font-semibold text-sm">+0.15%</span>
        </div>
        <div className="flex flex-col gap-0.5 border-l border-outline-variant pl-4 md:pl-8">
          <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">24h Volume</span>
          <span className="text-primary font-semibold text-sm">1,245,600 USDT</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
        
        {/* Left Column: Chart & Order Book */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Chart Container */}
          <div className="bg-surface-container-lowest border border-outline-variant shadow-sm rounded-xl p-4 flex-1 min-h-[300px] flex flex-col">
            <div className="flex justify-between items-center mb-4">
               <h2 className="font-hanken font-semibold text-primary">Price Chart</h2>
               <div className="flex gap-2 bg-surface-container p-1 rounded-md">
                 <button className="px-2 py-1 text-xs font-semibold rounded bg-surface-container-highest text-primary">1H</button>
                 <button className="px-2 py-1 text-xs font-semibold rounded text-on-surface-variant hover:text-primary">4H</button>
                 <button className="px-2 py-1 text-xs font-semibold rounded text-on-surface-variant hover:text-primary">1D</button>
               </div>
            </div>
            
            {/* Fake Abstract Chart using pure CSS/HTML as requested */}
            <div className="w-full flex-grow relative overflow-hidden bg-surface-container-lowest rounded-lg border border-outline-variant/30 mt-2">
              <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="w-full h-full absolute inset-0 opacity-80 z-10">
                <path d="M0,40 Q10,35 20,40 T40,30 T60,20 T80,10 T100,5 L100,50 L0,50 Z" fill="rgba(8, 204, 153, 0.05)" />
                <path d="M0,40 Q10,35 20,40 T40,30 T60,20 T80,10 T100,5" fill="none" stroke="#08CC99" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
              </svg>
              
              {/* Grid Lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-10">
                <div className="w-full border-t border-primary"></div>
                <div className="w-full border-t border-primary"></div>
                <div className="w-full border-t border-primary"></div>
                <div className="w-full border-t border-primary"></div>
              </div>
              
               {/* Hover Line Indicator (Static mockup) */}
              <div className="absolute top-0 bottom-0 left-[80%] border-l border-dashed border-secondary w-px z-20">
                <div className="absolute top-[20%] -left-1.5 w-3 h-3 bg-secondary rounded-full border-2 border-surface-container-lowest"></div>
                <div className="absolute top-[20%] left-4 bg-surface px-2 py-1 rounded text-xs font-mono text-primary font-bold shadow border border-outline-variant">35.42</div>
              </div>
            </div>
          </div>

          {/* Simple Order Book */}
          <div className="bg-surface-container-lowest border border-outline-variant shadow-sm rounded-xl p-0 h-auto md:h-64 flex flex-col md:flex-row overflow-hidden">
             <div className="flex-1 border-b md:border-b-0 md:border-r border-outline-variant">
               <div className="bg-surface-bright px-4 py-2 border-b border-outline-variant flex justify-between text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                 <span>Amount (USDT)</span>
                 <span>Bid (THB)</span>
               </div>
               <div className="p-2 space-y-1 overflow-y-auto h-48 md:h-auto md:max-h-[calc(100%-36px)] font-mono text-sm hide-scrollbar">
                  <div className="flex justify-between px-2 py-1 bg-secondary/5 hover:bg-secondary/10 cursor-pointer rounded transition-colors relative">
                    <div className="absolute left-0 top-0 bottom-0 bg-secondary/10 rounded" style={{width: '60%'}}></div>
                    <span className="text-secondary z-10">2,500.00</span>
                    <span className="text-primary z-10 font-bold">35.41</span>
                  </div>
                  <div className="flex justify-between px-2 py-1 hover:bg-surface-container cursor-pointer rounded transition-colors relative">
                    <div className="absolute left-0 top-0 bottom-0 bg-secondary/10 rounded" style={{width: '20%'}}></div>
                    <span className="text-secondary z-10">850.00</span>
                    <span className="text-primary z-10 font-bold">35.40</span>
                  </div>
                  <div className="flex justify-between px-2 py-1 bg-secondary/5 hover:bg-secondary/10 cursor-pointer rounded transition-colors relative">
                    <div className="absolute left-0 top-0 bottom-0 bg-secondary/10 rounded" style={{width: '90%'}}></div>
                    <span className="text-secondary z-10">4,200.00</span>
                    <span className="text-primary z-10 font-bold">35.38</span>
                  </div>
                   <div className="flex justify-between px-2 py-1 hover:bg-surface-container cursor-pointer rounded transition-colors relative">
                    <div className="absolute left-0 top-0 bottom-0 bg-secondary/10 rounded" style={{width: '10%'}}></div>
                    <span className="text-secondary z-10">100.00</span>
                    <span className="text-primary z-10 font-bold">35.35</span>
                  </div>
               </div>
             </div>
             
             <div className="flex-1">
               <div className="bg-surface-bright px-4 py-2 border-b border-outline-variant flex justify-between text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                 <span>Ask (THB)</span>
                 <span>Amount (USDT)</span>
               </div>
               <div className="p-2 space-y-1 overflow-y-auto h-48 md:h-auto md:max-h-[calc(100%-36px)] font-mono text-sm hide-scrollbar">
                 <div className="flex justify-between px-2 py-1 hover:bg-surface-container cursor-pointer rounded transition-colors relative">
                    <div className="absolute right-0 top-0 bottom-0 bg-primary/10 rounded" style={{width: '30%'}}></div>
                    <span className="text-primary z-10 font-bold">35.43</span>
                    <span className="text-error z-10">1,200.00</span>
                  </div>
                  <div className="flex justify-between px-2 py-1 bg-primary/5 hover:bg-primary/10 cursor-pointer rounded transition-colors relative">
                    <div className="absolute right-0 top-0 bottom-0 bg-primary/10 rounded" style={{width: '80%'}}></div>
                    <span className="text-primary z-10 font-bold">35.45</span>
                    <span className="text-error z-10">3,500.00</span>
                  </div>
                  <div className="flex justify-between px-2 py-1 hover:bg-surface-container cursor-pointer rounded transition-colors relative">
                    <div className="absolute right-0 top-0 bottom-0 bg-primary/10 rounded" style={{width: '40%'}}></div>
                    <span className="text-primary z-10 font-bold">35.46</span>
                    <span className="text-error z-10">1,850.00</span>
                  </div>
               </div>
             </div>
          </div>
        </div>

        {/* Right Column: Execution Form */}
        <div className="lg:col-span-4 h-full">
           <div className="bg-surface-container-lowest border border-outline-variant shadow-lg rounded-xl flex flex-col h-full overflow-hidden">
             
             {/* Form Header Tabs */}
             <div className="flex border-b border-outline-variant">
               <button className="flex-1 py-3 lg:py-4 text-center font-bold text-secondary border-b-2 border-secondary bg-surface-bright text-sm lg:text-base">Buy THB / Sell USDT</button>
               {/* Disabled state for visual simplicity right now */}
               <button className="flex-1 py-3 lg:py-4 text-center font-semibold text-on-surface-variant border-b-2 border-transparent hover:bg-surface-container-low transition-colors disabled:opacity-50 text-sm lg:text-base flex flex-col xl:flex-row items-center justify-center gap-1">Sell THB <span className="text-xs lg:ml-1">(Soon)</span></button>
             </div>

             <div className="p-6 flex flex-col flex-1">
               
               {/* Type Selector */}
               <div className="flex gap-2 mb-6 bg-surface-container p-1 rounded-lg">
                 <button className="flex-1 py-1.5 px-3 bg-surface-container-lowest shadow text-primary font-semibold text-sm rounded cursor-default border border-outline-variant/50">Market Swap</button>
                 <button className="flex-1 py-1.5 px-3 text-on-surface-variant hover:text-primary font-semibold text-sm rounded transition-colors" disabled>Limit Order</button>
               </div>

               {/* You Pay */}
               <div className={`bg-surface-container-low rounded-lg p-4 border transition-colors group ${isInsufficientBalance || inputFeedback ? 'border-error/50 bg-error/5' : 'border-transparent focus-within:border-secondary'}`}>
                  <div className="flex justify-between items-center mb-1">
                    <label className={`font-semibold text-sm block ${isInsufficientBalance || inputFeedback ? 'text-error' : 'text-on-surface-variant'}`}>I want to exchange</label>
                    <span 
                      className={`text-xs font-semibold cursor-pointer hover:underline ${isInsufficientBalance || inputFeedback ? 'text-error' : 'text-secondary'}`}
                      onClick={() => {
                        setPayAmount(balances.USDT.toString());
                        setInputFeedback('');
                      }}
                    >
                      Max: {balances.USDT.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-2 flex-wrap gap-2">
                    <input 
                      type="text" 
                      className={`bg-transparent border-none p-0 text-2xl md:text-[32px] md:leading-[40px] font-bold w-full sm:w-2/3 focus:ring-0 outline-none ${isInsufficientBalance || inputFeedback ? 'text-error' : 'text-primary'}`} 
                      placeholder="0.00" 
                      value={payAmount}
                      onChange={handlePayAmountChange}
                    />
                    <div className={`flex items-center gap-1 font-semibold text-base ${isInsufficientBalance || inputFeedback ? 'text-error' : 'text-primary'}`}>
                      <USDTLogo className="w-5 h-5 mr-1" />
                      USDT
                    </div>
                  </div>
                  {(inputFeedback || isInsufficientBalance) && (
                    <div className="text-sm text-error font-medium mt-3 flex items-center gap-1.5 bg-error/10 p-2 rounded-md animate-in fade-in duration-200">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      {inputFeedback || `Insufficient ${balances.USDT.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT balance.`}
                    </div>
                  )}
                </div>

                {/* Swap Icon Divider */}
                <div className="relative h-2 flex items-center justify-center -my-3 z-10">
                  <div className="bg-surface-container-lowest border border-outline-variant rounded-full p-2 text-on-surface-variant">
                    <ArrowDown className="w-5 h-5" />
                  </div>
                </div>

                {/* You Receive */}
                <div className="bg-surface-bright rounded-lg p-4 border border-outline-variant focus-within:border-secondary transition-colors group mt-2 mb-6">
                  <label className="font-semibold text-sm text-on-surface-variant block mb-1">Estimated to receive</label>
                  <div className="flex justify-between items-center mt-2 flex-wrap gap-2">
                    <input 
                      type="text" 
                      className="bg-transparent border-none p-0 text-2xl md:text-[32px] md:leading-[40px] font-bold text-primary w-full sm:w-2/3 focus:ring-0 outline-none" 
                      placeholder="0.00" 
                      value={receiveAmount}
                      onChange={handleReceiveAmountChange}
                    />
                    <div className="flex items-center gap-1 font-semibold text-primary text-base">
                      <span className="w-5 h-5 rounded-full bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ea/Thai_baht_coin.jpg')] bg-cover bg-center mr-1" />
                      THB
                    </div>
                  </div>
                </div>

                {/* Summary Info */}
                <div className="bg-surface-container rounded-lg p-3 flex flex-col gap-2 mb-6 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant font-semibold">Exchange Rate</span>
                    <span className="text-primary font-mono">1 USDT ≈ 35.42 THB</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant font-semibold flex items-center gap-1">Velox Fee <Info className="w-3 h-3"/></span>
                    <span className="text-secondary font-mono">0.05%</span>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-outline-variant mt-1">
                    <span className="text-primary font-bold">Total Payout</span>
                    <span className="text-primary font-mono font-bold">{receiveAmount || '0.00'} THB</span>
                  </div>
                </div>

                {/* CTA Button */}
                <button 
                  onClick={() => setIsConfirmOpen(true)}
                  disabled={!payAmount || parseFloat(payAmount) <= 0 || parseFloat(payAmount) > balances.USDT}
                  className="w-full mt-auto bg-primary text-on-primary py-4 rounded-xl font-bold text-base tracking-wider uppercase hover:opacity-90 transition-opacity flex justify-center items-center shadow-md shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isInsufficientBalance ? 'Insufficient Balance' : 'Swap Now'}
                </button>
             </div>
           </div>
        </div>

      </div>

      {/* Confirmation Dialog */}
      {isConfirmOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center p-6 border-b border-outline-variant">
              <h3 className="font-hanken font-bold text-xl text-primary flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-secondary" />
                Confirm Swap
              </h3>
              <button 
                onClick={() => setIsConfirmOpen(false)}
                className="text-on-surface-variant hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container-low"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6">
              <p className="text-on-surface-variant mb-6 text-sm">
                Please review your transaction details carefully. This action cannot be undone.
              </p>
              
              <div className="bg-surface-container rounded-lg p-4 flex flex-col gap-3 mb-6">
                 <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant font-semibold">You pay</span>
                    <span className="text-primary font-bold">{payAmount || '0.00'} USDT</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-on-surface-variant">Rate</span>
                    <span className="text-primary">1 USDT ≈ 35.42 THB</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-on-surface-variant">Fee</span>
                    <span className="text-secondary">0.05%</span>
                  </div>
                  <div className="w-full border-t border-outline-variant my-1"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant font-semibold">You will receive</span>
                    <span className="text-secondary font-bold text-lg">{receiveAmount || '0.00'} THB</span>
                  </div>
              </div>

              {errorMessage && (
                <div className="bg-error/10 text-error p-3 rounded-lg mb-6 flex items-start gap-2 text-sm font-medium border border-error/20">
                  <AlertTriangle className="w-5 h-5 shrink-0" />
                  <p>{errorMessage}</p>
                </div>
              )}
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setIsConfirmOpen(false)}
                  disabled={isSwapping}
                  className="flex-1 bg-surface-container-high hover:bg-surface-container-highest text-primary font-semibold py-3 rounded-lg transition-colors border border-outline-variant disabled:opacity-50"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleConfirmTrade}
                  disabled={isSwapping}
                  className="flex-1 bg-primary text-on-primary font-bold py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSwapping ? (
                    <>
                      <div className="w-5 h-5 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" />
                      Swapping...
                    </>
                  ) : (
                    'Confirm Trade'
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
