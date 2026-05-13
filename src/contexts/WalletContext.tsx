import React, { createContext, useContext, useState, ReactNode } from 'react';

interface WalletBalances {
  USDT: number;
  THB: number;
}

interface WalletContextType {
  balances: WalletBalances;
  deposit: (asset: 'USDT' | 'THB', amount: number) => void;
  withdraw: (asset: 'USDT' | 'THB', amount: number) => void;
  exchange: (fromAsset: 'USDT' | 'THB', toAsset: 'USDT' | 'THB', amountSold: number, amountBought: number) => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [balances, setBalances] = useState<WalletBalances>({
    USDT: 14250.00,
    THB: 498750.00,
  });

  const deposit = (asset: 'USDT' | 'THB', amount: number) => {
    setBalances(prev => ({
      ...prev,
      [asset]: prev[asset] + amount
    }));
  };

  const withdraw = (asset: 'USDT' | 'THB', amount: number) => {
    setBalances(prev => ({
      ...prev,
      [asset]: Math.max(0, prev[asset] - amount)
    }));
  };

  const exchange = (fromAsset: 'USDT' | 'THB', toAsset: 'USDT' | 'THB', amountSold: number, amountBought: number) => {
    setBalances(prev => ({
      ...prev,
      [fromAsset]: Math.max(0, prev[fromAsset] - amountSold),
      [toAsset]: prev[toAsset] + amountBought
    }));
  };

  return (
    <WalletContext.Provider value={{ balances, deposit, withdraw, exchange }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}
